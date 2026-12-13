import React, { createContext, useContext, useEffect, useState } from 'react';
import { MapPin, Crosshair, X, Search, Check, AlertCircle } from 'lucide-react';
import { LIVE_LOCAL_BODIES } from '@kerala-civic/shared';
import { reverseGeocodeNominatim } from './geoUtils';
import { useLanguage } from './i18n';

const LOCATION_STORAGE_KEY = 'gkg_user_location';

export interface SavedLocation {
  localBodySlug: string;
  localBodyName: string;
  localBodyNameMl: string;
  addressText?: string;
  lat: number;
  lng: number;
  isAutoDetected: boolean;
  isWithinLiveZone?: boolean;
  detectedDistrictName?: string | null;
}

interface LocationContextValue {
  location: SavedLocation | null;
  detecting: boolean;
  detectError: string | null;
  modalOpen: boolean;
  openLocationModal: () => void;
  closeLocationModal: () => void;
  detectCurrentLocation: () => Promise<SavedLocation | null>;
  selectLocalBody: (slug: string) => void;
}

const LocationContext = createContext<LocationContextValue | null>(null);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<SavedLocation | null>(() => {
    try {
      const raw = localStorage.getItem(LOCATION_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedLocation) : null;
    } catch {
      return null;
    }
  });
  const [detecting, setDetecting] = useState(false);
  const [detectError, setDetectError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const persistLocation = (loc: SavedLocation) => {
    setLocation(loc);
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(loc));
  };

  const detectCurrentLocation = async (): Promise<SavedLocation | null> => {
    if (!('geolocation' in navigator)) {
      setDetectError('Geolocation is not supported by your browser.');
      return null;
    }

    setDetecting(true);
    setDetectError(null);

    try {
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 12000,
          maximumAge: 0,
        });
      });

      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const geo = await reverseGeocodeNominatim(lat, lng);
      const matched =
        LIVE_LOCAL_BODIES.find((lb) => lb.slug === geo.matchedLocalBodySlug) ||
        LIVE_LOCAL_BODIES[0];

      const nextLoc: SavedLocation = {
        localBodySlug: matched.slug,
        localBodyName: geo.isWithinLiveZone ? matched.name : geo.matchedLocalBodyName,
        localBodyNameMl: geo.isWithinLiveZone ? matched.name_ml : geo.matchedLocalBodyName,
        addressText: geo.displayName,
        lat,
        lng,
        isAutoDetected: true,
        isWithinLiveZone: geo.isWithinLiveZone,
        detectedDistrictName: geo.detectedDistrictName,
      };
      persistLocation(nextLoc);
      setModalOpen(false);
      return nextLoc;
    } catch (err) {
      const msg =
        err instanceof GeolocationPositionError && err.code === err.PERMISSION_DENIED
          ? 'Location permission denied. Please allow location access or select your Panchayat manually.'
          : 'Unable to detect GPS location. You can select your Panchayat manually below.';
      setDetectError(msg);
      return null;
    } finally {
      setDetecting(false);
    }
  };

  const selectLocalBody = (slug: string) => {
    const lb = LIVE_LOCAL_BODIES.find((item) => item.slug === slug);
    if (!lb) return;
    persistLocation({
      localBodySlug: lb.slug,
      localBodyName: lb.name,
      localBodyNameMl: lb.name_ml,
      lat: lb.lat,
      lng: lb.lng,
      isAutoDetected: false,
      isWithinLiveZone: true,
    });
    setDetectError(null);
    setModalOpen(false);
  };

  return (
    <LocationContext.Provider
      value={{
        location,
        detecting,
        detectError,
        modalOpen,
        openLocationModal: () => {
          setDetectError(null);
          setModalOpen(true);
        },
        closeLocationModal: () => setModalOpen(false),
        detectCurrentLocation,
        selectLocalBody,
      }}
    >
      {children}
      {modalOpen && <LocationPickerModal />}
    </LocationContext.Provider>
  );
}

