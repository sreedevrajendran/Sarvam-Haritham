import { handleCors, jsonResponse } from '../_shared/cors.ts';

function toBase64Url(bytes: Uint8Array): string {
  let str = '';
  for (const b of bytes) str += String.fromCharCode(b);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function signPayload(payloadB64: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
  return toBase64Url(new Uint8Array(sig));
}

function formatIstString(date: Date): string {
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  return `${formatter.format(date)} IST`;
}

Deno.serve(async (req: Request) => {
  const cors = handleCors(req);
  if (cors) return cors;

  try {
    const secret =
      Deno.env.get('TIME_TOKEN_SECRET') ??
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ??
      'dev-fallback-secret-change-in-prod';

    const now = new Date();
    const iat = Math.floor(now.getTime() / 1000);
    const exp = iat + 90; // Strictly 90-second validity window
    const jti = crypto.randomUUID();
    const ist_string = formatIstString(now);

    const payload = { jti, iat, exp, ist_string };
    const payloadB64 = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
    const signature = await signPayload(payloadB64, secret);
    const token = `${payloadB64}.${signature}`;

    return jsonResponse(
      {
        token,
        jti,
        iat,
        exp,
        expires_in: 90,
        ist_string,
      },
      200,
      req
    );
  } catch {
    return jsonResponse({ error: 'Failed to issue time token' }, 500, req);
  }
});
