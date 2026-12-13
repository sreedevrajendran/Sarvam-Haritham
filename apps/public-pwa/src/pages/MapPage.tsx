import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import { Filter, ExternalLink, MapPin } from 'lucide-react';
import { MOCK_WASTE_REPORTS, type WasteReport } from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useLanguage } from '../lib/i18n';
import { useLocationContext } from '../lib/location';

// Fix default Leaflet marker icons in Vite builds
const activeIcon = new L.DivIcon({
  className: 'custom-civic-marker',
  html: `<div style="width:18px;height:18px;border-radius:9999px;background:#DC2626;border:3px solid #FFFFFF;box-shadow:0 1px 4px rgba(0,0,0,0.4);"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const cleanedIcon = new L.DivIcon({
  className: 'custom-civic-marker',
  html: `<div style="width:18px;height:18px;border-radius:9999px;background:#15803D;border:3px solid #FFFFFF;box-shadow:0 1px 4px rgba(0,0,0,0.4);"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const CHENGANNUR_CENTER: [number, number] = [9.3186, 76.6152];

export function MapPage() {
  const { lang } = useLanguage();
  const { location: selectedLocation } = useLocationContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const districtParam = searchParams.get('district') || 'all';
  const rangeParam = searchParams.get('range') || '7d';
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'cleaned'>('all');
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      if (!isSupabaseConfigured) {
        let rows = [...MOCK_WASTE_REPORTS];
        if (statusFilter !== 'all') {
          rows = rows.filter((r) => r.status === statusFilter);
        }
        if (rangeParam !== 'all') {
          const hours = rangeParam === '24h' ? 24 : rangeParam === '7d' ? 168 : 720;
          const cutoff = Date.now() - hours * 3600 * 1000;
          rows = rows.filter((r) => new Date(r.created_at).getTime() >= cutoff);
        }
        if (districtParam !== 'all') {
          rows = rows.filter((r) => r.district?.slug === districtParam);
        }
        setReports(rows);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        let query = supabase
          .from('waste_reports')
          .select(`
            *,
            local_body:local_bodies(id, name, name_ml, type, slug),
            district:districts(id, name, name_ml, slug)
          `)
          .neq('status', 'spam')
          .order('created_at', { ascending: false })
          .limit(300);

        if (statusFilter !== 'all') {
          query = query.eq('status', statusFilter);
        }

        if (rangeParam !== 'all') {
          const hours = rangeParam === '24h' ? 24 : rangeParam === '7d' ? 168 : 720;
          const cutoff = new Date(Date.now() - hours * 3600 * 1000).toISOString();
          query = query.gte('created_at', cutoff);
        }

        const { data } = await query;
        let rows = (data as WasteReport[]) || [];
        if (districtParam !== 'all') {
          rows = rows.filter((r) => r.district?.slug === districtParam);
        }
        setReports(rows);
      } finally {
        setLoading(false);
      }
    }
    fetchReports();
  }, [districtParam, rangeParam, statusFilter]);

  const updateParam = (key: string, val: string) => {
    const next = new URLSearchParams(searchParams);
    next.set(key, val);
    setSearchParams(next);
  };

  return (
    <div className="space-y-3">
      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
          <Filter className="w-4 h-4 text-[#0F766E]" />
          <span>{lang === 'ml' ? 'ഹോട്ട്‌സ്‌പോട്ട് മാപ്പ്' : 'Hotspot Map'}</span>
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
            {loading ? '...' : `${reports.length} pins`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={rangeParam}
            onChange={(e) => updateParam('range', e.target.value)}
            className="text-xs border border-slate-300 rounded-md px-2 py-1.5 bg-[#F8FAFC] font-medium"
            aria-label="Time Range"
          >
            <option value="24h">Last 24h</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="all">All Time</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'cleaned')}
            className="text-xs border border-slate-300 rounded-md px-2 py-1.5 bg-[#F8FAFC] font-medium"
            aria-label="Status Filter"
          >
            <option value="all">All Status</option>
            <option value="active">Active Only</option>
            <option value="cleaned">Cleaned Only</option>
          </select>
        </div>
      </div>

      {/* Leaflet Map */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden h-[62vh] min-h-[380px] relative">
        <MapContainer
          center={
            selectedLocation
              ? [selectedLocation.lat, selectedLocation.lng]
              : CHENGANNUR_CENTER
          }
          zoom={12}
          className="w-full h-full"
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MarkerClusterGroup chunkedLoading>
            {reports.map((rep) => (
              <Marker
                key={rep.id}
                position={[rep.lat, rep.lng]}
                icon={rep.status === 'cleaned' ? cleanedIcon : activeIcon}
              >
                <Popup>
                  <div className="w-52 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#0F766E]">
                        {rep.tracking_code}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                          rep.status === 'cleaned'
                            ? 'bg-emerald-100 text-[#15803D]'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {rep.status}
                      </span>
                    </div>
                    <img
                      src={rep.photo_url}
                      alt="Waste evidence"
                      className="w-full h-24 object-cover rounded border border-slate-200"
                    />
                    <div className="text-xs font-semibold text-[#0F172A] flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{rep.local_body?.name || 'Chengannur'}</span>
                    </div>
                    <div className="text-[11px] text-slate-500">{rep.verified_ist_timestamp}</div>
                    <Link
                      to={`/report/${rep.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
                    >
                      <span>View Full Report</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MarkerClusterGroup>
        </MapContainer>
      </div>
    </div>
  );
}
