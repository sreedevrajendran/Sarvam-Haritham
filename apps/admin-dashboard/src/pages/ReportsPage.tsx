import { useEffect, useState } from 'react';
import { Search, Trash2, Eye, X } from 'lucide-react';
import { MOCK_WASTE_REPORTS, type ReportStatus, type WasteReport } from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export function ReportsPage() {
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ReportStatus>('all');
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadReports = async () => {
    setLoading(true);
    if (!isSupabaseConfigured) {
      const rows =
        statusFilter === 'all'
          ? MOCK_WASTE_REPORTS
          : MOCK_WASTE_REPORTS.filter((r) => r.status === statusFilter);
      setReports(rows);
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

    const { data } = await query;
    if (data) setReports(data as WasteReport[]);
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
    const { error } = await supabase.from('waste_reports').delete().eq('id', id);
    if (!error) {
      setReports((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const filtered = reports.filter((r) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      r.tracking_code.toLowerCase().includes(q) ||
      (r.local_body?.name || '').toLowerCase().includes(q) ||
      (r.address_text || '').toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-[#0F172A]">All Waste Reports</h1>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search code, area, category..."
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
                <td colSpan={7} className="p-6 text-center text-slate-500">
                  Loading reports...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-slate-500">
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
