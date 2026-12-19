import type { Env } from './env';

export interface VerifiedUser {
  id: string;
  email?: string;
}

interface JwtHeader {
  alg?: string;
  kid?: string;
}

interface JwtPayload {
  sub?: string;
  email?: string;
  exp?: number;
  aud?: string | string[];
  role?: string;
}

interface JwkCache {
  keys: JsonWebKey[];
  fetchedAt: number;
}

let jwksCache: JwkCache | null = null;
const JWKS_TTL_MS = 10 * 60 * 1000;

function base64UrlToUint8Array(input: string): Uint8Array<ArrayBuffer> {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  const raw = atob(padded);
  const buf = new ArrayBuffer(raw.length);
  const out = new Uint8Array(buf);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

function uint8ArrayToBase64Url(bytes: Uint8Array): string {
  let str = '';
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function getJwks(supabaseUrl: string): Promise<(JsonWebKey & { kid?: string; alg?: string })[]> {
  const now = Date.now();
  if (jwksCache && now - jwksCache.fetchedAt < JWKS_TTL_MS) {
    return jwksCache.keys as (JsonWebKey & { kid?: string; alg?: string })[];
  }
  const res = await fetch(`${supabaseUrl.replace(/\/$/, '')}/auth/v1/.well-known/jwks.json`);
  if (!res.ok) {
    throw new Error(`Failed to fetch JWKS (${res.status})`);
  }
  const body = (await res.json()) as { keys?: JsonWebKey[] };
  const keys = body.keys ?? [];
  jwksCache = { keys, fetchedAt: now };
  return keys as (JsonWebKey & { kid?: string; alg?: string })[];
}

export async function verifySupabaseJwt(token: string, env: Env): Promise<VerifiedUser | null> {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, sigB64] = parts;

    const header = JSON.parse(new TextDecoder().decode(base64UrlToUint8Array(headerB64))) as JwtHeader;
    const payload = JSON.parse(new TextDecoder().decode(base64UrlToUint8Array(payloadB64))) as JwtPayload;

    if (!payload.sub) return null;
    if (payload.exp && Date.now() / 1000 >= payload.exp) return null;

    const signingInput = new TextEncoder().encode(`${headerB64}.${payloadB64}`);
    const signature = base64UrlToUint8Array(sigB64);

    let verified = false;

    if (header.alg === 'HS256') {
      if (!env.SUPABASE_JWT_SECRET) return null;
      const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(env.SUPABASE_JWT_SECRET),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['verify']
      );
      verified = await crypto.subtle.verify('HMAC', key, signature, signingInput);
    } else if (header.alg === 'ES256' || header.alg === 'RS256') {
      const keys = await getJwks(env.SUPABASE_URL);
      const jwk = keys.find((k) => !header.kid || k.kid === header.kid);
      if (!jwk) return null;

      const algParams: Parameters<typeof crypto.subtle.importKey>[2] =
        header.alg === 'ES256'
          ? { name: 'ECDSA', namedCurve: 'P-256' }
          : { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };

      const key = await crypto.subtle.importKey('jwk', jwk, algParams, false, ['verify']);
      const verifyParams: Parameters<typeof crypto.subtle.verify>[0] =
        header.alg === 'ES256'
          ? { name: 'ECDSA', hash: 'SHA-256' }
          : 'RSASSA-PKCS1-v1_5';

      verified = await crypto.subtle.verify(verifyParams, key, signature, signingInput);
    }

    if (!verified) return null;
    return { id: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}

export async function signReceipt(
  data: { receiptId: string; userId: string; cost: number; exp: number },
  secret: string
): Promise<string> {
  const payload = uint8ArrayToBase64Url(new TextEncoder().encode(JSON.stringify(data)));
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return `${payload}.${uint8ArrayToBase64Url(new Uint8Array(sig))}`;
}

export async function verifyReceipt(
  token: string,
  secret: string
): Promise<{ receiptId: string; userId: string; cost: number; exp: number } | null> {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payloadB64, sigB64] = parts;
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );
    const ok = await crypto.subtle.verify(
      'HMAC',
      key,
      base64UrlToUint8Array(sigB64),
      new TextEncoder().encode(payloadB64)
    );
    if (!ok) return null;
    const parsed = JSON.parse(new TextDecoder().decode(base64UrlToUint8Array(payloadB64)));
    if (!parsed?.receiptId || !parsed?.userId || typeof parsed.cost !== 'number') return null;
    return parsed;
  } catch {
    return null;
  }
}
