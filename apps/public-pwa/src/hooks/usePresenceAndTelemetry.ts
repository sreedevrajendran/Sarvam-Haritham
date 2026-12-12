import { useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { supabase, isSupabaseConfigured, getOrCreateSessionId } from '../lib/supabase';

export type TelemetryEventName = 'page_view' | 'report_submitted' | 'segregate_scan';

export async function logTelemetryEvent(
  eventName: TelemetryEventName,
  path?: string,
  localBodyId?: string | null,
  metadata: Record<string, unknown> = {}
): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    const sessionId = getOrCreateSessionId();
    await supabase.from('app_telemetry').insert({
      event_name: eventName,
      session_id: sessionId,
      path: path ?? window.location.pathname,
      local_body_id: localBodyId ?? null,
      metadata,
    });
  } catch {
    // Non-blocking telemetry
  }
}

export function usePresenceAndTelemetry() {
  const location = useLocation();

  // Silently join Supabase Realtime Presence channel `public-live-users` on mount
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const sessionId = getOrCreateSessionId();
    const channel = supabase.channel('public-live-users', {
      config: {
        presence: { key: sessionId },
      },
    });

    channel.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        await channel.track({
          session_id: sessionId,
          online_at: new Date().toISOString(),
          path: window.location.pathname,
        });
      }
    });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Log lightweight anonymous page_view on route change
  useEffect(() => {
    logTelemetryEvent('page_view', location.pathname);
  }, [location.pathname]);

  const trackEvent = useCallback(
    (eventName: TelemetryEventName, localBodyId?: string | null, metadata?: Record<string, unknown>) => {
      return logTelemetryEvent(eventName, location.pathname, localBodyId, metadata);
    },
    [location.pathname]
  );

  return { trackEvent };
}
