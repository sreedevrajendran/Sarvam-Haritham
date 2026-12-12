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
