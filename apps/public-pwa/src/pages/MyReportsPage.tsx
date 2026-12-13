import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  ChevronRight,
  Camera,
  Trash2,
  Clock,
  Bell,
  CheckCircle2,
  XCircle,
  MapPin,
} from 'lucide-react';
import {
  MOCK_WASTE_REPORTS,
  type ReportRemovalRequest,
  type WasteReport,
} from '@kerala-civic/shared';
import {
  supabase,
  isSupabaseConfigured,
  getSavedReportIds,
  getRemovalRequestedIds,
} from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';
import { RequestRemovalModal } from '../components/RequestRemovalModal';

export function MyReportsPage() {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [clearedArchive, setClearedArchive] = useState<
    Array<{ id: string; location_name: string; verified_ist_timestamp: string }>
  >([]);
  const [removalFeedback, setRemovalFeedback] = useState<ReportRemovalRequest[]>([]);
  const [openedRegions, setOpenedRegions] = useState<string[]>([]);
  const [requestedIds, setRequestedIds] = useState<string[]>(() => getRemovalRequestedIds());
  const [modalTarget, setModalTarget] = useState<{ id: string; code: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    const localIds = getSavedReportIds();

    if (!isSupabaseConfigured) {
      setReports(MOCK_WASTE_REPORTS.filter((r) => localIds.includes(r.id)));
      setLoading(false);
      return;
    }

    if (!user) {
      setReports([]);
      setRemovalFeedback([]);
      setClearedArchive([]);
      setOpenedRegions([]);
      setLoading(false);
      return;
    }

    // Load user's reports strictly by authenticated user ID
    const { data } = await supabase
      .from('waste_reports')
      .select('*, local_body:local_bodies(id, name, name_ml, type, slug)')
      .eq('reporter_user_id', user.id)
      .order('created_at', { ascending: false });
    if (data) setReports(data as WasteReport[]);

    // Load removal request notifications / feedback strictly for this user
    const { data: reqData } = await supabase
      .from('report_removal_requests')
      .select('*')
      .eq('reporter_user_id', user.id)
      .order('created_at', { ascending: false });
    const fbRows = (reqData as ReportRemovalRequest[]) || [];
    setRemovalFeedback(fbRows);

    // Mark reviewed removal messages as read once user views My Submits
    const reviewedIds = fbRows
      .filter((r) => r.status === 'approved' || r.status === 'rejected')
      .map((r) => `rem-${r.id}-${r.status}`);
    if (reviewedIds.length > 0) {
      try {
        const raw = localStorage.getItem('gkg_seen_notif_ids');
        const seen: string[] = raw ? JSON.parse(raw) : [];
        const merged = Array.from(new Set([...seen, ...reviewedIds]));
        localStorage.setItem('gkg_seen_notif_ids', JSON.stringify(merged));
        window.dispatchEvent(new Event('gkg-notifs-updated'));
      } catch {
        // ignore storage errors
      }
    }

    // Load archived cleared cases (>7 days) for this user (location + reported date/time only)
    const { data: archData } = await supabase
      .from('cleaned_reports_archive')
      .select('id, location_name, verified_ist_timestamp')
      .eq('reporter_user_id', user.id)
      .order('reported_at', { ascending: false });
    if (archData) {
      setClearedArchive(
        archData as Array<{ id: string; location_name: string; verified_ist_timestamp: string }>
      );
    }

    // Load newly opened regions for this user (status='notified' OR target district/taluk is now live)
    const { data: eaData } = await supabase
      .from('early_access_subscribers')
      .select('target_type, target_id, target_name, status')
      .eq('user_id', user.id);

    if (eaData && eaData.length > 0) {
      const distIds = eaData.filter((r) => r.target_type === 'district').map((r) => r.target_id);
      const talukIds = eaData.filter((r) => r.target_type === 'taluk').map((r) => r.target_id);
      const [liveDists, liveTaluks] = await Promise.all([
        distIds.length > 0
          ? supabase.from('districts').select('id').in('id', distIds).eq('is_live', true)
          : Promise.resolve({ data: [] }),
        talukIds.length > 0
          ? supabase.from('taluks').select('id').in('id', talukIds).eq('is_live', true)
          : Promise.resolve({ data: [] }),
      ]);
      const liveSet = new Set([
        ...((liveDists.data || []) as Array<{ id: string }>).map((d) => d.id),
        ...((liveTaluks.data || []) as Array<{ id: string }>).map((tk) => tk.id),
      ]);
      const opened = eaData
        .filter((r) => r.status === 'notified' || liveSet.has(r.target_id))
        .map((r) => r.target_name);
      setOpenedRegions(Array.from(new Set(opened)));
    } else {
      setOpenedRegions([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-2.5">
        <FileText className="w-5 h-5 text-[#0F766E]" />
        <h1 className="text-base font-bold text-[#0F172A]">{t('myReports')}</h1>
      </div>

      {/* Newly Opened Areas Notification */}
      {openedRegions.length > 0 && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3.5 flex items-start gap-2.5">
          <Bell className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
          <div className="text-xs text-[#0F172A]">
            <strong className="text-[#15803D]">Requested Area Now Live!</strong>{' '}
            {openedRegions.join(', ')} is now open for waste reporting.
          </div>
        </div>
      )}

      {/* Cleared Cases Archive (>7 Days): Count + Location + Reported Date & Time Only */}
      {clearedArchive.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-200 bg-emerald-50/70 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                Cleared Cases (&gt;7 Days)
              </h2>
            </div>
            <span className="font-mono text-xs font-bold text-[#15803D]">
              {clearedArchive.length} cleared
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {clearedArchive.map((item) => (
              <div
                key={item.id}
                className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                  <span className="truncate">{item.location_name}</span>
                </span>
                <span className="font-mono text-[11px] text-slate-500 shrink-0">
                  {item.verified_ist_timestamp}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Removal Request Status & Admin Feedback Notifications */}
      {removalFeedback.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-200 bg-[#F8FAFC] flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#0F766E]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Removal Request Notifications
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {removalFeedback.map((fb) => (
              <div key={fb.id} className="px-4 py-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#0F766E]">
                      {fb.tracking_code || fb.report_id?.slice(0, 8) || 'Report'}
                    </span>
                    {fb.status === 'approved' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-[#15803D]">
                        <CheckCircle2 className="w-3 h-3" />
                        Removed by Admin
                      </span>
                    ) : fb.status === 'rejected' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-red-100 text-red-700">
                        <XCircle className="w-3 h-3" />
                        Not Removed (Rejected)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-800">
                        <Clock className="w-3 h-3" />
                        Pending Review
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    <strong>Your reason:</strong> {fb.reason}
                  </div>
                  {fb.admin_feedback && (
                    <div className="text-xs text-[#0F172A] mt-0.5 font-medium">
                      <strong>Admin feedback:</strong> {fb.admin_feedback}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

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
          {reports.map((rep) => {
            const isRequested =
              requestedIds.includes(rep.id) ||
              removalFeedback.some((fb) => fb.report_id === rep.id);
            return (
              <div
                key={rep.id}
                className="bg-white border border-slate-200 rounded-lg p-3 space-y-2.5"
              >
                <Link
                  to={`/report/${rep.id}`}
                  className="flex items-center justify-between gap-3"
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

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  {isRequested ? (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-700">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Removal Requested (Check notifications above)</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setModalTarget({ id: rep.id, code: rep.tracking_code })}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-red-600 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Request Removal</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalTarget && (
        <RequestRemovalModal
          reportId={modalTarget.id}
          trackingCode={modalTarget.code}
          onClose={() => setModalTarget(null)}
          onSubmitted={(id) => {
            setRequestedIds((prev) => [...prev, id]);
            loadData();
          }}
        />
      )}
    </div>
  );
}
