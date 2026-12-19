export interface ProCreditTier {
  id: string;
  credits: number;
  priceUsd: number;
}

export const FREE_PLAN = {
  id: 'free',
  name: 'Free',
  priceUsd: 0,
  monthlyCredits: 200,
} as const;

export const PRO_CREDIT_TIERS: ProCreditTier[] = [
  { id: 'pro_2000', credits: 2000, priceUsd: 20 },
  { id: 'pro_4200', credits: 4200, priceUsd: 40 },
  { id: 'pro_6400', credits: 6400, priceUsd: 60 },
  { id: 'pro_8700', credits: 8700, priceUsd: 80 },
  { id: 'pro_11000', credits: 11000, priceUsd: 100 },
  { id: 'pro_22000', credits: 22000, priceUsd: 200 },
  { id: 'pro_33000', credits: 33000, priceUsd: 300 },
  { id: 'pro_44000', credits: 44000, priceUsd: 400 },
  { id: 'pro_55000', credits: 55000, priceUsd: 500 },
  { id: 'pro_110000', credits: 110000, priceUsd: 1000 },
];
