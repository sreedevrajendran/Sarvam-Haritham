import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  AlertTriangle,
  Trophy,
  MapPin,
  ArrowUpRight,
  Globe2,
  Clock,
  LogIn,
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
  const { user, loading: authLoading, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [dailyTop, setDailyTop] = useState<DailyTopDistrict | null>(null);
  const [scope, setScope] = useState<'local_body' | 'taluk'>('local_body');
  const [topAreas, setTopAreas] = useState<TopReportedArea[]>([]);
  const [recentReports, setRecentReports] = useState<WasteReport[]>([]);
  const [stats, setStats] = useState({ active: 0, cleaned: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      if (!isSupabaseConfigured) {
        setDailyTop(MOCK_DAILY_TOP_DISTRICT);
        setRecentReports(MOCK_WASTE_REPORTS.slice(0, 4));
        setStats({
          active: MOCK_WASTE_REPORTS.filter((r) => r.status === 'active').length,
          cleaned: MOCK_WASTE_REPORTS.filter((r) => r.status === 'cleaned').length,
        });
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const [dailyRes, activeRes, cleanedRes, recentRes] = await Promise.all([
          supabase.rpc('get_daily_top_district'),
          supabase
            .from('waste_reports')
            .select('id', { count: 'exact', head: true })
            .eq('status', 'active'),
          supabase
            .from('waste_reports')
            .select('id', { count: 'exact', head: true })
            .eq('status', 'cleaned'),
          supabase
            .from('waste_reports')
            .select('*, local_body:local_bodies(id, name, name_ml, type, slug)')
            .neq('status', 'spam')
            .order('created_at', { ascending: false })
            .limit(4),
        ]);

        if (dailyRes.data && dailyRes.data.length > 0) {
          setDailyTop(dailyRes.data[0]);
        }
        if (recentRes.data) {
          setRecentReports(recentRes.data as WasteReport[]);
        }
        setStats({
          active: activeRes.count ?? 0,
          cleaned: cleanedRes.count ?? 0,
        });
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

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
            <button
              type="button"
              onClick={signInWithGoogle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0F766E] hover:bg-teal-800 text-white text-xs font-semibold transition"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Continue with Google</span>
            </button>
          </div>
        </div>
      )}

      {/* Top Row: Civic Command Card + Daily Most Polluted District */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Civic Command & Resolution Card */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center text-[11px] font-mono font-semibold uppercase tracking-wider text-[#15803D]">
                {t('liveNow')} • 12 Local Bodies
              </span>
              <span className="text-[11px] font-mono text-slate-500">ALAPPUZHA / KL-04</span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-[#0F172A]">
              {lang === 'ml'
                ? 'ചെങ്ങന്നൂർ താലൂക്ക് മാലിന്യ നിരീക്ഷണം'
                : 'Chengannur Taluk Waste Monitor'}
            </h1>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {lang === 'ml'
                ? 'ചെങ്ങന്നൂർ നഗരസഭയും 11 ഗ്രാമപഞ്ചായത്തുകളും ഉൾപ്പെടുന്ന തത്സമയ മാലിന്യ നിരീക്ഷണം.'
                : 'Verified live-camera hotspot reporting across Chengannur Municipality and 11 Grama Panchayats.'}
            </p>

            {/* Resolution Progress Strip */}
            <div className="mt-4 pt-3.5 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <div className="flex items-center gap-4 tabular-nums">
                  <span>
                    <strong className="text-red-700 font-bold">{stats.active}</strong>{' '}
                    <span className="text-slate-500">{t('activeLabel')}</span>
                  </span>
                  <span>
                    <strong className="text-[#15803D] font-bold">{stats.cleaned}</strong>{' '}
                    <span className="text-slate-500">{t('cleanedLabel')}</span>
                  </span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-slate-600 tabular-nums">
                  {cleanupRate}% resolved
                </span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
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
          </div>

          {/* Primary CTA */}
          <div className="mt-4">
            <Link
              to="/report"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0F766E] hover:bg-teal-800 text-white font-semibold text-xs transition"
            >
              <Camera className="w-4 h-4" />
              <span>{t('reportIllegalDump')}</span>
            </Link>
          </div>
        </section>

        {/* Daily Most Polluted District Banner */}
        <section
          onClick={() => {
            navigate(`/map?district=${dailyTop?.district_slug || 'alappuzha'}&range=24h`);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              navigate(`/map?district=${dailyTop?.district_slug || 'alappuzha'}&range=24h`);
            }
          }}
          className="lg:col-span-5 bg-white border border-slate-200 border-l-4 border-l-amber-600 rounded-lg p-5 cursor-pointer hover:bg-slate-50/70 transition flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                {t('dailyTopBannerTitle')}
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                IST 00:00 RESET
              </span>
            </div>

            {dailyTop ? (
              <div className="mt-3">
                <div className="text-2xl font-bold tracking-tight text-[#0F172A]">
                  {lang === 'ml' ? dailyTop.district_name_ml : dailyTop.district_name}
                </div>
                <div className="mt-2 flex items-baseline gap-4 tabular-nums">
                  <div>
                    <span className="text-xl font-bold text-amber-700">
                      {dailyTop.report_count}
                    </span>{' '}
                    <span className="text-xs text-slate-500">
                      {lang === 'ml' ? 'റിപ്പോർട്ടുകൾ' : 'reports logged'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    <strong className="text-red-700">{dailyTop.active_count}</strong> active
                  </div>
                </div>
                <div className="mt-2 text-[11px] font-mono text-slate-500">
                  {dailyTop.is_fallback_yesterday ? t('yesterdayFallback') : t('todayLabel')}
                </div>
              </div>
            ) : (
              <div className="mt-3 text-sm text-slate-600">
                {loading ? 'Loading IST daily ranking...' : 'Alappuzha'}
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0F766E]">
            <span>Inspect 24h District Map</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </section>
      </div>

      {/* Main 2-Column Section: Recent Verified Sightings + Top 3 Hotspot Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Recent Verified Sightings Feed */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-bold tracking-tight text-[#0F172A]">
              {lang === 'ml' ? 'ഏറ്റവും പുതിയ റിപ്പോർട്ടുകൾ' : 'Recent Verified Sightings'}
            </h2>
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
            <div className="divide-y divide-slate-100">
              {recentReports.map((rep) => (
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
          )}
        </section>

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
      </div>

      {/* Kerala Regions Directory Link */}
      <div>
        <Link
          to="/regions"
          className="flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-lg hover:border-[#0F766E] transition"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Globe2 className="w-4 h-4 text-[#0F766E] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#0F172A] truncate">{t('openRegions')}</div>
              <div className="text-[11px] text-slate-500">14 Districts • Early Access</div>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
        </Link>
      </div>
    </div>
  );
}
