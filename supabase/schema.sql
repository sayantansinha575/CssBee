-- CssBee Supabase Schema, Row-Level Security & Atomic Credit RPCs
-- Free Tier: 200 credits / month (auto-resets every monthly cycle, no paid cron needed)
-- Pro Tiers: 2,000 -> 110,000 credits / month via Stripe Subscription webhooks

create extension if not exists "pgcrypto";

-- 1. User profiles & credit balances
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  credits_balance integer not null default 200 check (credits_balance >= 0),
  monthly_allowance integer not null default 200 check (monthly_allowance >= 0),
  period_start timestamptz not null default now(),
  period_end timestamptz not null default (now() + interval '1 month'),
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  stripe_price_id text,
  subscription_status text default 'inactive',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_stripe_customer on public.profiles (stripe_customer_id);
create index if not exists idx_profiles_stripe_sub on public.profiles (stripe_subscription_id);

-- 2. Immutable credit ledger (idempotency via receipt_id)
create table if not exists public.credit_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  delta integer not null,
  balance_after integer not null,
  reason text not null,
  receipt_id text unique,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_credit_ledger_user_created on public.credit_ledger (user_id, created_at desc);

-- 3. Auto-provision profile on user signup (200 free credits)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_start timestamptz := now();
  v_end timestamptz := now() + interval '1 month';
