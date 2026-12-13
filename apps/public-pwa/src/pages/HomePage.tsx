import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  AlertTriangle,
  Trophy,
  MapPin,
  ArrowUpRight,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  MOCK_DAILY_TOP_DISTRICT,
  MOCK_TOP_AREAS_LOCAL_BODY,
  MOCK_TOP_AREAS_TALUK,
  MOCK_WASTE_REPORTS,
  type DailyTopDistrict,
  type TopReportedArea,
  type WasteReport,
} from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useLanguage } from '../lib/i18n';
import { useAuth } from '../lib/auth';
import { useLocationContext } from '../lib/location';
import { GoogleLogo } from '../components/GoogleSignInButton';

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function HomePage() {
  const { lang, t } = useLanguage();
  const { user, userName, loading: authLoading } = useAuth();
  const { location: selectedLocation } = useLocationContext();
  const navigate = useNavigate();
  const [dailyTop, setDailyTop] = useState<DailyTopDistrict | null>(null);
  const [mostCleanedDist, setMostCleanedDist] = useState<{
    name: string;
    name_ml: string;
    slug: string;
    count: number;
  } | null>(null);
  const [scope, setScope] = useState<'local_body' | 'taluk'>('local_body');
  const [topAreas, setTopAreas] = useState<TopReportedArea[]>([]);
  const [recentReports, setRecentReports] = useState<WasteReport[]>([]);
  const [showAllRecent, setShowAllRecent] = useState(false);
  const [stats, setStats] = useState({ active: 0, cleaned: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      if (!isSupabaseConfigured) {
        setDailyTop(MOCK_DAILY_TOP_DISTRICT);
        setRecentReports(MOCK_WASTE_REPORTS);
        const cleanedList = MOCK_WASTE_REPORTS.filter((r) => r.status === 'cleaned');
        setStats({
          active: MOCK_WASTE_REPORTS.filter((r) => r.status === 'active').length,
          cleaned: cleanedList.length,
        });
        if (cleanedList.length > 0) {
          setMostCleanedDist({
            name: 'Alappuzha',
            name_ml: 'ആലപ്പുഴ',
            slug: 'alappuzha',
            count: cleanedList.length,
          });
        }
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        let localBodyId: string | null = null;
        if (selectedLocation?.localBodySlug) {
          const { data: lbRow } = await supabase
            .from('local_bodies')
            .select('id')
            .eq('slug', selectedLocation.localBodySlug)
            .maybeSingle();
          localBodyId = lbRow?.id ?? null;
        }

        let activeQ = supabase
          .from('waste_reports')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'active');
        let cleanedQ = supabase
          .from('waste_reports')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'cleaned');
        let recentQ = supabase
          .from('waste_reports')
          .select('*, local_body:local_bodies(id, name, name_ml, type, slug)')
          .neq('status', 'spam')
          .order('created_at', { ascending: false })
          .limit(15);
        let archCountQ = supabase
          .from('cleaned_reports_archive')
          .select('id', { count: 'exact', head: true });

        if (localBodyId) {
          activeQ = activeQ.eq('local_body_id', localBodyId);
          cleanedQ = cleanedQ.eq('local_body_id', localBodyId);
          recentQ = recentQ.eq('local_body_id', localBodyId);
          archCountQ = archCountQ.eq('local_body_id', localBodyId);
        }

        const [dailyRes, activeRes, cleanedRes, recentRes, cleanedRowsRes, archCleanedRes, archCountRes] = await Promise.all([
          supabase.rpc('get_daily_top_district'),
          activeQ,
          cleanedQ,
          recentQ,
          supabase
            .from('waste_reports')
            .select('district_id, district:districts(name, name_ml, slug)')
            .eq('status', 'cleaned'),
          supabase
            .from('cleaned_reports_archive')
            .select('district_id, district:districts(name, name_ml, slug)'),
          archCountQ,
        ]);

        if (dailyRes.data && dailyRes.data.length > 0) {
          setDailyTop(dailyRes.data[0]);
        }
        if (recentRes.data) {
          setRecentReports(recentRes.data as WasteReport[]);
        }
        const allCleanedRows = [
          ...((cleanedRowsRes.data || []) as unknown as Array<{
            district_id: string;
            district: { name: string; name_ml: string; slug: string } | null;
          }>),
          ...((archCleanedRes.data || []) as unknown as Array<{
            district_id: string;
            district: { name: string; name_ml: string; slug: string } | null;
          }>),
        ];

        if (allCleanedRows.length > 0) {
          const counts = new Map<
            string,
            { name: string; name_ml: string; slug: string; count: number }
          >();
          for (const row of allCleanedRows) {
            if (!row.district) continue;
            const prev = counts.get(row.district_id);
            counts.set(row.district_id, {
              name: row.district.name,
              name_ml: row.district.name_ml,
              slug: row.district.slug,
              count: (prev?.count || 0) + 1,
            });
          }
          const sorted = Array.from(counts.values()).sort((a, b) => b.count - a.count);
          if (sorted.length > 0) setMostCleanedDist(sorted[0]);
        }
        setStats({
          active: activeRes.count ?? 0,
          cleaned: (cleanedRes.count ?? 0) + (archCountRes.count ?? 0),
        });
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, [selectedLocation?.localBodySlug]);

  useEffect(() => {
    async function loadRankings() {
      if (!isSupabaseConfigured) {
        setTopAreas(scope === 'taluk' ? MOCK_TOP_AREAS_TALUK : MOCK_TOP_AREAS_LOCAL_BODY);
        return;
      }
      const { data } = await supabase.rpc('get_top_reported_areas', {
        scope,
        days: 7,
      });
      if (data) setTopAreas(data as TopReportedArea[]);
    }
    loadRankings();
  }, [scope]);

  const totalReports = stats.active + stats.cleaned;
  const cleanupRate = totalReports > 0 ? Math.round((stats.cleaned / totalReports) * 100) : 0;
  const maxAreaTotal = Math.max(1, ...topAreas.map((a) => a.total_count));

  return (
    <div className="space-y-5">
      {/* Citizen Google OAuth Sign-In Banner when logged out */}
      {!authLoading && !user && (
        <div className="bg-white border border-slate-200 border-l-4 border-l-[#0F766E] rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-[#0F172A]">
              {lang === 'ml'
                ? 'നിങ്ങളുടെ പേര് രേഖപ്പെടുത്താൻ സൈൻ ഇൻ ചെയ്യുക'
                : 'Sign in to verify your name on reports'}
            </div>
            <div className="text-[11px] text-slate-600">
              {lang === 'ml'
                ? 'ഒരിക്കൽ Google വഴി സൈൻ ഇൻ ചെയ്താൽ ദീർഘകാലം ലോഗിൻ ആയി തുടരും.'
                : 'One-tap Google Sign-In — stays logged in on this device.'}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/login"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white hover:bg-slate-50 active:bg-slate-100 text-[#1F1F1F] border border-slate-300 shadow-sm text-xs font-semibold transition"
            >
              <GoogleLogo className="w-4 h-4 shrink-0" />
              <span>Continue with Google</span>
            </Link>
          </div>
        </div>
      )}

      {/* Clean Developer-Style Welcome Header when signed in */}
      {user && userName && (
        <div className="flex items-center justify-between gap-3 px-0.5">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              {lang === 'ml' ? 'സ്വാഗതം' : 'Welcome back'}
            </p>
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-[#0F172A] truncate">
              {userName}
            </h1>
          </div>
        </div>
      )}

      {/* Top Row: 1st Card (Active vs Cleaned + Report Button) + District Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* 1st Card: Strictly Active vs Cleaned Status & Report Button */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-4 tabular-nums">
                <span>
                  <strong className="text-lg text-red-700 font-bold">{stats.active}</strong>{' '}
                  <span className="text-slate-600 font-medium">{t('activeLabel')}</span>
                </span>
                <span>
                  <strong className="text-lg text-[#15803D] font-bold">{stats.cleaned}</strong>{' '}
                  <span className="text-slate-600 font-medium">{t('cleanedLabel')}</span>
                </span>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                {cleanupRate}% resolved
              </span>
            </div>

            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
              <div
                className="bg-[#15803D] transition-all"
                style={{ width: `${cleanupRate}%` }}
              />
              <div
                className="bg-red-500 transition-all"
                style={{ width: `${totalReports > 0 ? 100 - cleanupRate : 0}%` }}
              />
            </div>
          </div>

          <Link
            to="/report"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#0F766E] hover:bg-teal-800 text-white font-semibold text-sm transition"
          >
            <Camera className="w-4 h-4" />
            <span>{t('reportIllegalDump')}</span>
          </Link>
        </section>

        {/* Right Column: Daily Most Polluted District + Most Cleaned District */}
        <div className="lg:col-span-6 space-y-3">
          {/* Daily Most Polluted District Banner */}
          {(() => {
            const dailyCount = dailyTop?.report_count ?? 0;
            const theme =
              dailyCount > 50
                ? {
                    card: 'bg-red-50 border-red-200 border-l-red-600 hover:bg-red-100/70',
                    label: 'text-red-800',
                    icon: 'text-red-600',
                    count: 'text-red-700',
                    arrow: 'text-red-700',
                  }
                : dailyCount >= 10
                  ? {
                      card: 'bg-orange-50 border-orange-200 border-l-orange-500 hover:bg-orange-100/70',
                      label: 'text-orange-800',
                      icon: 'text-orange-600',
                      count: 'text-orange-700',
                      arrow: 'text-orange-700',
                    }
                  : {
                      card: 'bg-yellow-50 border-yellow-200 border-l-yellow-500 hover:bg-yellow-100/70',
                      label: 'text-yellow-800',
                      icon: 'text-yellow-600',
                      count: 'text-yellow-800',
                      arrow: 'text-yellow-700',
                    };

            return (
              <section
                onClick={() => {
                  navigate(`/cases?district=${dailyTop?.district_slug || 'alappuzha'}&mode=polluted`);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate(`/cases?district=${dailyTop?.district_slug || 'alappuzha'}&mode=polluted`);
                  }
                }}
                className={`border border-l-4 rounded-lg p-4 cursor-pointer transition ${theme.card}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${theme.label}`}>
                    <AlertTriangle className={`w-3.5 h-3.5 ${theme.icon}`} />
                    {t('dailyTopBannerTitle')}
                  </span>
                </div>

                {dailyTop ? (
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-lg font-bold tracking-tight text-[#0F172A]">
                        {lang === 'ml' ? dailyTop.district_name_ml : dailyTop.district_name}
                      </div>
                      <div className="text-xs text-slate-700 tabular-nums">
                        <strong className={theme.count}>{dailyTop.report_count}</strong>{' '}
                        {lang === 'ml' ? 'റിപ്പോർട്ടുകൾ' : 'reports'} •{' '}
                        <strong className="text-red-700">{dailyTop.active_count}</strong> active
                      </div>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 shrink-0 ${theme.arrow}`} />
                  </div>
                ) : (
                  <div className="mt-2 text-xs text-slate-700">
                    {loading ? 'Loading IST daily ranking...' : 'Alappuzha — Tap to view reported areas'}
                  </div>
                )}
              </section>
            );
          })()}

          {/* Most Cleaned District Tag / Card */}
          <section
            onClick={() => {
              navigate(`/cases?district=${mostCleanedDist?.slug || 'alappuzha'}&mode=cleaned`);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                navigate(`/cases?district=${mostCleanedDist?.slug || 'alappuzha'}&mode=cleaned`);
              }
            }}
            className="bg-white border border-slate-200 border-l-4 border-l-[#15803D] rounded-lg p-4 cursor-pointer hover:bg-slate-50/70 transition"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                {lang === 'ml' ? 'ഏറ്റവും കൂടുതൽ വൃത്തിയാക്കിയ ജില്ല' : 'Most Cleaned District'}
              </span>
            </div>

            {mostCleanedDist ? (
              <div className="mt-2 flex items-center justify-between gap-3">
                <div>
                  <div className="text-lg font-bold tracking-tight text-[#0F172A]">
                    {lang === 'ml' ? mostCleanedDist.name_ml : mostCleanedDist.name}
                  </div>
                  <div className="text-xs text-slate-600 tabular-nums">
                    <strong className="text-[#15803D]">{mostCleanedDist.count}</strong>{' '}
                    {lang === 'ml' ? 'മാലിന്യക്കൂമ്പാരങ്ങൾ വൃത്തിയാക്കി' : 'hotspots cleaned'}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#15803D] shrink-0" />
              </div>
            ) : (
              <div className="mt-2 text-xs text-slate-500">
                No cleaned reports marked yet.
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Main 2-Column Section: Top 3 Hotspot Ranking (Top) + Recent Verified Sightings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Top 3 Hotspot Ranking */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#0F766E]" />
              <h2 className="text-sm font-bold tracking-tight text-[#0F172A]">
                {t('topHotspotsTitle')}
              </h2>
            </div>

            <div className="inline-flex rounded bg-slate-100 p-0.5 border border-slate-200">
              <button
                type="button"
                onClick={() => setScope('local_body')}
                className={`px-2 py-1 rounded text-[11px] font-semibold transition ${
                  scope === 'local_body'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {lang === 'ml' ? 'പഞ്ചായത്ത്' : 'Local Body'}
              </button>
              <button
                type="button"
                onClick={() => setScope('taluk')}
                className={`px-2 py-1 rounded text-[11px] font-semibold transition ${
                  scope === 'taluk'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {t('talukScope')}
              </button>
            </div>
          </div>

          {topAreas.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">{t('noReportsYet')}</div>
          ) : (
            <div className="divide-y divide-slate-100 flex-1">
              {topAreas.map((area) => {
                const barPct = Math.round((area.total_count / maxAreaTotal) * 100);
                return (
                  <div key={area.area_id} className="px-4 py-3.5 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="font-mono text-xs font-bold text-slate-400 tabular-nums pt-0.5">
                          0{area.rank}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#0F172A] truncate">
                            {lang === 'ml' ? area.area_name_ml : area.area_name}
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{area.parent_name}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono tabular-nums">
                        <span className="px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 font-semibold">
                          {area.active_count} active
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[#15803D] border border-emerald-200 font-semibold">
                          {area.cleaned_count} clean
                        </span>
                      </div>
                    </div>

                    <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0F766E] rounded-full"
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Recent Verified Sightings Feed (Latest 2 + See All) */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <h2 className="text-sm font-bold tracking-tight text-[#0F172A] truncate">
                {lang === 'ml' ? 'ഏറ്റവും പുതിയ റിപ്പോർട്ടുകൾ' : 'Recent Verified Sightings'}
              </h2>
              {selectedLocation && (
                <span className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[10px] font-semibold text-[#0F766E] truncate max-w-[140px]">
                  {lang === 'ml' ? selectedLocation.localBodyNameMl : selectedLocation.localBodyName}
                </span>
              )}
            </div>
            <Link
              to="/map"
              className="text-xs font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1"
            >
              <span>Open Map</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentReports.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">{t('noReportsYet')}</div>
          ) : (
            <>
              <div className="divide-y divide-slate-100">
                {(showAllRecent ? recentReports : recentReports.slice(0, 2)).map((rep) => (
                  <Link
                    key={rep.id}
                    to={`/report/${rep.id}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={rep.photo_url}
                        alt={rep.tracking_code}
                        className="w-12 h-12 rounded object-cover border border-slate-200 shrink-0 bg-slate-100"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#0F766E]">
                            {rep.tracking_code}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                              rep.severity === 'critical'
                                ? 'bg-red-100 text-red-800'
                                : rep.severity === 'high'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {rep.severity}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-[#0F172A] truncate mt-0.5">
                          {lang === 'ml' ? rep.local_body?.name_ml : rep.local_body?.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {rep.address_text || `${rep.lat.toFixed(4)}, ${rep.lng.toFixed(4)}`}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0 space-y-1">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          rep.status === 'cleaned'
                            ? 'bg-emerald-50 text-[#15803D] border border-emerald-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {rep.status}
                      </span>
                      <div className="text-[10px] font-mono text-slate-400 flex items-center justify-end gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatRelativeTime(rep.created_at)}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              {recentReports.length > 2 && (
                <div className="px-4 py-2.5 border-t border-slate-100 bg-[#F8FAFC] text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllRecent((prev) => !prev)}
                    className="text-xs font-semibold text-[#0F766E] hover:underline"
                  >
                    {showAllRecent
                      ? 'Show Less'
                      : `See All (${recentReports.length - 2} more)`}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
