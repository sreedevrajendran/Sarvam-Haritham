import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Home,
  MapPin,
  Camera,
  FileText,
  Settings,
  ShieldCheck,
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
    { to: '/my-reports', label: t('navMySubmits'), icon: FileText },
    { to: '/settings', label: t('navSettings'), icon: Settings },
  ];

  const desktopNavItems = [
    { to: '/', label: t('navHome'), icon: Home },
    { to: '/map', label: t('navMap'), icon: MapPin },
    { to: '/report', label: t('navReport'), icon: Camera },
    { to: '/my-reports', label: t('navMySubmits'), icon: FileText },
    { to: '/regions', label: lang === 'ml' ? 'പ്രദേശങ്ങൾ' : 'Regions', icon: Globe2 },
    { to: '/settings', label: t('navSettings'), icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Civic Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0 min-w-0">
            <Link
              to="/"
              className="w-8 h-8 rounded-md bg-[#0F766E] flex items-center justify-center text-white shadow-sm shrink-0"
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <Link to="/" className="block text-sm font-bold tracking-tight text-[#0F172A] leading-tight shrink-0">
                  {t('appTitle')}
                </Link>
                {user && userName && (
                  <span className="text-[11px] font-semibold text-[#15803D] truncate max-w-[140px] sm:max-w-[200px]">
                    • {lang === 'ml' ? `സ്വാഗതം, ${userName}` : `Welcome, ${userName}`}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={openLocationModal}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F766E] hover:underline leading-tight max-w-[190px] sm:max-w-[240px]"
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
                <ChevronDown className="w-3 h-3 shrink-0" />
              </button>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 h-full" aria-label="Desktop Navigation">
            {desktopNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `h-full inline-flex items-center gap-1.5 px-3 text-xs font-semibold border-b-2 transition ${
                      isActive
                        ? 'border-[#0F766E] text-[#0F766E]'
                        : 'border-transparent text-slate-600 hover:text-[#0F172A] hover:border-slate-300'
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

          {/* Right Controls: Notification Bell + OAuth User + Language Switch */}
          <div className="flex items-center gap-2 shrink-0">
            <NotificationBell />
            {user ? (
              <Link
                to="/settings"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-semibold text-[#0F172A] max-w-[130px]"
                title={userName || 'Signed in'}
              >
                <span className="w-2 h-2 rounded-full bg-[#15803D] shrink-0" />
                <span className="truncate">{userName}</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-semibold text-[#0F172A] transition"
              >
                <LogIn className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>{lang === 'ml' ? 'സൈൻ ഇൻ' : 'Sign In'}</span>
              </Link>
            )}

            <div
              className="inline-flex items-center rounded-md bg-slate-100 p-0.5 border border-slate-200 shrink-0"
              role="group"
              aria-label="Language Switch"
            >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded text-[11px] font-semibold transition ${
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
              className={`px-2 py-1 rounded text-[11px] font-semibold transition ${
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
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-10">
        {children}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>Sarvam Haritham • Chengannur Taluk Solid Waste Hotspot Tracker</span>
          <span className="font-mono">Zero-EXIF Live Camera • IST Synced</span>
        </div>
      </footer>

      {/* Mobile-First Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200"
        aria-label="Primary Bottom Navigation"
      >
        <div className="grid grid-cols-5 h-16">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition ${
                    isActive
                      ? 'text-[#0F766E] font-semibold'
                      : 'text-slate-500 hover:text-[#0F172A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute top-0 inset-x-3 h-0.5 bg-[#0F766E] rounded-b" />
                    )}
                    <div className="relative">
                      <Icon className="w-5 h-5" />
                      {item.to === '/my-reports' && notifCount > 0 && (
                        <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-[#0F766E]" />
                      )}
                    </div>
                    <span className="truncate max-w-[68px]">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
