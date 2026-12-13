import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Home,
  MapPin,
  Camera,
  Eye,
  Settings,
  Globe2,
  ChevronDown,
  LogIn,
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { useAuth } from '../lib/auth';
import { useLocationContext } from '../lib/location';
import { NotificationBell } from './NotificationBell';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { usePresenceAndTelemetry } from '../hooks/usePresenceAndTelemetry';

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, setLang, t } = useLanguage();
  const { user, userName } = useAuth();
  const { location, openLocationModal } = useLocationContext();
  const routeLocation = useLocation();
  const [notifCount, setNotifCount] = useState(0);
  usePresenceAndTelemetry();

  useEffect(() => {
    async function checkFeedback() {
      if (!isSupabaseConfigured || !user) {
        setNotifCount(0);
        return;
      }

      const { data } = await supabase
        .from('report_removal_requests')
        .select('id, status')
        .in('status', ['approved', 'rejected'])
        .eq('reporter_user_id', user.id);

      let seenIds: string[] = [];
      try {
        const raw = localStorage.getItem('gkg_seen_notif_ids');
        seenIds = raw ? JSON.parse(raw) : [];
      } catch {
        seenIds = [];
      }

      const unread = (data || []).filter(
        (r: { id: string; status: string }) => !seenIds.includes(`rem-${r.id}-${r.status}`)
      ).length;
      setNotifCount(unread);
    }

    checkFeedback();
    const onSync = () => checkFeedback();
    window.addEventListener('gkg-notifs-updated', onSync);
    return () => window.removeEventListener('gkg-notifs-updated', onSync);
  }, [user, routeLocation.pathname]);

  const mobileNavItems = [
    { to: '/', label: t('navHome'), icon: Home },
    { to: '/map', label: t('navMap'), icon: MapPin },
    { to: '/report', label: t('navReport'), icon: Camera },
    { to: '/sightings', label: lang === 'ml' ? 'കാഴ്ചകൾ' : 'Sightings', icon: Eye },
    { to: '/settings', label: t('navSettings'), icon: Settings },
  ];

  const desktopNavItems = [
    { to: '/', label: t('navHome'), icon: Home },
    { to: '/map', label: t('navMap'), icon: MapPin },
    { to: '/report', label: t('navReport'), icon: Camera },
    { to: '/sightings', label: lang === 'ml' ? 'കാഴ്ചകൾ' : 'Sightings', icon: Eye },
    { to: '/regions', label: lang === 'ml' ? 'പ്രദേശങ്ങൾ' : 'Regions', icon: Globe2 },
    { to: '/settings', label: t('navSettings'), icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Civic Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Left: Brand + Location Pill */}
          <div className="flex items-center gap-2.5 min-w-0">
            <Link to="/" className="shrink-0" aria-label="Sarvam Haritham Home">
              <img
                src="/favicon.svg"
                alt="Sarvam Haritham"
                className="w-8 h-8 rounded-lg ring-1 ring-slate-200/80 shadow-sm"
              />
            </Link>
            <div className="min-w-0">
              <Link
                to="/"
                className="block text-sm font-bold tracking-tight text-[#0F172A] leading-none"
              >
                {t('appTitle')}
              </Link>
              <button
                type="button"
                onClick={openLocationModal}
                className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100/90 hover:bg-slate-200/70 text-[11px] font-medium text-[#0F766E] transition max-w-[180px] sm:max-w-[230px]"
              >
                <MapPin className="w-3 h-3 shrink-0" />
                <span className="truncate">
                  {location
                    ? lang === 'ml'
                      ? location.localBodyNameMl
                      : location.localBodyName
                    : lang === 'ml'
                      ? 'സ്ഥലം തിരഞ്ഞെടുക്കുക'
                      : 'Select Location'}
                </span>
                <ChevronDown className="w-3 h-3 shrink-0 opacity-70" />
              </button>
            </div>
          </div>

          {/* Center: Desktop Pill Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/70 p-1 rounded-lg border border-slate-200/70" aria-label="Desktop Navigation">
            {desktopNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
                      isActive
                        ? 'bg-white text-[#0F766E] font-semibold shadow-sm'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.to === '/my-reports' && notifCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-[#0F766E] text-white">
                      {notifCount}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Bell + User/Sign-In + Language Segmented Control */}
          <div className="flex items-center gap-2 shrink-0">
            <NotificationBell />
            {user ? (
              <Link
                to="/settings"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-emerald-50/80 hover:bg-emerald-100/70 border border-emerald-200/80 text-[11px] font-semibold text-[#0F172A] max-w-[130px] transition"
                title={userName || 'Signed in'}
              >
                <span className="w-2 h-2 rounded-full bg-[#15803D] shrink-0" />
                <span className="truncate">{userName}</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-semibold text-[#0F172A] shadow-sm transition"
              >
                <LogIn className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>{lang === 'ml' ? 'സൈൻ ഇൻ' : 'Sign In'}</span>
              </Link>
            )}

            <div
              className="inline-flex items-center rounded-lg bg-slate-100 p-0.5 border border-slate-200/80 shrink-0"
              role="group"
              aria-label="Language Switch"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold transition ${
                  lang === 'en'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ml')}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold transition ${
                  lang === 'ml'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                മലയാളം
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-28 md:pb-10">
        {children}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>Sarvam Haritham • Chengannur Taluk Solid Waste Hotspot Tracker</span>
          <span className="font-mono">Zero-EXIF Live Camera • IST Synced</span>
        </div>
      </footer>

      {/* Mobile-First Floating Liquid Glass Pill Bottom Navigation */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-30 pb-[env(safe-area-inset-bottom)] pointer-events-none">
        <nav
          className="pointer-events-auto mx-auto max-w-md rounded-full bg-white/70 backdrop-blur-xl backdrop-saturate-150 border border-white/80 ring-1 ring-slate-900/5 shadow-[0_10px_30px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] p-1.5"
          aria-label="Primary Bottom Navigation"
        >
          <div className="grid grid-cols-5 items-center gap-0.5">
            {mobileNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-full text-[10px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#0F766E]/12 text-[#0F766E] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]'
                        : 'text-slate-600 hover:text-[#0F172A] active:scale-95'
                    }`
                  }
                >
                  <div className="relative">
                    <Icon className="w-5 h-5" />
                    {item.to === '/my-reports' && notifCount > 0 && (
                      <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-[#0F766E]" />
                    )}
                  </div>
                  <span className="truncate max-w-[60px] leading-tight">{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
