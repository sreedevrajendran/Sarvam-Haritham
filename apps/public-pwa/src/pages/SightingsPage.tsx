import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  ExternalLink,
  Camera,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
} from 'lucide-react';
import {
  MOCK_DISTRICTS,
  MOCK_LOCAL_BODIES,
  MOCK_WASTE_REPORTS,
  type WasteReport,
} from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useLanguage } from '../lib/i18n';

type FeedFilter = 'all' | 'active' | 'cleaned';

export function SightingsPage() {
  const { lang } = useLanguage();
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSightings() {
      setLoading(true);
      if (!isSupabaseConfigured) {
        const enriched = MOCK_WASTE_REPORTS.filter((r) => r.status !== 'spam').map((r) => ({
          ...r,
          local_body: MOCK_LOCAL_BODIES.find((lb) => lb.id === r.local_body_id),
          district: MOCK_DISTRICTS.find((d) => d.id === r.district_id),
        }));
        setReports(enriched);
        setLoading(false);
        return;
      }

      try {
        const { data } = await supabase
          .from('waste_reports')
          .select(
            '*, local_body:local_bodies(id, name, name_ml, type, slug), district:districts(id, name, name_ml, slug)'
          )
          .neq('status', 'spam')
          .order('created_at', { ascending: false })
          .limit(40);

        if (data) setReports(data as WasteReport[]);
      } finally {
        setLoading(false);
      }
    }
    loadSightings();
  }, []);

  const visibleReports = reports.filter((r) => (filter === 'all' ? true : r.status === filter));

  return (
    <div className="max-w-xl mx-auto space-y-4 pb-8">
      {/* Sticky Filter Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-base font-bold tracking-tight text-[#0F172A]">
            {lang === 'ml' ? 'ഏറ്റവും പുതിയ കാഴ്ചകൾ' : 'Latest Sightings'}
          </h1>
          <p className="text-[11px] text-slate-500">
            {lang === 'ml'
              ? 'തത്സമയ മാലിന്യ റിപ്പോർട്ടുകൾ'
              : 'Verified civic reports across live districts'}
          </p>
        </div>

        <div className="inline-flex rounded-md bg-slate-100 p-0.5 border border-slate-200">
          {(['all', 'active', 'cleaned'] as FeedFilter[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold capitalize transition ${
                filter === tab
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-xs text-slate-500">
          Loading latest sightings...
        </div>
      ) : visibleReports.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <p className="text-xs text-slate-500">No sightings found for this filter.</p>
          <Link
            to="/report"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F766E] text-white text-xs font-semibold"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Report Illegal Dump</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleReports.map((rep) => {
            const mapsUrl = `https://maps.google.com/?q=${rep.lat},${rep.lng}`;
            const localBodyLabel = rep.local_body
              ? lang === 'ml'
                ? rep.local_body.name_ml
                : rep.local_body.name
              : 'Verified Location';
            const districtLabel = rep.district
              ? lang === 'ml'
                ? rep.district.name_ml
                : `${rep.district.name} Dist.`
              : '';

            return (
              <article
                key={rep.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
              >
                {/* Post Header (Location + District + Status) */}
                <div className="px-4 py-3 flex items-center justify-between gap-2 border-b border-slate-100">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#0F766E]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0F172A] truncate">
                        {localBodyLabel}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {districtLabel ? `${districtLabel} • ` : ''}
                        <span className="font-mono">{rep.tracking_code}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0 ${
                      rep.status === 'cleaned'
                        ? 'bg-emerald-50 text-[#15803D] border border-emerald-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {rep.status === 'cleaned' ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <AlertTriangle className="w-3 h-3" />
                    )}
                    <span>{rep.status}</span>
                  </span>
                </div>

                {/* Full-width Evidence Photo */}
                <Link to={`/report/${rep.id}`} className="block bg-slate-100">
                  <img
                    src={rep.photo_url}
                    alt={rep.tracking_code}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </Link>

                {/* Post Details & Actions */}
                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-600">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                      <span>{rep.verified_ist_timestamp}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-semibold text-[#0F172A] uppercase text-[10px]">
                      {rep.category} • {rep.severity}
                    </span>
                  </div>

                  {rep.address_text && (
                    <p className="text-xs text-slate-700 line-clamp-2">{rep.address_text}</p>
                  )}

                  {rep.description && (
                    <p className="text-xs text-slate-600 bg-[#F8FAFC] px-3 py-2 rounded-lg border border-slate-100">
                      {rep.description}
                    </p>
                  )}

                  <div className="pt-1 flex items-center justify-between gap-2 border-t border-slate-100">
                    <Link
                      to={`/report/${rep.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
                    >
                      <span>View Report</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0F172A]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Google Maps</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
