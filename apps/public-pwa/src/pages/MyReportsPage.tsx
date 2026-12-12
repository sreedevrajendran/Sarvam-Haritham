import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ChevronRight, Camera } from 'lucide-react';
import { MOCK_WASTE_REPORTS, type WasteReport } from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured, getSavedReportIds } from '../lib/supabase';
import { useLanguage } from '../lib/i18n';

export function MyReportsPage() {
  const { lang, t } = useLanguage();
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const ids = getSavedReportIds();
      if (ids.length === 0) {
        setReports([]);
        setLoading(false);
        return;
      }
      if (!isSupabaseConfigured) {
        setReports(MOCK_WASTE_REPORTS.filter((r) => ids.includes(r.id)));
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from('waste_reports')
        .select('*, local_body:local_bodies(id, name, name_ml, type, slug)')
        .in('id', ids)
        .order('created_at', { ascending: false });
      if (data) setReports(data as WasteReport[]);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-2.5">
        <FileText className="w-5 h-5 text-[#0F766E]" />
        <h1 className="text-base font-bold text-[#0F172A]">{t('myReports')}</h1>
      </div>

      {loading ? (
        <div className="text-center text-sm text-slate-500 py-8">Loading your reports...</div>
      ) : reports.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-4">
          <div className="text-sm font-semibold text-slate-700">
            {lang === 'ml' ? 'റിപ്പോർട്ടുകളൊന്നും സമർപ്പിച്ചിട്ടില്ല' : 'No reports submitted'}
          </div>
          <Link
            to="/report"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0F766E] hover:bg-teal-800 text-white text-xs font-semibold transition"
          >
            <Camera className="w-4 h-4" />
            <span>{t('reportIllegalDump')}</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-2.5">
          {reports.map((rep) => (
            <Link
              key={rep.id}
              to={`/report/${rep.id}`}
              className="flex items-center justify-between gap-3 p-3 bg-white border border-slate-200 rounded-lg hover:border-[#0F766E] transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={rep.photo_url}
                  alt={rep.tracking_code}
                  className="w-14 h-14 rounded object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-mono text-xs font-bold text-[#0F766E]">
                    {rep.tracking_code}
                  </div>
                  <div className="text-sm font-semibold text-[#0F172A] truncate">
                    {rep.local_body?.name || 'Chengannur'}
                  </div>
                  <div className="text-[11px] text-slate-500">{rep.verified_ist_timestamp}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    rep.status === 'cleaned'
                      ? 'bg-emerald-100 text-[#15803D]'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {rep.status}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
