import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { Env } from './env';
import { FREE_PLAN, PRO_TIERS, resolveTierById, resolveTierByPriceId } from './plans';
import { signReceipt, verifyReceipt, verifySupabaseJwt, type VerifiedUser } from './auth';
import {
  applySubscriptionCredits,
  consumeCredits,
  findUserIdByStripeCustomer,
  getOrRefreshCredits,
  refundCredits,
  saveStripeCustomerId,
} from './supabase';
import {
  createCheckoutSession,
  createPortalSession,
  stripeGet,
  verifyStripeSignature,
} from './stripe';

type Variables = {
  user: VerifiedUser;
};

const app = new Hono<{ Bindings: Env; Variables: Variables }>();

app.use(
  '/api/*',
  cors({
    origin: (origin, c) => {
      if (!origin) return '*';
      if (origin.startsWith('chrome-extension://')) return origin;
      const allowed = (c.env.ALLOWED_ORIGINS || c.env.APP_URL || '')
        .split(',')
        .map((s: string) => s.trim())
        .filter(Boolean);
      if (allowed.length === 0 || allowed.includes(origin)) return origin;
      if (origin.startsWith('http://localhost:')) return origin;
      return '';
    },
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Authorization', 'Content-Type'],
    maxAge: 86400,
  })
);

app.get('/health', (c) => c.json({ ok: true, service: 'cssbee-api' }));

app.get('/api/plans', (c) => {
  const elementCost = Number(c.env.ELEMENT_CREDIT_COST || 1);
  const pageCost = Number(c.env.PAGE_CREDIT_COST || 2);
  return c.json({
    free: FREE_PLAN,
    costs: { element: elementCost, page: pageCost },
    proTiers: PRO_TIERS.map((t) => ({
      id: t.id,
      credits: t.credits,
      priceUsd: t.priceUsd,
      configured: Boolean(c.env[t.envKey]),
    })),
  });
});

// Auth middleware for protected routes (skips Stripe webhook)
async function requireAuth(c: any, next: () => Promise<void>) {
  const authHeader = c.req.header('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return c.json({ ok: false, error: 'missing_authorization' }, 401);
  }
  const token = authHeader.slice(7).trim();
  const user = await verifySupabaseJwt(token, c.env);
  if (!user) {
    return c.json({ ok: false, error: 'invalid_or_expired_token' }, 401);
  }
  c.set('user', user);
  await next();
}

app.get('/api/me', requireAuth, async (c) => {
  const user = c.get('user');
  const profile = await getOrRefreshCredits(c.env, user.id);
  return c.json({
    ok: true,
    user: {
      id: profile.user_id,
      email: profile.email || user.email || null,
      plan: profile.plan,
      creditsBalance: profile.credits_balance,
      monthlyAllowance: profile.monthly_allowance,
      periodStart: profile.period_start,
      periodEnd: profile.period_end,
      subscriptionStatus: profile.subscription_status,
      hasStripeCustomer: Boolean(profile.stripe_customer_id),
    },
  });
});

app.post('/api/credits/consume', requireAuth, async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ mode?: 'element' | 'page' }>().catch(
    (): { mode?: 'element' | 'page' } => ({})
  );
  const mode = body.mode === 'page' ? 'page' : 'element';
  const cost =
    mode === 'page'
      ? Number(c.env.PAGE_CREDIT_COST || 2)
      : Number(c.env.ELEMENT_CREDIT_COST || 1);

  const receiptId = crypto.randomUUID();
  const result = await consumeCredits(c.env, user.id, cost, mode, receiptId);

  if (!result.ok) {
    return c.json(
      {
        ok: false,
        error: result.error || 'insufficient_credits',
        remainingCredits: result.remaining_credits,
        plan: result.plan,
        periodEnd: result.period_end,
        cost,
      },
      402
    );
  }

  const exp = Math.floor(Date.now() / 1000) + 120;
  const receipt = await signReceipt(
    { receiptId, userId: user.id, cost, exp },
    c.env.RECEIPT_HMAC_SECRET
  );

  return c.json({
    ok: true,
    mode,
    cost,
    remainingCredits: result.remaining_credits,
    plan: result.plan,
    periodEnd: result.period_end,
    receipt,
  });
});

app.post('/api/credits/refund', requireAuth, async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ receipt?: string }>().catch((): { receipt?: string } => ({}));
  if (!body.receipt) {
    return c.json({ ok: false, error: 'missing_receipt' }, 400);
  }

  const parsed = await verifyReceipt(body.receipt, c.env.RECEIPT_HMAC_SECRET);
  if (!parsed || parsed.userId !== user.id) {
    return c.json({ ok: false, error: 'invalid_receipt' }, 400);
  }

  const result = await refundCredits(c.env, user.id, parsed.cost, parsed.receiptId);
  return c.json({
    ok: result.ok,
    remainingCredits: result.remaining_credits,
    alreadyRefunded: result.already_refunded ?? false,
  });
});

