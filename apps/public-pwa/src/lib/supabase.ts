import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const isSupabaseConfigured =
  Boolean(import.meta.env.VITE_SUPABASE_URL) && Boolean(import.meta.env.VITE_SUPABASE_ANON_KEY);

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    storageKey: 'sarvam-haritham-auth',
  },
  realtime: {
    params: {
      eventsPerSecond: 2,
    },
  },
});

const SESSION_KEY = 'kl_civic_session_id';
const MY_REPORTS_KEY = 'kl_civic_my_reports';
const REMOVAL_REQ_KEY = 'gkg_removal_requested';
const REMOVAL_REQ_IDS_KEY = 'gkg_removal_request_ids';
const EARLY_ACCESS_KEY = 'gkg_early_access_targets';

export function getSavedEarlyAccessTargets(): string[] {
  try {
    const raw = localStorage.getItem(EARLY_ACCESS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveEarlyAccessTargetLocally(targetId: string): void {
  const existing = getSavedEarlyAccessTargets();
  if (!existing.includes(targetId)) {
    localStorage.setItem(EARLY_ACCESS_KEY, JSON.stringify([targetId, ...existing]));
  }
}

export function getRemovalRequestedIds(): string[] {
  try {
    const raw = localStorage.getItem(REMOVAL_REQ_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function markRemovalRequestedLocally(reportId: string): void {
  const existing = getRemovalRequestedIds();
  if (!existing.includes(reportId)) {
    localStorage.setItem(REMOVAL_REQ_KEY, JSON.stringify([reportId, ...existing]));
  }
}

export function getSavedRemovalRequestIds(): string[] {
  try {
    const raw = localStorage.getItem(REMOVAL_REQ_IDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRemovalRequestIdLocally(requestId: string): void {
  const existing = getSavedRemovalRequestIds();
  if (!existing.includes(requestId)) {
    localStorage.setItem(REMOVAL_REQ_IDS_KEY, JSON.stringify([requestId, ...existing].slice(0, 50)));
  }
}

export function getOrCreateSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function getSavedReportIds(): string[] {
  try {
    const raw = localStorage.getItem(MY_REPORTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveReportIdLocally(reportId: string): void {
  const existing = getSavedReportIds();
  if (!existing.includes(reportId)) {
    localStorage.setItem(MY_REPORTS_KEY, JSON.stringify([reportId, ...existing].slice(0, 50)));
  }
}

export function clearUserLocalData(): void {
  localStorage.removeItem(MY_REPORTS_KEY);
  localStorage.removeItem(REMOVAL_REQ_KEY);
  localStorage.removeItem(REMOVAL_REQ_IDS_KEY);
  localStorage.removeItem(EARLY_ACCESS_KEY);
  localStorage.removeItem('gkg_seen_notif_ids');
}
