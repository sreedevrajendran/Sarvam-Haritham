import { useEffect, useState } from 'react';
import { Search, Trash2, Eye, X, AlertTriangle, Check, Ban } from 'lucide-react';
import {
  MOCK_REMOVAL_REQUESTS,
  MOCK_WASTE_REPORTS,
  type ReportRemovalRequest,
  type ReportStatus,
  type WasteReport,
} from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export function ReportsPage() {
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [removalRequests, setRemovalRequests] = useState<ReportRemovalRequest[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ReportStatus>('all');
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [purgeMsg, setPurgeMsg] = useState<string | null>(null);

  const loadReports = async () => {
    setLoading(true);
    if (!isSupabaseConfigured) {
      const rows =
        statusFilter === 'all'
          ? MOCK_WASTE_REPORTS
          : MOCK_WASTE_REPORTS.filter((r) => r.status === statusFilter);
      setReports(rows);
      setRemovalRequests(MOCK_REMOVAL_REQUESTS.filter((req) => req.status === 'pending'));
      setLoading(false);
      return;
    }

    let query = supabase
      .from('waste_reports')
      .select(`
        *,
        local_body:local_bodies(id, name, slug),
        district:districts(id, name)
      `)
      .order('created_at', { ascending: false })
      .limit(200);

    if (statusFilter !== 'all') {
      query = query.eq('status', statusFilter);
    }

    const [repRes, remRes] = await Promise.all([
      query,
      supabase
        .from('report_removal_requests')
        .select(`
          *,
          report:waste_reports(id, tracking_code, photo_url, lat, lng, verified_ist_timestamp, local_body:local_bodies(name))
        `)
        .eq('status', 'pending')
        .order('created_at', { ascending: false }),
    ]);

    if (repRes.data) setReports(repRes.data as WasteReport[]);
    if (remRes.data) setRemovalRequests(remRes.data as ReportRemovalRequest[]);
    setLoading(false);
  };

  useEffect(() => {
    loadReports();
  }, [statusFilter]);

  const updateStatus = async (id: string, nextStatus: ReportStatus) => {
    const { error } = await supabase
      .from('waste_reports')
      .update({
        status: nextStatus,
        cleaned_at: nextStatus === 'cleaned' ? new Date().toISOString() : null,
      })
      .eq('id', id);

    if (!error) {
      setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r)));
    }
  };

  const deleteReport = async (id: string) => {
    if (!window.confirm('Permanently delete this report?')) return;
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('waste_reports').delete().eq('id', id);
      if (error) return;
    }
    setReports((prev) => prev.filter((r) => r.id !== id));
    setRemovalRequests((prev) => prev.filter((req) => req.report_id !== id));
  };

  const approveRemoval = async (req: ReportRemovalRequest) => {
    if (!window.confirm(`Approve removal & delete report ${req.report?.tracking_code || ''}?`)) {
      return;
    }
    if (isSupabaseConfigured && req.report_id) {
      await supabase
        .from('report_removal_requests')
        .update({
          status: 'approved',
          admin_feedback: 'Report verified and removed by admin.',
          reviewed_at: new Date().toISOString(),
        })
        .eq('id', req.id);

      const { error } = await supabase.from('waste_reports').delete().eq('id', req.report_id);
      if (error) return;
    }
    setReports((prev) => prev.filter((r) => r.id !== req.report_id));
    setRemovalRequests((prev) => prev.filter((item) => item.id !== req.id));
  };

  const rejectRemoval = async (req: ReportRemovalRequest) => {
    if (isSupabaseConfigured) {
      await supabase
        .from('report_removal_requests')
        .update({
          status: 'rejected',
          admin_feedback: 'Report was retained after admin review.',
          reviewed_at: new Date().toISOString(),
        })
        .eq('id', req.id);
    }
    setRemovalRequests((prev) => prev.filter((item) => item.id !== req.id));
  };

  const handlePurgeCleaned = async () => {
    if (!isSupabaseConfigured) return;
    const { data, error } = await supabase.rpc('purge_old_cleaned_reports');
    if (error) {
      setPurgeMsg(`Purge error: ${error.message}`);
      return;
    }
    const result = data as { deleted_count?: number; photo_paths?: string[] } | null;
    const count = result?.deleted_count ?? 0;
    const photoPaths = result?.photo_paths ?? [];
    if (photoPaths.length > 0) {
      const { error: storageError } = await supabase.storage
        .from('waste-photos')
        .remove(photoPaths);
      if (storageError) {
        setPurgeMsg(
          `Removed ${count} cleared report(s), but photo cleanup failed: ${storageError.message}`
        );
        await loadReports();
        return;
      }
    }
    setPurgeMsg(`Removed ${count} cleared report(s) older than 7 days.`);
    await loadReports();
  };

  const filtered = reports.filter((r) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      r.tracking_code.toLowerCase().includes(q) ||
      (r.local_body?.name || '').toLowerCase().includes(q) ||
      (r.reporter_name || '').toLowerCase().includes(q) ||
      (r.address_text || '').toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5">
      {/* Citizen Removal Requests Review Queue */}
      {removalRequests.length > 0 && (
        <section className="bg-amber-50 border border-amber-300 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
            <h2 className="text-sm font-bold text-[#0F172A]">
              Pending Citizen Removal Requests ({removalRequests.length})
            </h2>
          </div>

          <div className="space-y-2">
            {removalRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white border border-amber-200 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {req.report?.photo_url && (
                    <button
                      type="button"
                      onClick={() => setPreviewPhoto(req.report!.photo_url)}
                      className="shrink-0"
                    >
                      <img
                        src={req.report.photo_url}
                        alt={req.report.tracking_code}
                        className="w-12 h-12 rounded object-cover border border-slate-200"
                      />
                    </button>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#0F766E]">
                        {req.report?.tracking_code || req.tracking_code || req.report_id?.slice(0, 8) || 'Report'}
                      </span>
                      <span className="text-xs font-semibold text-[#0F172A]">
                        by {req.reporter_name || 'Citizen'}
                      </span>
                    </div>
                    <div className="text-xs text-slate-700 mt-1">
                      <strong>Reason:</strong> {req.reason}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {req.report?.local_body?.name || ''} • {req.report?.verified_ist_timestamp || ''}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => approveRemoval(req)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve & Delete</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => rejectRemoval(req)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A]">All Waste Reports</h1>
          <p className="text-[11px] text-slate-500">
            Cleared cases & photos are automatically removed after 7 days to save storage.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePurgeCleaned}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
          >
            Purge Cleaned (&gt;7d)
          </button>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search code, reporter, area..."
              className="pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white w-56"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | ReportStatus)}
            className="text-xs border border-slate-300 rounded-lg px-2.5 py-2 bg-white font-medium"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="cleaned">Cleaned</option>
            <option value="spam">Spam</option>
          </select>
        </div>
      </div>

      {purgeMsg && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-[#15803D] font-medium">
          {purgeMsg}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-slate-200 text-slate-600">
              <th className="p-3 font-semibold">Photo</th>
              <th className="p-3 font-semibold">Tracking ID</th>
              <th className="p-3 font-semibold">Reporter</th>
              <th className="p-3 font-semibold">Local Body</th>
              <th className="p-3 font-semibold">IST Time</th>
              <th className="p-3 font-semibold">Severity / Cat</th>
              <th className="p-3 font-semibold">Status Override</th>
              <th className="p-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {loading ? (
              <tr>
                <td colSpan={8} className="p-6 text-center text-slate-500">
                  Loading reports...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-6 text-center text-slate-500">
                  No reports match the current filter.
                </td>
              </tr>
            ) : (
              filtered.map((rep) => (
                <tr key={rep.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => setPreviewPhoto(rep.photo_url)}
                      className="relative group block"
                      title="Preview photo"
                    >
                      <img
                        src={rep.photo_url}
                        alt={rep.tracking_code}
                        className="w-12 h-12 rounded object-cover border border-slate-200"
                      />
                      <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded flex items-center justify-center text-white">
                        <Eye className="w-4 h-4" />
                      </span>
                    </button>
                  </td>
                  <td className="p-3 font-bold text-[#0F766E]">{rep.tracking_code}</td>
                  <td className="p-3">
                    <div className="font-semibold text-[#0F172A]">
                      {rep.reporter_name || 'Anonymous'}
                    </div>
                    <div className="text-[11px] text-slate-500">{rep.reporter_email || ''}</div>
                  </td>
                  <td className="p-3">
                    <div className="font-semibold text-[#0F172A]">{rep.local_body?.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {rep.lat.toFixed(4)}, {rep.lng.toFixed(4)}
                    </div>
                  </td>
                  <td className="p-3 text-slate-600">{rep.verified_ist_timestamp}</td>
                  <td className="p-3">
                    <span className="uppercase font-bold text-slate-800">{rep.severity}</span>
                    <div className="text-[11px] text-slate-500">{rep.category}</div>
                  </td>
                  <td className="p-3">
                    <select
                      value={rep.status}
                      onChange={(e) => updateStatus(rep.id, e.target.value as ReportStatus)}
                      className="border border-slate-300 rounded px-2 py-1 text-xs font-semibold bg-white"
                    >
                      <option value="active">Active</option>
                      <option value="cleaned">Cleaned</option>
                      <option value="spam">Spam</option>
                    </select>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      type="button"
                      onClick={() => deleteReport(rep.id)}
                      className="p-1.5 rounded text-red-600 hover:bg-red-50"
                      title="Delete report"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Photo Preview Modal */}
      {previewPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setPreviewPhoto(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-bold text-[#0F172A]">Watermarked Evidence Preview</span>
              <button
                type="button"
                onClick={() => setPreviewPhoto(null)}
                className="p-1 rounded hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img src={previewPhoto} alt="Evidence" className="w-full max-h-[75vh] object-contain bg-black" />
          </div>
        </div>
      )}
    </div>
  );
}
