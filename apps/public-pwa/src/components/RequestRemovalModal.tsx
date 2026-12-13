import { useState } from 'react';
import { Trash2, X, AlertCircle } from 'lucide-react';
import { removalRequestSchema, toSafeErrorMessage } from '@kerala-civic/shared';
import {
  supabase,
  isSupabaseConfigured,
  markRemovalRequestedLocally,
  saveRemovalRequestIdLocally,
} from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';

interface RequestRemovalModalProps {
  reportId: string;
  trackingCode: string;
  onClose: () => void;
  onSubmitted: (reportId: string) => void;
}

const PRESET_REASONS = [
  'Accidental submission',
  'Duplicate report of same spot',
  'Wrong location captured',
  'Waste already cleared',
];

export function RequestRemovalModal({
  reportId,
  trackingCode,
  onClose,
  onSubmitted,
}: RequestRemovalModalProps) {
  const { lang } = useLanguage();
  const { user, userName, userEmail } = useAuth();
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = removalRequestSchema.safeParse({ reportId, reason });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please enter a valid reason.');
      return;
    }
    const trimmed = parsed.data.reason;

    setSubmitting(true);
    setError(null);

    try {
      if (isSupabaseConfigured) {
        const reqId = crypto.randomUUID();
        const payload = {
          id: reqId,
          report_id: reportId,
          tracking_code: trackingCode,
          reporter_user_id: user?.id ?? null,
          reporter_name: userName,
          reporter_email: userEmail,
          reason: trimmed,
          status: 'pending' as const,
        };

        let { error: insErr } = await supabase.from('report_removal_requests').insert(payload);
        if (insErr && insErr.code === '23503') {
          const retry = await supabase
            .from('report_removal_requests')
            .insert({ ...payload, reporter_user_id: null });
          insErr = retry.error;
        }
        if (insErr) throw insErr;
        saveRemovalRequestIdLocally(reqId);
      }

      markRemovalRequestedLocally(reportId);
      onSubmitted(reportId);
      onClose();
    } catch (err) {
      setError(toSafeErrorMessage(err, 'Failed to submit removal request. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-md rounded-t-xl sm:rounded-xl border border-slate-200 overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#0F172A]">
              {lang === 'ml' ? 'റിപ്പോർട്ട് നീക്കം ചെയ്യാൻ അഭ്യർത്ഥിക്കുക' : 'Request Report Removal'}
            </h2>
            <p className="text-[11px] font-mono text-[#0F766E]">{trackingCode}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          <p className="text-xs text-slate-600">
            {lang === 'ml'
              ? 'അഡ്മിൻ പരിശോധിച്ച ശേഷം ഈ റിപ്പോർട്ട് നീക്കം ചെയ്യുന്നതാണ്. കാരണം വ്യക്തമാക്കുക:'
              : 'An admin will review your request and remove the report. Please mention the reason:'}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {PRESET_REASONS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setReason(preset)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition ${
                  reason === preset
                    ? 'bg-teal-50 border-[#0F766E] text-[#0F766E]'
                    : 'bg-[#F8FAFC] border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason for deleting this report..."
            className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-[#0F766E]"
          />

          {error && (
            <div className="p-2.5 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 disabled:bg-slate-400 text-white text-xs font-semibold"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{submitting ? 'Submitting...' : 'Submit Removal Request'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
