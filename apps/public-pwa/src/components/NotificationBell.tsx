import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, CheckCircle2, XCircle, Clock, MapPin, Check } from 'lucide-react';
import type { ReportRemovalRequest } from '@kerala-civic/shared';
import {
  supabase,
  isSupabaseConfigured,
  getSavedEarlyAccessTargets,
} from '../lib/supabase';
import { useAuth } from '../lib/auth';

const SEEN_NOTIFS_KEY = 'gkg_seen_notif_ids';

interface NotificationItem {
  id: string;
  kind: 'removal_approved' | 'removal_rejected' | 'removal_pending' | 'area_live' | 'report_cleaned';
  title: string;
  subtitle: string;
  createdAt: string;
  linkTo: string;
}

function getSeenIds(): string[] {
  try {
    const raw = localStorage.getItem(SEEN_NOTIFS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function NotificationBell() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [seenIds, setSeenIds] = useState<string[]>(() => getSeenIds());
  const panelRef = useRef<HTMLDivElement | null>(null);

  const loadNotifications = async () => {
    if (!isSupabaseConfigured) return;

    const eaTargets = getSavedEarlyAccessTargets();
    const nextItems: NotificationItem[] = [];

    // 1. User-specific removal request & report cleaned updates (ONLY when signed in)
    if (user) {
      const [remRes, cleanedRes] = await Promise.all([
        supabase
          .from('report_removal_requests')
          .select('*')
          .eq('reporter_user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(15),
        supabase
          .from('waste_reports')
          .select('id, tracking_code, cleaned_at, created_at, local_body:local_bodies(name)')
          .eq('reporter_user_id', user.id)
          .eq('status', 'cleaned')
          .order('cleaned_at', { ascending: false })
          .limit(10),
      ]);

      if (remRes.data) {
        for (const r of remRes.data as ReportRemovalRequest[]) {
          const code = r.tracking_code || r.report_id?.slice(0, 8) || 'Report';
          if (r.status === 'approved') {
            nextItems.push({
              id: `rem-${r.id}-approved`,
              kind: 'removal_approved',
              title: `${code} — Removed by Admin`,
              subtitle: r.admin_feedback || 'Your removal request was approved.',
              createdAt: r.reviewed_at || r.created_at,
              linkTo: '/my-reports',
            });
          } else if (r.status === 'rejected') {
            nextItems.push({
              id: `rem-${r.id}-rejected`,
              kind: 'removal_rejected',
              title: `${code} — Removal Rejected`,
              subtitle: r.admin_feedback || 'Admin retained this report after review.',
              createdAt: r.reviewed_at || r.created_at,
              linkTo: '/my-reports',
            });
          } else {
            nextItems.push({
              id: `rem-${r.id}-pending`,
              kind: 'removal_pending',
              title: `${code} — Removal Pending`,
              subtitle: `Reason: ${r.reason}`,
              createdAt: r.created_at,
              linkTo: '/my-reports',
            });
          }
        }
      }

      if (cleanedRes.data) {
        for (const rep of cleanedRes.data as unknown as Array<{
          id: string;
          tracking_code: string;
          cleaned_at: string | null;
          created_at: string;
          local_body: { name: string } | null;
        }>) {
          nextItems.push({
            id: `cleaned-${rep.id}`,
            kind: 'report_cleaned',
            title: `${rep.tracking_code} — Marked Cleaned!`,
            subtitle: rep.local_body?.name
              ? `Hotspot in ${rep.local_body.name} has been cleaned.`
              : 'Your reported hotspot has been marked cleaned.',
            createdAt: rep.cleaned_at || rep.created_at,
            linkTo: `/report/${rep.id}`,
          });
        }
      }
    }

    // 2. Early access area-live notifications (check BOTH DB subscribers AND local targets)
    const seenTargetKeys = new Set<string>();
    const allTargetIds = new Set<string>(eaTargets);

    if (user) {
      const { data: eaRows } = await supabase
        .from('early_access_subscribers')
        .select('id, target_type, target_id, target_name, status, notified_at, created_at')
        .eq('user_id', user.id);

      if (eaRows) {
        for (const row of eaRows as Array<{
          id: string;
          target_type: string;
          target_id: string;
          target_name: string;
          status: string;
          notified_at: string | null;
          created_at: string;
        }>) {
          allTargetIds.add(row.target_id);
          if (row.status === 'notified') {
            seenTargetKeys.add(row.target_id);
            nextItems.push({
              id: `ea-${row.target_id}`,
              kind: 'area_live',
              title: `${row.target_name} is now LIVE!`,
              subtitle: 'Early access opened — you can now submit reports here.',
              createdAt: row.notified_at || row.created_at,
              linkTo: '/report',
            });
          }
        }
      }
    }

    const targetIdList = Array.from(allTargetIds);
    if (targetIdList.length > 0) {
      const [dRes, tRes] = await Promise.all([
        supabase.from('districts').select('id, name').in('id', targetIdList).eq('is_live', true),
        supabase.from('taluks').select('id, name').in('id', targetIdList).eq('is_live', true),
      ]);
      for (const d of (dRes.data || []) as Array<{ id: string; name: string }>) {
        if (seenTargetKeys.has(d.id)) continue;
        seenTargetKeys.add(d.id);
        nextItems.push({
          id: `ea-dist-${d.id}`,
          kind: 'area_live',
          title: `${d.name} is now LIVE!`,
          subtitle: 'Early access opened — tap to report.',
          createdAt: new Date().toISOString(),
          linkTo: '/report',
        });
      }
      for (const tk of (tRes.data || []) as Array<{ id: string; name: string }>) {
        if (seenTargetKeys.has(tk.id)) continue;
        seenTargetKeys.add(tk.id);
        nextItems.push({
          id: `ea-taluk-${tk.id}`,
          kind: 'area_live',
          title: `${tk.name} Taluk is now LIVE!`,
          subtitle: 'Early access opened — tap to report.',
          createdAt: new Date().toISOString(),
          linkTo: '/report',
        });
      }
    }

    nextItems.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setItems(nextItems);
    setSeenIds(getSeenIds());
  };

  useEffect(() => {
    loadNotifications();
    const onSync = () => setSeenIds(getSeenIds());
    window.addEventListener('gkg-notifs-updated', onSync);
    return () => window.removeEventListener('gkg-notifs-updated', onSync);
  }, [user, location.pathname]);

  // Close popover on outside click
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const unreadItems = items.filter(
    (it) => it.kind !== 'removal_pending' && !seenIds.includes(it.id)
  );

  const markAllRead = () => {
    const next = Array.from(new Set([...seenIds, ...items.map((i) => i.id)]));
    setSeenIds(next);
    localStorage.setItem(SEEN_NOTIFS_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('gkg-notifs-updated'));
  };

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          if (!open) loadNotifications();
        }}
        className="relative p-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-[#0F172A] transition"
        aria-label="Notifications"
      >
        <Bell className="w-4 h-4 text-[#0F766E]" />
        {unreadItems.length > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
            {unreadItems.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50">
          <div className="px-3.5 py-2.5 border-b border-slate-200 bg-[#F8FAFC] flex items-center justify-between">
            <span className="text-xs font-bold text-[#0F172A]">Notifications</span>
            {unreadItems.length > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F766E] hover:underline"
              >
                <Check className="w-3 h-3" />
                <span>Mark all read</span>
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="p-5 text-center text-xs text-slate-500">
              No notifications yet. Removal updates and early-access area launches will appear here.
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
              {items.map((item) => {
                const isUnread = item.kind !== 'removal_pending' && !seenIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      const next = Array.from(new Set([...seenIds, item.id]));
                      setSeenIds(next);
                      localStorage.setItem(SEEN_NOTIFS_KEY, JSON.stringify(next));
                      window.dispatchEvent(new Event('gkg-notifs-updated'));
                      setOpen(false);
                      navigate(item.linkTo);
                    }}
                    className={`w-full text-left px-3.5 py-3 hover:bg-slate-50 transition flex items-start gap-2.5 ${
                      isUnread ? 'bg-teal-50/40' : ''
                    }`}
                  >
                    {item.kind === 'removal_approved' || item.kind === 'report_cleaned' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    ) : item.kind === 'removal_rejected' ? (
                      <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    ) : item.kind === 'area_live' ? (
                      <MapPin className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#0F172A] truncate">{item.title}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