begin
  insert into public.profiles (
    id,
    email,
    plan,
    credits_balance,
    monthly_allowance,
    period_start,
    period_end
  )
  values (
    new.id,
    new.email,
    'free',
    200,
    200,
    v_start,
    v_end
  )
  on conflict (id) do nothing;

  insert into public.credit_ledger (
    user_id,
    delta,
    balance_after,
    reason,
    receipt_id,
    metadata
  )
  values (
    new.id,
    200,
    200,
    'signup_free_credits',
    'signup:' || new.id::text,
    jsonb_build_object('plan', 'free')
  )
  on conflict (receipt_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4. Row-Level Security (clients can only read their own rows; never mutate balances)
alter table public.profiles enable row level security;
alter table public.credit_ledger enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Users can view own credit ledger" on public.credit_ledger;
create policy "Users can view own credit ledger"
  on public.credit_ledger for select
  to authenticated
  using (auth.uid() = user_id);

-- 5. Internal helper: refresh free monthly 200-credit allowance if period expired
create or replace function public.get_or_refresh_credits(p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.profiles%rowtype;
  v_now timestamptz := now();
  v_new_start timestamptz;
  v_new_end timestamptz;
begin
  select * into v_row
  from public.profiles
  where id = p_user_id
  for update;

  if not found then
    insert into public.profiles (id, plan, credits_balance, monthly_allowance, period_start, period_end)
    values (p_user_id, 'free', 200, 200, v_now, v_now + interval '1 month')
    returning * into v_row;

    insert into public.credit_ledger (user_id, delta, balance_after, reason, receipt_id)
    values (p_user_id, 200, 200, 'signup_free_credits', 'signup:' || p_user_id::text)
    on conflict (receipt_id) do nothing;
  end if;

  if v_row.plan = 'free' and v_now >= v_row.period_end then
    v_new_start := v_now;
    v_new_end := v_now + interval '1 month';

    update public.profiles
    set
      credits_balance = 200,
      monthly_allowance = 200,
      period_start = v_new_start,
      period_end = v_new_end,
      updated_at = v_now
    where id = p_user_id
    returning * into v_row;

    insert into public.credit_ledger (
      user_id,
      delta,
      balance_after,
      reason,
      receipt_id,
      metadata
    )
    values (
      p_user_id,
      200,
      200,
      'monthly_free_reset',
      'free_reset:' || p_user_id::text || ':' || to_char(v_new_start, 'YYYY-MM-DD"T"HH24:MI:SS'),
      jsonb_build_object('period_end', v_new_end)
    )
    on conflict (receipt_id) do nothing;
  end if;

  return jsonb_build_object(
    'user_id', v_row.id,
    'email', v_row.email,
    'plan', v_row.plan,
    'credits_balance', v_row.credits_balance,
    'monthly_allowance', v_row.monthly_allowance,
    'period_start', v_row.period_start,
    'period_end', v_row.period_end,
    'subscription_status', v_row.subscription_status,
    'stripe_price_id', v_row.stripe_price_id,
    'stripe_customer_id', v_row.stripe_customer_id
  );
end;
$$;

-- 6. Atomic credit consumption (per-user row lock prevents race-condition double spend)
create or replace function public.consume_credits(
  p_user_id uuid,
  p_cost integer,
  p_mode text,
  p_receipt_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.profiles%rowtype;
  v_now timestamptz := now();
  v_existing integer;
begin
  if p_cost is null or p_cost <= 0 or p_cost > 50 then
    return jsonb_build_object('ok', false, 'error', 'invalid_cost');
  end if;

  -- Idempotency check if receipt_id already recorded
  select balance_after into v_existing
  from public.credit_ledger
  where receipt_id = p_receipt_id;

  if found then
    select * into v_row from public.profiles where id = p_user_id;
    return jsonb_build_object(
      'ok', true,
      'remaining_credits', v_row.credits_balance,
      'plan', v_row.plan,
      'period_end', v_row.period_end,
      'duplicate', true
    );
  end if;

  -- Ensure profile exists and refresh free monthly allowance if due
  perform public.get_or_refresh_credits(p_user_id);

  select * into v_row
  from public.profiles
  where id = p_user_id
  for update;

  if v_row.credits_balance < p_cost then
    return jsonb_build_object(
      'ok', false,
      'error', 'insufficient_credits',
      'remaining_credits', v_row.credits_balance,
      'plan', v_row.plan,
      'period_end', v_row.period_end
    );
  end if;

  update public.profiles
  set
    credits_balance = credits_balance - p_cost,
    updated_at = v_now
  where id = p_user_id
  returning * into v_row;

  insert into public.credit_ledger (
    user_id,
    delta,
    balance_after,
    reason,
    receipt_id,
    metadata
  )
  values (
    p_user_id,
    -p_cost,
    v_row.credits_balance,
    'extract_' || coalesce(p_mode, 'element'),
    p_receipt_id,
    jsonb_build_object('mode', p_mode, 'cost', p_cost)
  );

  return jsonb_build_object(
    'ok', true,
    'remaining_credits', v_row.credits_balance,
    'plan', v_row.plan,
    'period_end', v_row.period_end
  );
end;
$$;

-- 7. Idempotent credit refund (when local extraction errors after parallel deduction)
create or replace function public.refund_credits(
  p_user_id uuid,
  p_cost integer,
  p_receipt_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.profiles%rowtype;
  v_refund_key text := 'refund:' || p_receipt_id;
  v_orig_exists boolean;
begin
  if p_cost is null or p_cost <= 0 or p_cost > 50 then
    return jsonb_build_object('ok', false, 'error', 'invalid_cost');
  end if;

  -- Only refund if the original consume receipt actually exists for this user
  select exists(
    select 1 from public.credit_ledger
    where receipt_id = p_receipt_id and user_id = p_user_id and delta = -p_cost
  ) into v_orig_exists;

  if not v_orig_exists then
    return jsonb_build_object('ok', false, 'error', 'receipt_not_found');
  end if;

  -- Prevent duplicate refunds
  if exists(select 1 from public.credit_ledger where receipt_id = v_refund_key) then
    select * into v_row from public.profiles where id = p_user_id;
    return jsonb_build_object(
      'ok', true,
      'remaining_credits', v_row.credits_balance,
      'already_refunded', true
    );
  end if;

  update public.profiles
  set
    credits_balance = credits_balance + p_cost,
    updated_at = now()
  where id = p_user_id
  returning * into v_row;

  insert into public.credit_ledger (
    user_id,
    delta,
    balance_after,
    reason,
    receipt_id
  )
  values (
    p_user_id,
    p_cost,
    v_row.credits_balance,
    'extract_error_refund',
    v_refund_key
  );

  return jsonb_build_object(
    'ok', true,
    'remaining_credits', v_row.credits_balance
  );
end;
$$;

-- 8. Apply Stripe subscription credits (called from Hono Stripe webhook)
create or replace function public.apply_subscription_credits(
  p_user_id uuid,
  p_customer_id text,
  p_subscription_id text,
  p_price_id text,
  p_status text,
  p_credits integer,
  p_period_start timestamptz,
  p_period_end timestamptz,
  p_event_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.profiles%rowtype;
  v_ledger_key text := 'stripe:' || p_event_id;
begin
  if exists(select 1 from public.credit_ledger where receipt_id = v_ledger_key) then
    select * into v_row from public.profiles where id = p_user_id;
    return jsonb_build_object('ok', true, 'duplicate', true, 'credits_balance', v_row.credits_balance);
  end if;

  if p_status in ('active', 'trialing') then
    update public.profiles
    set
      plan = 'pro',
      credits_balance = p_credits,
      monthly_allowance = p_credits,
      period_start = coalesce(p_period_start, now()),
      period_end = coalesce(p_period_end, now() + interval '1 month'),
      stripe_customer_id = coalesce(p_customer_id, stripe_customer_id),
      stripe_subscription_id = coalesce(p_subscription_id, stripe_subscription_id),
      stripe_price_id = coalesce(p_price_id, stripe_price_id),
      subscription_status = p_status,
      updated_at = now()
    where id = p_user_id
    returning * into v_row;

    insert into public.credit_ledger (user_id, delta, balance_after, reason, receipt_id, metadata)
    values (
      p_user_id,
      p_credits,
      v_row.credits_balance,
      'pro_subscription_credits',
      v_ledger_key,
      jsonb_build_object('price_id', p_price_id, 'subscription_id', p_subscription_id)
    );
  else
    -- Canceled / unpaid / expired -> revert to free plan (200/mo on next reset, keep remaining or cap)
    update public.profiles
    set
      plan = 'free',
      monthly_allowance = 200,
      stripe_subscription_id = p_subscription_id,
      subscription_status = p_status,
      updated_at = now()
    where id = p_user_id
    returning * into v_row;

    insert into public.credit_ledger (user_id, delta, balance_after, reason, receipt_id, metadata)
    values (
      p_user_id,
      0,
      v_row.credits_balance,
      'subscription_status_' || p_status,
      v_ledger_key,
      jsonb_build_object('subscription_id', p_subscription_id)
    );
  end if;

  return jsonb_build_object(
    'ok', true,
    'plan', v_row.plan,
    'credits_balance', v_row.credits_balance,
    'subscription_status', v_row.subscription_status
  );
end;
$$;

-- Lock RPC execution down strictly to service_role (Cloudflare Worker)
revoke all on function public.get_or_refresh_credits(uuid) from public, anon, authenticated;
grant execute on function public.get_or_refresh_credits(uuid) to service_role;

revoke all on function public.consume_credits(uuid, integer, text, text) from public, anon, authenticated;
grant execute on function public.consume_credits(uuid, integer, text, text) to service_role;

revoke all on function public.refund_credits(uuid, integer, text) from public, anon, authenticated;
grant execute on function public.refund_credits(uuid, integer, text) to service_role;

revoke all on function public.apply_subscription_credits(uuid, text, text, text, text, integer, timestamptz, timestamptz, text) from public, anon, authenticated;
grant execute on function public.apply_subscription_credits(uuid, text, text, text, text, integer, timestamptz, timestamptz, text) to service_role;
