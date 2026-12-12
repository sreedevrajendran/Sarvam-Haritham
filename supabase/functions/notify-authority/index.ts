import { createClient } from 'npm:@supabase/supabase-js@^2.49.0';
import { handleCors, jsonResponse } from '../_shared/cors.ts';

function fromBase64Url(b64url: string): Uint8Array {
  const pad = '='.repeat((4 - (b64url.length % 4)) % 4);
  const b64 = (b64url + pad).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b64);
  const arr = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
  return arr;
}

async function verifyTimeToken(token: string, secret: string): Promise<{ valid: boolean; reason?: string }> {
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false, reason: 'Malformed token' };
  const [payloadB64, sigB64] = parts;

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const sigBytes = fromBase64Url(sigB64);
  const validSig = await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(payloadB64));
  if (!validSig) return { valid: false, reason: 'Invalid token signature' };

  const payloadJson = new TextDecoder().decode(fromBase64Url(payloadB64));
  const payload = JSON.parse(payloadJson);
  const nowSec = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== 'number' || nowSec > payload.exp) {
    return { valid: false, reason: 'Time token expired (90s limit exceeded)' };
  }
  return { valid: true };
}

function buildEmailHtml(params: {
  trackingCode: string;
  localBodyName: string;
  talukName: string;
  districtName: string;
  severity: string;
  category: string;
  istTimestamp: string;
  lat: number;
  lng: number;
  addressText: string | null;
  photoUrl: string;
  description: string | null;
}): string {
  const mapsUrl = `https://maps.google.com/?q=${params.lat},${params.lng}`;
  return `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; color: #0f172a;">
      <div style="background-color: #0f766e; color: #ffffff; padding: 16px 20px;">
        <h2 style="margin: 0; font-size: 18px;">Kerala Civic Waste Alert — ${params.localBodyName}</h2>
        <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.9;">Tracking ID: ${params.trackingCode}</p>
      </div>
      <div style="padding: 20px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 16px;">
          <tr><td style="padding: 6px 0; color: #475569;"><strong>Local Body:</strong></td><td>${params.localBodyName} (${params.talukName}, ${params.districtName})</td></tr>
          <tr><td style="padding: 6px 0; color: #475569;"><strong>Verified IST Time:</strong></td><td>${params.istTimestamp}</td></tr>
          <tr><td style="padding: 6px 0; color: #475569;"><strong>Severity:</strong></td><td style="text-transform: uppercase; font-weight: 700; color: #b91c1c;">${params.severity}</td></tr>
          <tr><td style="padding: 6px 0; color: #475569;"><strong>Category:</strong></td><td>${params.category}</td></tr>
          <tr><td style="padding: 6px 0; color: #475569;"><strong>Coordinates:</strong></td><td>${params.lat.toFixed(6)}, ${params.lng.toFixed(6)}</td></tr>
          ${params.addressText ? `<tr><td style="padding: 6px 0; color: #475569;"><strong>Location:</strong></td><td>${params.addressText}</td></tr>` : ''}
        </table>
        ${params.description ? `<p style="background: #f8fafc; padding: 12px; border-left: 3px solid #0f766e; font-size: 13px;">${params.description}</p>` : ''}
        <div style="margin: 16px 0;">
          <a href="${mapsUrl}" style="display: inline-block; background: #0f766e; color: #ffffff; text-decoration: none; padding: 10px 16px; border-radius: 6px; font-weight: 600; font-size: 14px;">Open Exact Location in Google Maps</a>
        </div>
        <div style="margin-top: 16px;">
          <p style="font-size: 12px; color: #64748b; margin-bottom: 6px;">Live Camera Watermarked Evidence:</p>
          <img src="${params.photoUrl}" alt="Waste Hotspot Evidence" style="width: 100%; max-height: 360px; object-fit: cover; border-radius: 6px; border: 1px solid #cbd5e1;" />
        </div>
      </div>
      <div style="background: #f8fafc; padding: 12px 20px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
        Automated civic escalation from Kerala Solid Waste Hotspot Tracker (Chengannur Taluk Beta).
      </div>
    </div>
  `;
}

