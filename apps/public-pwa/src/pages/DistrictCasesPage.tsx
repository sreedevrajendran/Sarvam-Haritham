import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, MapPin, AlertTriangle, ChevronRight } from 'lucide-react';
import {
  MOCK_DISTRICTS,
  MOCK_LOCAL_BODIES,
  MOCK_WASTE_REPORTS,
  type District,
  type WasteReport,
} from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useLanguage } from '../lib/i18n';

interface ArchivedCleanedRow {
  id: string;
  location_name: string;
  verified_ist_timestamp: string;
  local_body?: {
    id: string;
    name: string;
    name_ml: string;
    type: string;
  } | null;
}

type StatusFilter = 'all' | 'active' | 'cleaned';

export function DistrictCasesPage() {
  const [searchParams] = useSearchParams();
  const districtSlug = searchParams.get('district') || 'alappuzha';
  const mode = searchParams.get('mode') || 'polluted';
  const { lang } = useLanguage();

  const [district, setDistrict] = useState<District | null>(null);
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [archivedCleaned, setArchivedCleaned] = useState<ArchivedCleanedRow[]>([]);
  const [filter, setFilter] = useState<StatusFilter>(mode === 'cleaned' ? 'cleaned' : 'all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setFilter(mode === 'cleaned' ? 'cleaned' : 'all');
  }, [mode]);

  useEffect(() => {
    async function loadDistrictCases() {
      setLoading(true);
      if (!isSupabaseConfigured) {
        const mockDist = MOCK_DISTRICTS.find((d) => d.slug === districtSlug) || MOCK_DISTRICTS[0];
        setDistrict(mockDist);
        const enriched = MOCK_WASTE_REPORTS.filter(
          (r) => r.district_id === mockDist.id && r.status !== 'spam'
        ).map((r) => ({
          ...r,
          local_body: MOCK_LOCAL_BODIES.find((lb) => lb.id === r.local_body_id),
        }));
        setReports(enriched);
        setArchivedCleaned([]);
        setLoading(false);
        return;
      }

      try {
        const { data: distData } = await supabase
          .from('districts')
          .select('*')
          .eq('slug', districtSlug)
          .maybeSingle();

        if (!distData) {
          setLoading(false);
          return;
        }
        setDistrict(distData as District);

        const [repRes, archRes] = await Promise.all([
          supabase
            .from('waste_reports')
            .select('*, local_body:local_bodies(id, name, name_ml, type, slug)')
            .eq('district_id', distData.id)
            .neq('status', 'spam')
            .order('created_at', { ascending: false })
            .limit(100),
          supabase
            .from('cleaned_reports_archive')
            .select('id, location_name, verified_ist_timestamp, local_body:local_bodies(id, name, name_ml, type)')
            .eq('district_id', distData.id)
            .order('reported_at', { ascending: false })
            .limit(100),
        ]);

        if (repRes.data) setReports(repRes.data as WasteReport[]);
        if (archRes.data) setArchivedCleaned(archRes.data as unknown as ArchivedCleanedRow[]);
      } finally {
        setLoading(false);
      }
    }

    loadDistrictCases();
  }, [districtSlug]);

  const areaGroups = useMemo(() => {
    const groups = new Map<
      string,
      {
        areaName: string;
        areaNameMl: string;
        activeCount: number;
        cleanedCount: number;
        reports: WasteReport[];
        archived: ArchivedCleanedRow[];
      }
    >();

    for (const rep of reports) {
      const key = rep.local_body?.id || rep.local_body_id || 'other';
      const areaName = rep.local_body
        ? `${rep.local_body.name} ${rep.local_body.type === 'municipality' ? 'Municipality' : 'Grama Panchayat'}`
        : rep.address_text || 'Reported Area';
      const areaNameMl = rep.local_body?.name_ml || areaName;
      const existing = groups.get(key) || {
        areaName,
        areaNameMl,
        activeCount: 0,
        cleanedCount: 0,
        reports: [],
        archived: [],
      };
      if (rep.status === 'active') existing.activeCount += 1;
      if (rep.status === 'cleaned') existing.cleanedCount += 1;
      existing.reports.push(rep);
      groups.set(key, existing);
    }

    for (const arch of archivedCleaned) {
      const key = arch.local_body?.id || arch.location_name || 'archived';
      const areaName = arch.local_body
        ? `${arch.local_body.name} ${arch.local_body.type === 'municipality' ? 'Municipality' : 'Grama Panchayat'}`
        : arch.location_name;
      const areaNameMl = arch.local_body?.name_ml || areaName;
      const existing = groups.get(key) || {
        areaName,
        areaNameMl,
        activeCount: 0,
        cleanedCount: 0,
        reports: [],
        archived: [],
      };
      existing.cleanedCount += 1;
      existing.archived.push(arch);
      groups.set(key, existing);
    }

    return Array.from(groups.values())
      .filter((g) => {
        if (filter === 'active') return g.activeCount > 0;
        if (filter === 'cleaned') return g.cleanedCount > 0;
        return true;
      })
      .sort((a, b) =>
        mode === 'cleaned'
          ? b.cleanedCount - a.cleanedCount
          : b.activeCount + b.cleanedCount - (a.activeCount + a.cleanedCount)
      );
  }, [reports, archivedCleaned, filter, mode]);

  const totalActive = reports.filter((r) => r.status === 'active').length;
  const totalCleaned = reports.filter((r) => r.status === 'cleaned').length + archivedCleaned.length;

  return (
    <div className="max-w-3xl mx-auto space-y-4 pb-8">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F172A]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'ml' ? 'ഹോം' : 'Back to Home'}</span>
        </Link>
      </div>

      {/* Header Card */}
      <section className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
              {mode === 'cleaned' ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                  <span>{lang === 'ml' ? 'വൃത്തിയാക്കിയ പ്രദേശങ്ങൾ' : 'Cleaned Areas'}</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>{lang === 'ml' ? 'റിപ്പോർട്ട് ചെയ്ത പ്രദേശങ്ങൾ' : 'Reported Areas'}</span>
                </>
              )}
            </div>
            <h1 className="text-lg font-bold tracking-tight text-[#0F172A] mt-1">
              {district
                ? lang === 'ml'
                  ? district.name_ml
                  : `${district.name} District`
                : districtSlug}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
            <span className="px-2 py-1 rounded bg-red-50 text-red-700 border border-red-200 font-semibold">
              {totalActive} active
            </span>
            <span className="px-2 py-1 rounded bg-emerald-50 text-[#15803D] border border-emerald-200 font-semibold">
              {totalCleaned} cleaned
            </span>
          </div>
        </div>

        <div className="inline-flex rounded bg-slate-100 p-0.5 border border-slate-200">
          {(['all', 'active', 'cleaned'] as StatusFilter[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1 rounded text-xs font-semibold capitalize transition ${
                filter === tab
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* Areas & Cases List */}
      {loading ? (
        <div className="bg-white border border-slate-200 rounded-lg p-6 text-center text-xs text-slate-500">
          Loading reported areas...
        </div>
      ) : areaGroups.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-6 text-center text-xs text-slate-500">
          {lang === 'ml'
            ? 'ഈ വിഭാഗത്തിൽ റിപ്പോർട്ടുകൾ ഒന്നുമില്ല.'
            : 'No cases found for this filter in this district.'}
        </div>
      ) : (
        <div className="space-y-3">
          {areaGroups.map((group) => {
            const visibleReports = group.reports.filter((r) =>
              filter === 'all' ? true : r.status === filter
            );
            const showArchived = filter !== 'active' ? group.archived : [];

            return (
              <section
                key={group.areaName}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden"
              >
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <h2 className="text-sm font-bold text-[#0F172A] truncate">
                      {lang === 'ml' ? group.areaNameMl : group.areaName}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-mono tabular-nums">
                    {group.activeCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 font-semibold">
                        {group.activeCount} active
                      </span>
                    )}
                    {group.cleanedCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[#15803D] border border-emerald-200 font-semibold">
                        {group.cleanedCount} clean
                      </span>
                    )}
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  {visibleReports.map((rep) => (
                    <Link
                      key={rep.id}
                      to={`/report/${rep.id}`}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={rep.photo_url}
                          alt={rep.tracking_code}
                          className="w-11 h-11 rounded object-cover border border-slate-200 shrink-0 bg-slate-100"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-xs font-bold text-[#0F172A]">
                              {rep.tracking_code}
                            </span>
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                                rep.status === 'cleaned'
                                  ? 'bg-emerald-50 text-[#15803D] border-emerald-200'
                                  : 'bg-red-50 text-red-700 border-red-200'
                              }`}
                            >
                              {rep.status === 'cleaned' ? 'Cleaned' : 'Active'}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                            <Clock className="w-3 h-3 shrink-0" />
                            <span className="truncate">{rep.verified_ist_timestamp}</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </Link>
                  ))}

                  {showArchived.map((arch) => (
                    <div
                      key={arch.id}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 bg-emerald-50/30"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#0F172A] truncate">
                            {arch.location_name}
                          </span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-[#15803D] border border-emerald-200">
                            Cleared (&gt;7d)
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Reported: {arch.verified_ist_timestamp}
                        </div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
