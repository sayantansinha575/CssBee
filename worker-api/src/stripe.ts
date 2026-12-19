import type { Env } from './env';

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function verifyStripeSignature(
  rawBody: string,
  signatureHeader: string | undefined,
  secret: string
): Promise<boolean> {
  if (!signatureHeader) return false;
  const pairs = signatureHeader.split(',').map((p) => p.trim().split('='));
  const timestamp = pairs.find(([k]) => k === 't')?.[1];
  const v1Sigs = pairs.filter(([k]) => k === 'v1').map(([, v]) => v);
  if (!timestamp || v1Sigs.length === 0) return false;

  const ageSec = Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp));
  if (!Number.isFinite(ageSec) || ageSec > 300) return false;

  const signedPayload = `${timestamp}.${rawBody}`;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signedPayload));
  const expectedHex = [...new Uint8Array(sigBuf)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return v1Sigs.some((sig) => constantTimeEqual(sig, expectedHex));
}

export async function stripeFormRequest<T>(
  secretKey: string,
  path: string,
  params: Record<string, string>
): Promise<T> {
  const body = new URLSearchParams(params);
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });
  const json = (await res.json()) as T & { error?: { message?: string } };
  if (!res.ok) {
    throw new Error(json.error?.message || `Stripe request failed (${res.status})`);
  }
  return json;
}

export async function stripeGet<T>(secretKey: string, path: string): Promise<T> {
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    headers: {
      Authorization: `Bearer ${secretKey}`,
    },
  });
  const json = (await res.json()) as T & { error?: { message?: string } };
  if (!res.ok) {
    throw new Error(json.error?.message || `Stripe GET failed (${res.status})`);
  }
  return json;
}

export async function createCheckoutSession(
  env: Env,
  opts: {
    userId: string;
    email?: string | null;
    customerId?: string | null;
    priceId: string;
    credits: number;
    successUrl: string;
    cancelUrl: string;
  }
): Promise<{ id: string; url: string }> {
  const params: Record<string, string> = {
    mode: 'subscription',
    'line_items[0][price]': opts.priceId,
    'line_items[0][quantity]': '1',
    success_url: opts.successUrl,
    cancel_url: opts.cancelUrl,
    client_reference_id: opts.userId,
    'metadata[user_id]': opts.userId,
    'metadata[credits]': String(opts.credits),
    'subscription_data[metadata][user_id]': opts.userId,
    'subscription_data[metadata][credits]': String(opts.credits),
  };

  if (opts.customerId) {
    params.customer = opts.customerId;
  } else if (opts.email) {
    params.customer_email = opts.email;
  }

  return stripeFormRequest<{ id: string; url: string }>(env.STRIPE_SECRET_KEY, '/checkout/sessions', params);
}

export async function createPortalSession(
  env: Env,
  opts: { customerId: string; returnUrl: string }
): Promise<{ url: string }> {
  return stripeFormRequest<{ url: string }>(env.STRIPE_SECRET_KEY, '/billing_portal/sessions', {
    customer: opts.customerId,
    return_url: opts.returnUrl,
  });
}
