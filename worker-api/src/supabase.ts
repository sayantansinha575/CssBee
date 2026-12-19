import type { Env } from './env';

async function callRpc<T>(env: Env, fnName: string, params: Record<string, unknown>): Promise<T> {
  const baseUrl = env.SUPABASE_URL.replace(/\/$/, '');
  const res = await fetch(`${baseUrl}/rest/v1/rpc/${fnName}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase RPC ${fnName} failed (${res.status}): ${text}`);
  }

  return (await res.json()) as T;
}

export interface ProfileCredits {
  user_id: string;
  email: string | null;
  plan: 'free' | 'pro';
  credits_balance: number;
  monthly_allowance: number;
  period_start: string;
  period_end: string;
  subscription_status: string | null;
  stripe_price_id: string | null;
  stripe_customer_id: string | null;
}

export interface ConsumeResult {
  ok: boolean;
  error?: string;
  remaining_credits: number;
  plan: 'free' | 'pro';
  period_end?: string;
  duplicate?: boolean;
}

export interface RefundResult {
  ok: boolean;
  error?: string;
  remaining_credits?: number;
  already_refunded?: boolean;
}

export async function getOrRefreshCredits(env: Env, userId: string): Promise<ProfileCredits> {
  return callRpc<ProfileCredits>(env, 'get_or_refresh_credits', { p_user_id: userId });
}

export async function consumeCredits(
  env: Env,
  userId: string,
  cost: number,
  mode: string,
  receiptId: string
): Promise<ConsumeResult> {
  return callRpc<ConsumeResult>(env, 'consume_credits', {
    p_user_id: userId,
    p_cost: cost,
    p_mode: mode,
    p_receipt_id: receiptId,
  });
}

export async function refundCredits(
  env: Env,
  userId: string,
  cost: number,
  receiptId: string
): Promise<RefundResult> {
  return callRpc<RefundResult>(env, 'refund_credits', {
    p_user_id: userId,
    p_cost: cost,
    p_receipt_id: receiptId,
  });
}

export async function applySubscriptionCredits(
  env: Env,
  params: {
    userId: string;
    customerId: string | null;
    subscriptionId: string | null;
    priceId: string | null;
    status: string;
    credits: number;
    periodStart: string | null;
    periodEnd: string | null;
    eventId: string;
  }
) {
  return callRpc(env, 'apply_subscription_credits', {
    p_user_id: params.userId,
    p_customer_id: params.customerId,
    p_subscription_id: params.subscriptionId,
    p_price_id: params.priceId,
    p_status: params.status,
    p_credits: params.credits,
    p_period_start: params.periodStart,
    p_period_end: params.periodEnd,
    p_event_id: params.eventId,
  });
}

export async function findUserIdByStripeCustomer(env: Env, customerId: string): Promise<string | null> {
  const baseUrl = env.SUPABASE_URL.replace(/\/$/, '');
  const res = await fetch(
    `${baseUrl}/rest/v1/profiles?stripe_customer_id=eq.${encodeURIComponent(customerId)}&select=id&limit=1`,
    {
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      },
    }
  );
  if (!res.ok) return null;
  const rows = (await res.json()) as { id: string }[];
  return rows[0]?.id ?? null;
}

export async function saveStripeCustomerId(env: Env, userId: string, customerId: string): Promise<void> {
  const baseUrl = env.SUPABASE_URL.replace(/\/$/, '');
  await fetch(`${baseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    },
    body: JSON.stringify({ stripe_customer_id: customerId }),
  });
}
