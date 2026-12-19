import { useState } from 'react';
import { Check, ChevronDown, ExternalLink, Loader2 } from 'lucide-react';
import { FREE_PLAN, PRO_CREDIT_TIERS, type ProCreditTier } from '../lib/plans';

interface PricingSectionProps {
  isSignedIn: boolean;
  currentPlan?: 'free' | 'pro';
  hasStripeCustomer?: boolean;
  checkoutLoading: boolean;
  onSelectFree: () => void;
  onSelectPro: (tier: ProCreditTier) => void;
  onManageBilling: () => void;
}

export function PricingSection({
  isSignedIn,
  currentPlan,
  hasStripeCustomer,
  checkoutLoading,
  onSelectFree,
  onSelectPro,
  onManageBilling,
}: PricingSectionProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>(PRO_CREDIT_TIERS[0].id);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const selectedTier =
    PRO_CREDIT_TIERS.find((t) => t.id === selectedTierId) || PRO_CREDIT_TIERS[0];

  return (
    <section id="pricing" className="border-t border-slate-200 pt-10 space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-900">Simple, credit-based pricing</h2>
          <p className="text-sm text-slate-600">
            Start with 200 free credits every month (1 credit per element, 2 per full page) or scale with Pro.
          </p>
        </div>
        {isSignedIn && hasStripeCustomer && (
          <button
            type="button"
            onClick={onManageBilling}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors self-start sm:self-auto"
          >
            <span>Manage Stripe Billing</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="rounded-2xl bg-[#0e1110] p-6 sm:p-10 text-slate-100">
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2 items-stretch">
          {/* Free Tier Card */}
          <div className="flex flex-col rounded-xl border border-white/10 bg-[#141716] p-7">
            <div className="space-y-3">
              <h3 className="text-2xl font-medium tracking-tight text-white">Free</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                For hobbyists experimenting with ideas and building small projects.
              </p>
              <div className="pt-2 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight text-white">
                  ${FREE_PLAN.priceUsd}
                </span>
                <span className="text-sm text-slate-400">/month</span>
              </div>
              <button
                type="button"
                onClick={onSelectFree}
                className="mt-4 w-full rounded-lg border border-white/20 bg-transparent px-4 py-2.5 text-sm font-medium text-white hover:bg-white/5 transition-colors"
              >
                {isSignedIn && currentPlan === 'free' ? 'Current Plan' : 'Get Started'}
              </button>
            </div>

            <div className="my-7 border-t border-white/10" />

            <div className="space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                What&apos;s included
              </div>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#48de94] shrink-0" aria-hidden="true" />
                    <span className="font-medium">
                      {FREE_PLAN.monthlyCredits} credits / month
                    </span>
                  </div>
                  <ul className="space-y-1.5 pl-6 text-xs text-slate-400 list-disc">
                    <li>200 credits on sign-up</li>
                    <li>Auto-resets every monthly cycle</li>
                    <li>1 credit per Element, 2 per Full Page</li>
                  </ul>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#48de94] shrink-0" aria-hidden="true" />
                  <span>HTML, CSS &amp; Tailwind conversion</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#48de94] shrink-0" aria-hidden="true" />
                  <span>Live design tokens &amp; asset export</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Pro Tier Card */}
          <div className="relative flex flex-col rounded-xl border border-[#3bc583]/45 bg-gradient-to-b from-[#173225] to-[#122019] p-7">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#48de94] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-950 shadow-sm">
              Most Popular
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-medium tracking-tight text-white">Pro</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                For individuals turning their ideas into real, polished products.
              </p>
              <div className="pt-2 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight text-white">
                  ${selectedTier.priceUsd.toLocaleString()}
                </span>
                <span className="text-sm text-slate-300">/month</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectPro(selectedTier)}
                disabled={checkoutLoading}
                className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#48de94] px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-[#3bc583] disabled:opacity-60 transition-colors"
              >
                {checkoutLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <img
                    src="/cssbee-icon.png"
                    alt=""
                    className="h-4 w-4 rounded-sm"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {checkoutLoading
                    ? 'Redirecting to Stripe...'
                    : currentPlan === 'pro'
                      ? 'Switch Pro Tier'
                      : 'Get Started'}
                </span>
              </button>

              {/* Kombai-style Credits per month selector */}
              <div className="pt-2 relative">
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Credits per month
                </label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  aria-expanded={dropdownOpen}
                  className="flex w-full items-center justify-between rounded-lg border border-[#3bc583]/45 bg-[#12261c] px-3.5 py-2.5 text-sm font-medium text-white hover:border-[#48de94] transition-colors"
                >
                  <span>{selectedTier.credits.toLocaleString()} credits</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-300 transition-transform ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {dropdownOpen && (
                  <div
                    role="listbox"
                    className="absolute left-0 right-0 z-20 mt-1.5 max-h-64 overflow-y-auto rounded-lg border border-white/15 bg-[#1d201f] p-1 shadow-2xl"
                  >
                    {PRO_CREDIT_TIERS.map((tier) => {
                      const active = tier.id === selectedTier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setSelectedTierId(tier.id);
                            setDropdownOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors ${
                            active
                              ? 'bg-white/10 text-white font-medium'
                              : 'text-slate-300 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span>{tier.credits.toLocaleString()} credits</span>
                          <span className="flex items-center gap-2 text-xs text-slate-400">
                            <span>${tier.priceUsd.toLocaleString()}/mo</span>
                            {active && (
                              <Check className="h-3.5 w-3.5 text-[#48de94]" aria-hidden="true" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="my-6 border-t border-white/10" />

            <div className="space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                What&apos;s included
              </div>
              <ul className="space-y-2.5 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#48de94] shrink-0" aria-hidden="true" />
                  <span>{selectedTier.credits.toLocaleString()} monthly credits</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#48de94] shrink-0" aria-hidden="true" />
                  <span>Automatic monthly refill via Stripe</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#48de94] shrink-0" aria-hidden="true" />
                  <span>Upgrade, downgrade, or cancel anytime</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
