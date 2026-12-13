import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, ExternalLink, MessageCircle, Trash2 } from 'lucide-react';
import {
  LSGD_WHATSAPP_DISPLAY,
  LSGD_WHATSAPP_NUMBER,
  MOCK_WASTE_REPORTS,
  type WasteReport,
} from '@kerala-civic/shared';
import {
  supabase,
  isSupabaseConfigured,
  getRemovalRequestedIds,
  getSavedReportIds,
} from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';
import { RequestRemovalModal } from '../components/RequestRemovalModal';

export function ReportDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { lang } = useLanguage();
  const { user } = useAuth();
  const [report, setReport] = useState<WasteReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [showRemovalModal, setShowRemovalModal] = useState(false);
  const [removalRequested, setRemovalRequested] = useState(() =>
    id ? getRemovalRequestedIds().includes(id) : false
  );

  useEffect(() => {
    async function load() {
      if (!id || !isSupabaseConfigured) {
        const mock = MOCK_WASTE_REPORTS.find((r) => r.id === id) || null;
        setReport(mock);
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from('waste_reports')
        .select(`
          *,
          local_body:local_bodies(id, name, name_ml, type, slug),
          taluk:taluks(id, name, name_ml, slug),
          district:districts(id, name, name_ml, slug)
        `)
        .eq('id', id)
        .single();
      if (data) setReport(data as WasteReport);
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return <div className="p-6 text-center text-sm text-slate-500">Loading report...</div>;
  }

  if (!report) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-3">
        <div className="text-sm font-semibold text-slate-700">Report not found.</div>
        <Link to="/map" className="text-xs font-semibold text-[#0F766E] hover:underline">
          Back to Hotspot Map
        </Link>
      </div>
    );
  }

  const mapsUrl = `https://maps.google.com/?q=${report.lat},${report.lng}`;
  const whatsappHref = `https://wa.me/${LSGD_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Waste Report ${report.tracking_code} at ${report.local_body?.name}: ${mapsUrl}`
  )}`;

  return (
    <div className="space-y-4">
      <Link
        to="/map"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Map</span>
      </Link>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <img
          src={report.photo_url}
          alt="Verified waste evidence"
          className="w-full max-h-96 object-cover bg-slate-100"
        />
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-[#0F766E]">{report.tracking_code}</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                report.status === 'cleaned'
                  ? 'bg-emerald-100 text-[#15803D]'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {report.status}
            </span>
          </div>

          <div className="text-base font-bold text-[#0F172A]">
            {lang === 'ml' ? report.local_body?.name_ml : report.local_body?.name}
          </div>

          <div className="space-y-1.5 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#0F766E]" />
              <span>{report.verified_ist_timestamp}</span>
            </div>
            <div className="flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
              <span>
                {report.address_text || `${report.lat.toFixed(6)}, ${report.lng.toFixed(6)}`}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200">
              <div className="text-slate-500">Category</div>
              <div className="font-bold text-[#0F172A]">{report.category}</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200">
              <div className="text-slate-500">Severity</div>
              <div className="font-bold text-[#0F172A] uppercase">{report.severity}</div>
            </div>
          </div>

          {report.description && (
            <p className="text-sm text-slate-700 bg-[#F8FAFC] p-3 rounded-lg border border-slate-200">
              {report.description}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open in Google Maps</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] text-white text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>LSGD WhatsApp ({LSGD_WHATSAPP_DISPLAY})</span>
            </a>
          </div>

          {user &&
            (report.reporter_user_id === user.id ||
              (!report.reporter_user_id && getSavedReportIds().includes(report.id))) && (
              <div className="pt-2 border-t border-slate-100">
                {removalRequested ? (
                  <div className="text-xs font-semibold text-amber-700 inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>Removal Requested (Pending Admin Review)</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowRemovalModal(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Accidental submit? Request Removal</span>
                  </button>
                )}
              </div>
            )}
        </div>
      </div>

      {showRemovalModal && (
        <RequestRemovalModal
          reportId={report.id}
          trackingCode={report.tracking_code}
          onClose={() => setShowRemovalModal(false)}
          onSubmitted={() => setRemovalRequested(true)}
        />
      )}
    </div>
  );
}
