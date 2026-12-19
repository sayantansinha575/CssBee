export interface CssBeeUserAccount {
  id: string;
  email: string | null;
  plan: 'free' | 'pro';
  creditsBalance: number;
  monthlyAllowance: number;
  periodStart: string;
  periodEnd: string;
  subscriptionStatus: string | null;
  hasStripeCustomer: boolean;
}

const getApiBaseUrl = (): string => {
  const url = import.meta.env.VITE_CSSBEE_API_URL as string | undefined;
  if (!url) {
    throw new Error('VITE_CSSBEE_API_URL is not configured.');
  }
  return url.replace(/\/$/, '');
};

export async function fetchMe(accessToken: string): Promise<CssBeeUserAccount> {
  const res = await fetch(`${getApiBaseUrl()}/api/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const json = (await res.json()) as { ok: boolean; user?: CssBeeUserAccount; error?: string };
  if (!res.ok || !json.ok || !json.user) {
    throw new Error(json.error || 'Failed to load account status');
  }
  return json.user;
}

export async function createStripeCheckout(
  accessToken: string,
  opts: { tierId: string; successUrl?: string; cancelUrl?: string }
): Promise<string> {
  const res = await fetch(`${getApiBaseUrl()}/api/stripe/checkout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(opts),
  });
  const json = (await res.json()) as { ok: boolean; url?: string; error?: string };
  if (!res.ok || !json.ok || !json.url) {
    throw new Error(json.error || 'Failed to create Stripe checkout session');
  }
  return json.url;
}

export async function createStripePortal(accessToken: string, returnUrl?: string): Promise<string> {
  const res = await fetch(`${getApiBaseUrl()}/api/stripe/portal`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ returnUrl }),
  });
  const json = (await res.json()) as { ok: boolean; url?: string; error?: string };
  if (!res.ok || !json.ok || !json.url) {
    throw new Error(json.error || 'Failed to create Stripe billing portal session');
  }
  return json.url;
}