Deno.serve(async (req: Request) => {
  const cors = handleCors(req);
  if (cors) return cors;

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const resendFrom = Deno.env.get('RESEND_FROM_EMAIL') || 'Kerala Civic Alerts <alerts@resend.dev>';
  const telegramBotToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
  const timeSecret = Deno.env.get('TIME_TOKEN_SECRET') ?? serviceKey;

  const supabase = createClient(supabaseUrl, serviceKey);

  try {
    const body = await req.json();
    const reportId: string | undefined = body?.report_id;
    const retryNotificationId: string | undefined = body?.retry_notification_id;
    const timeToken: string | undefined = body?.time_token;

    if (!reportId) {
      return jsonResponse({ error: 'report_id is required' }, 400);
    }

    if (timeToken) {
      const check = await verifyTimeToken(timeToken, timeSecret);
      if (!check.valid) {
        return jsonResponse({ error: check.reason || 'Invalid or expired time token' }, 401);
      }
    }

    const { data: report, error: reportErr } = await supabase
      .from('waste_reports')
      .select(`
        *,
        local_body:local_bodies(id, name, name_ml),
        taluk:taluks(id, name),
        district:districts(id, name)
      `)
      .eq('id', reportId)
      .single();

    if (reportErr || !report) {
      return jsonResponse({ error: 'Report not found' }, 404);
    }

    // PostGIS 50m / 24h deduplication check (skip when manually retrying from Admin)
    if (!retryNotificationId) {
      const { data: nearbyId } = await supabase.rpc('find_nearby_active_hotspot', {
        p_lat: report.lat,
        p_lng: report.lng,
        p_exclude_id: report.id,
      });

      if (nearbyId) {
        await supabase
          .from('waste_reports')
          .update({ parent_hotspot_id: nearbyId })
          .eq('id', report.id);

        await supabase.from('authority_notifications').insert({
          report_id: report.id,
          authority_id: null,
          channel: 'email',
          status: 'deduplicated',
          error_message: `Linked to existing active hotspot ${nearbyId} within 50m / 24h`,
        });

        return jsonResponse({
          status: 'deduplicated',
          parent_hotspot_id: nearbyId,
        });
      }
    }

    const { data: authorities } = await supabase
      .from('local_body_authorities')
      .select('*')
      .eq('local_body_id', report.local_body_id)
      .eq('is_active', true);

    if (!authorities || authorities.length === 0) {
      const msg = 'No active authority configured for this local body';
      if (retryNotificationId) {
        await supabase
          .from('authority_notifications')
          .update({ status: 'failed', error_message: msg, last_attempt_at: new Date().toISOString() })
          .eq('id', retryNotificationId);
      } else {
        await supabase.from('authority_notifications').insert({
          report_id: report.id,
          channel: 'email',
          status: 'failed',
          error_message: msg,
        });
      }
      return jsonResponse({ status: 'failed', error: msg });
    }

    const results: Array<{ channel: string; status: string; authority_id: string }> = [];
    const html = buildEmailHtml({
      trackingCode: report.tracking_code,
      localBodyName: report.local_body?.name || 'Local Body',
      talukName: report.taluk?.name || '',
      districtName: report.district?.name || '',
      severity: report.severity,
      category: report.category,
      istTimestamp: report.verified_ist_timestamp,
      lat: report.lat,
      lng: report.lng,
      addressText: report.address_text,
      photoUrl: report.photo_url,
      description: report.description,
    });

    for (const auth of authorities) {
      // 1. Resend Email Alert
      let emailStatus: 'sent' | 'failed' = 'failed';
      let providerId: string | null = null;
      let errMsg: string | null = null;

      if (!resendApiKey) {
        errMsg = 'RESEND_API_KEY not configured';
      } else {
        try {
          const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: resendFrom,
              to: [auth.email],
              subject: `[${report.severity.toUpperCase()}] Waste Dump Report ${report.tracking_code} — ${report.local_body?.name}`,
              html,
            }),
          });
          const data = await res.json();
          if (res.ok) {
            emailStatus = 'sent';
            providerId = data.id || null;
          } else {
            errMsg = data.message || JSON.stringify(data);
          }
        } catch (e) {
          errMsg = e instanceof Error ? e.message : 'Resend request error';
        }
      }

      if (retryNotificationId) {
        const { data: existing } = await supabase
          .from('authority_notifications')
          .select('attempt_count')
          .eq('id', retryNotificationId)
          .single();

        await supabase
          .from('authority_notifications')
          .update({
            status: emailStatus,
            provider_message_id: providerId,
            error_message: errMsg,
            attempt_count: (existing?.attempt_count || 1) + 1,
            last_attempt_at: new Date().toISOString(),
          })
          .eq('id', retryNotificationId);
      } else {
        await supabase.from('authority_notifications').insert({
          report_id: report.id,
          authority_id: auth.id,
          channel: 'email',
          status: emailStatus,
          provider_message_id: providerId,
          error_message: errMsg,
        });
      }
      results.push({ channel: 'email', status: emailStatus, authority_id: auth.id });

      // 2. Optional Telegram Bot API Alert
      if (auth.telegram_chat_id && telegramBotToken && !retryNotificationId) {
        let tgStatus: 'sent' | 'failed' = 'failed';
        let tgErr: string | null = null;
        let tgMsgId: string | null = null;
        try {
          const text = `🚨 *Waste Alert (${report.tracking_code})*\n*Local Body:* ${report.local_body?.name}\n*Severity:* ${report.severity.toUpperCase()}\n*Time:* ${report.verified_ist_timestamp}\n*Map:* https://maps.google.com/?q=${report.lat},${report.lng}`;
          const tgRes = await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendPhoto`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: auth.telegram_chat_id,
              photo: report.photo_url,
              caption: text,
              parse_mode: 'Markdown',
            }),
          });
          const tgData = await tgRes.json();
          if (tgRes.ok && tgData.ok) {
            tgStatus = 'sent';
            tgMsgId = String(tgData.result?.message_id ?? '');
          } else {
            tgErr = tgData.description || 'Telegram API error';
          }
        } catch (e) {
          tgErr = e instanceof Error ? e.message : 'Telegram request error';
        }
        await supabase.from('authority_notifications').insert({
          report_id: report.id,
          authority_id: auth.id,
          channel: 'telegram',
          status: tgStatus,
          provider_message_id: tgMsgId,
          error_message: tgErr,
        });
        results.push({ channel: 'telegram', status: tgStatus, authority_id: auth.id });
      }
    }

    return jsonResponse({ status: 'processed', results });
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Failed to notify authority' },
      500
    );
  }
});
