import type { Env } from './env';

export interface ProCreditTier {
  id: string;
  credits: number;
  priceUsd: number;
  envKey: keyof Env;
}

export const FREE_PLAN = {
  id: 'free',
  name: 'Free',
  priceUsd: 0,
  monthlyCredits: 200,
} as const;

export const PRO_TIERS: ProCreditTier[] = [
  { id: 'pro_2000', credits: 2000, priceUsd: 20, envKey: 'STRIPE_PRICE_PRO_2000' },
  { id: 'pro_4200', credits: 4200, priceUsd: 40, envKey: 'STRIPE_PRICE_PRO_4200' },
  { id: 'pro_6400', credits: 6400, priceUsd: 60, envKey: 'STRIPE_PRICE_PRO_6400' },
  { id: 'pro_8700', credits: 8700, priceUsd: 80, envKey: 'STRIPE_PRICE_PRO_8700' },
  { id: 'pro_11000', credits: 11000, priceUsd: 100, envKey: 'STRIPE_PRICE_PRO_11000' },
  { id: 'pro_22000', credits: 22000, priceUsd: 200, envKey: 'STRIPE_PRICE_PRO_22000' },
  { id: 'pro_33000', credits: 33000, priceUsd: 300, envKey: 'STRIPE_PRICE_PRO_33000' },
  { id: 'pro_44000', credits: 44000, priceUsd: 400, envKey: 'STRIPE_PRICE_PRO_44000' },
  { id: 'pro_55000', credits: 55000, priceUsd: 500, envKey: 'STRIPE_PRICE_PRO_55000' },
  { id: 'pro_110000', credits: 110000, priceUsd: 1000, envKey: 'STRIPE_PRICE_PRO_110000' },
];

export function resolveTierByPriceId(env: Env, priceId: string | undefined): ProCreditTier | null {
  if (!priceId) return null;
  for (const tier of PRO_TIERS) {
    if (env[tier.envKey] === priceId) {
      return tier;
    }
  }
  return null;
}

export function resolveTierById(env: Env, tierId: string): { tier: ProCreditTier; stripePriceId: string } | null {
  const tier = PRO_TIERS.find((t) => t.id === tierId);
  if (!tier) return null;
  const stripePriceId = env[tier.envKey];
  if (!stripePriceId || typeof stripePriceId !== 'string') return null;
  return { tier, stripePriceId };
}