export function useLocationContext(): LocationContextValue {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocationContext must be used within LocationProvider');
  return ctx;
}

function LocationPickerModal() {
  const { lang } = useLanguage();
  const {
    location,
    detecting,
    detectError,
    closeLocationModal,
    detectCurrentLocation,
    selectLocalBody,
  } = useLocationContext();
  const [query, setQuery] = useState('');
  const [viewportHeight, setViewportHeight] = useState<number | null>(() =>
    typeof window !== 'undefined' && window.visualViewport ? window.visualViewport.height : null
  );

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const onResize = () => setViewportHeight(vv.height);
    onResize();
    vv.addEventListener('resize', onResize);
    vv.addEventListener('scroll', onResize);
    return () => {
      vv.removeEventListener('resize', onResize);
      vv.removeEventListener('scroll', onResize);
    };
  }, []);

  const filtered = LIVE_LOCAL_BODIES.filter((lb) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return lb.name.toLowerCase().includes(q) || lb.name_ml.includes(query);
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-start sm:items-center justify-center pt-3 px-2.5 sm:p-4"
      onClick={closeLocationModal}
    >
      <div
        className="bg-white w-full sm:max-w-md rounded-xl border border-slate-200 overflow-hidden shadow-xl flex flex-col"
        style={{
          maxHeight: viewportHeight ? `${Math.max(260, viewportHeight - 24)}px` : '85dvh',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#0F172A]">
              {lang === 'ml' ? 'നിങ്ങളുടെ സ്ഥലം തിരഞ്ഞെടുക്കുക' : 'Select Your Location'}
            </h2>
            <p className="text-[11px] text-slate-500">Alappuzha, Pathanamthitta & Idukki</p>
          </div>
          <button
            type="button"
            onClick={closeLocationModal}
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Auto-Detect Button (BookMyShow Style) */}
        <div className="p-4 border-b border-slate-100 space-y-2.5 bg-[#F8FAFC]">
          <button
            type="button"
            disabled={detecting}
            onClick={detectCurrentLocation}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0F766E] hover:bg-teal-800 disabled:bg-slate-400 text-white text-xs font-semibold transition"
          >
            <Crosshair className={`w-4 h-4 ${detecting ? 'animate-spin' : ''}`} />
            <span>
              {detecting
                ? lang === 'ml'
                  ? 'ലൊക്കേഷൻ കണ്ടെത്തുന്നു...'
                  : 'Detecting Current Location...'
                : lang === 'ml'
                  ? 'നിലവിലെ ലൊക്കേഷൻ സ്വയമേവ കണ്ടെത്തുക'
                  : 'Detect My Location'}
            </span>
          </button>

          {detectError && (
            <div className="p-2.5 rounded-md bg-red-50 border border-red-200 text-[11px] text-red-700 flex items-start gap-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{detectError}</span>
            </div>
          )}

          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'ml'
                  ? 'പഞ്ചായത്ത് / നഗരസഭ തിരയുക...'
                  : 'Search Panchayat or Municipality...'
              }
              className="w-full pl-8 pr-3 py-2 text-base sm:text-xs border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0F766E]"
            />
          </div>
        </div>

        {/* Local Body List */}
        <div className="overflow-y-auto divide-y divide-slate-100 flex-1">
          {filtered.map((lb) => {
            const isSelected = location?.localBodySlug === lb.slug;
            return (
              <button
                key={lb.slug}
                type="button"
                onClick={() => selectLocalBody(lb.slug)}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#0F766E]' : 'text-slate-400'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#0F172A] truncate">
                      {lang === 'ml' ? lb.name_ml : lb.name}
                    </div>
                    <div className="text-[10px] text-slate-500 uppercase font-mono">
                      {lb.type === 'municipality' ? 'Municipality' : 'Grama Panchayat'}
                    </div>
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-[#0F766E] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