app.post('/api/stripe/checkout', requireAuth, async (c) => {
  const user = c.get('user');
  const body = await c.req
    .json<{ tierId?: string; successUrl?: string; cancelUrl?: string }>()
    .catch((): { tierId?: string; successUrl?: string; cancelUrl?: string } => ({}));

  const resolved = resolveTierById(c.env, body.tierId || 'pro_2000');
  if (!resolved) {
    return c.json({ ok: false, error: 'invalid_or_unconfigured_tier' }, 400);
  }

  const profile = await getOrRefreshCredits(c.env, user.id);
  const appUrl = c.env.APP_URL.replace(/\/$/, '');

  const session = await createCheckoutSession(c.env, {
    userId: user.id,
    email: profile.email || user.email,
    customerId: profile.stripe_customer_id,
    priceId: resolved.stripePriceId,
    credits: resolved.tier.credits,
    successUrl: body.successUrl || `${appUrl}/dashboard?checkout=success`,
    cancelUrl: body.cancelUrl || `${appUrl}/pricing?checkout=cancel`,
  });

  return c.json({ ok: true, sessionId: session.id, url: session.url });
});

app.post('/api/stripe/portal', requireAuth, async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ returnUrl?: string }>().catch((): { returnUrl?: string } => ({}));
  const profile = await getOrRefreshCredits(c.env, user.id);
  if (!profile.stripe_customer_id) {
    return c.json({ ok: false, error: 'no_stripe_customer' }, 400);
  }

  const appUrl = c.env.APP_URL.replace(/\/$/, '');
  const portal = await createPortalSession(c.env, {
    customerId: profile.stripe_customer_id,
    returnUrl: body.returnUrl || `${appUrl}/dashboard`,
  });

  return c.json({ ok: true, url: portal.url });
});

app.post('/api/stripe/webhook', async (c) => {
  const rawBody = await c.req.text();
  const sig = c.req.header('stripe-signature');

  const valid = await verifyStripeSignature(rawBody, sig, c.env.STRIPE_WEBHOOK_SECRET);
  if (!valid) {
    return c.json({ ok: false, error: 'invalid_signature' }, 400);
  }

  const event = JSON.parse(rawBody) as {
    id: string;
    type: string;
    data: { object: any };
  };

  const obj = event.data.object;

  if (event.type === 'checkout.session.completed') {
    const userId = obj.metadata?.user_id || obj.client_reference_id;
    const customerId = typeof obj.customer === 'string' ? obj.customer : null;
    if (userId && customerId) {
      await saveStripeCustomerId(c.env, userId, customerId);
    }
    return c.json({ received: true });
  }

  if (event.type === 'invoice.paid') {
    const subscriptionId = typeof obj.subscription === 'string' ? obj.subscription : null;
    const customerId = typeof obj.customer === 'string' ? obj.customer : null;
    if (!subscriptionId) return c.json({ received: true });

    const sub = await stripeGet<{
      id: string;
      status: string;
      customer: string;
      current_period_start: number;
      current_period_end: number;
      metadata?: { user_id?: string; credits?: string };
      items?: { data?: { price?: { id?: string } }[] };
    }>(c.env.STRIPE_SECRET_KEY, `/subscriptions/${subscriptionId}`);

    const priceId = sub.items?.data?.[0]?.price?.id;
    const tier = resolveTierByPriceId(c.env, priceId);
    const credits = tier?.credits ?? Number(sub.metadata?.credits || 2000);
    const userId =
      sub.metadata?.user_id ||
      obj.subscription_details?.metadata?.user_id ||
      (customerId ? await findUserIdByStripeCustomer(c.env, customerId) : null);

    if (userId) {
      await applySubscriptionCredits(c.env, {
        userId,
        customerId: customerId || sub.customer,
        subscriptionId: sub.id,
        priceId: priceId || null,
        status: sub.status,
        credits,
        periodStart: new Date(sub.current_period_start * 1000).toISOString(),
        periodEnd: new Date(sub.current_period_end * 1000).toISOString(),
        eventId: event.id,
      });
    }
    return c.json({ received: true });
  }

  if (
    event.type === 'customer.subscription.updated' ||
    event.type === 'customer.subscription.deleted'
  ) {
    const customerId = typeof obj.customer === 'string' ? obj.customer : null;
    const priceId = obj.items?.data?.[0]?.price?.id;
    const tier = resolveTierByPriceId(c.env, priceId);
    const credits = tier?.credits ?? Number(obj.metadata?.credits || 2000);
    const userId =
      obj.metadata?.user_id ||
      (customerId ? await findUserIdByStripeCustomer(c.env, customerId) : null);

    if (userId) {
      await applySubscriptionCredits(c.env, {
        userId,
        customerId,
        subscriptionId: obj.id,
        priceId: priceId || null,
        status: obj.status,
        credits,
        periodStart: obj.current_period_start
          ? new Date(obj.current_period_start * 1000).toISOString()
          : null,
        periodEnd: obj.current_period_end
          ? new Date(obj.current_period_end * 1000).toISOString()
          : null,
        eventId: event.id,
      });
    }
    return c.json({ received: true });
  }

  return c.json({ received: true });
});

export default app;
