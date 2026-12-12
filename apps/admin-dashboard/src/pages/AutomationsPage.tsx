import { useEffect, useState } from 'react';
import { RefreshCw, Mail, MessageSquare } from 'lucide-react';
import { MOCK_NOTIFICATIONS, type AuthorityNotification } from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export function AutomationsPage() {
  const [logs, setLogs] = useState<AuthorityNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [retryingId, setRetryingId] = useState<string | null>(null);

  const loadLogs = async () => {
    setLoading(true);
    if (!isSupabaseConfigured) {
      setLogs(MOCK_NOTIFICATIONS);
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from('authority_notifications')
      .select(`
        *,
        report:waste_reports(id, tracking_code, lat, lng, severity, verified_ist_timestamp),
        authority:local_body_authorities(id, authority_name, email)
      `)
      .order('last_attempt_at', { ascending: false })
      .limit(200);
    if (data) setLogs(data as AuthorityNotification[]);
    setLoading(false);
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const handleRetry = async (item: AuthorityNotification) => {
    setRetryingId(item.id);
    try {
      await supabase.functions.invoke('notify-authority', {
        body: {
          report_id: item.report_id,
          retry_notification_id: item.id,
        },
      });
      await loadLogs();
    } finally {
      setRetryingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A]">Automated Authority Forwarding Logs</h1>
          <p className="text-xs text-slate-500">
            Resend emails, Telegram alerts & 50m/24h PostGIS deduplication records
          </p>
        </div>
        <button
          type="button"
          onClick={loadLogs}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-slate-200 text-slate-600">
              <th className="p-3 font-semibold">Report</th>
              <th className="p-3 font-semibold">Channel</th>
              <th className="p-3 font-semibold">Recipient Authority</th>
              <th className="p-3 font-semibold">Status</th>
              <th className="p-3 font-semibold">Details / Error</th>
              <th className="p-3 font-semibold">Attempts</th>
              <th className="p-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {loading ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-slate-500">
                  Loading notification logs...
                </td>
              </tr>
            ) : logs.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-slate-500">
                  No automated notifications logged yet.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-[#0F766E]">
                    {log.report?.tracking_code || log.report_id.slice(0, 8)}
                  </td>
                  <td className="p-3">
                    <span className="inline-flex items-center gap-1 uppercase font-semibold text-slate-700">
                      {log.channel === 'telegram' ? (
                        <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
                      ) : (
                        <Mail className="w-3.5 h-3.5 text-[#0F766E]" />
                      )}
                      {log.channel}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="font-semibold text-[#0F172A]">
                      {log.authority?.authority_name || '—'}
                    </div>
                    <div className="text-[11px] text-slate-500">{log.authority?.email || ''}</div>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                        log.status === 'sent'
                          ? 'bg-emerald-100 text-[#15803D]'
                          : log.status === 'deduplicated'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-600 max-w-xs truncate">
                    {log.error_message || log.provider_message_id || 'OK'}
                  </td>
                  <td className="p-3 font-semibold">{log.attempt_count}</td>
                  <td className="p-3 text-right">
                    <button
                      type="button"
                      disabled={retryingId === log.id}
                      onClick={() => handleRetry(log)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`w-3 h-3 ${retryingId === log.id ? 'animate-spin' : ''}`}
                      />
                      <span>Retry / Resend</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
