import { useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CreditCard,
  FileText,
  LayoutGrid,
  LogOut,
  Mail,
  Menu,
  RefreshCw,
  X,
  Zap,
} from 'lucide-react';
import { PricingSection } from './PricingSection';
import type { CssBeeUserAccount } from '../lib/cssbeeApi';
import type { ProCreditTier } from '../lib/plans';

export type DashboardTab = 'get-started' | 'plan' | 'usage';

function formatRefillDate(iso?: string): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

interface DashboardLayoutProps {
  session: Session;
  account: CssBeeUserAccount | null;
  accountLoading: boolean;
  authError: string | null;
  checkoutLoading: boolean;
  onSignOut: () => Promise<void>;
  onRefreshAccount: () => Promise<void>;
  onSelectPro: (tier: ProCreditTier) => void;
  onManageBilling: () => void;
}

export function DashboardLayout({
  session,
  account,
  accountLoading,
  authError,
  checkoutLoading,
  onSignOut,
  onRefreshAccount,
  onSelectPro,
  onManageBilling,
}: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('get-started');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const userEmail = account?.email || session.user.email || 'Account';
  const plan = account?.plan === 'pro' ? 'pro' : 'free';
  const planLabel = plan === 'pro' ? 'Pro' : 'Free';
  const creditsBalance = account?.creditsBalance ?? 0;
  const monthlyAllowance = account?.monthlyAllowance ?? (plan === 'pro' ? 2000 : 200);
  const creditsUsed = Math.max(0, monthlyAllowance - creditsBalance);
  const remainingPct =
    monthlyAllowance > 0
      ? Math.min(100, Math.round((creditsBalance / monthlyAllowance) * 100))
      : 0;
  const usedPct =
    monthlyAllowance > 0
      ? Math.min(100, Math.round((creditsUsed / monthlyAllowance) * 100))
      : 0;
  const refillDate = formatRefillDate(account?.periodEnd);
  const periodStartDate = formatRefillDate(account?.periodStart);

  const navigateTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
    document.getElementById('account-scroll-container')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: DashboardTab; label: string; icon: typeof LayoutGrid }[] = [
    { id: 'get-started', label: 'Get Started', icon: LayoutGrid },
    { id: 'plan', label: 'Your Plan', icon: FileText },
    { id: 'usage', label: 'Your Usage', icon: BarChart3 },
  ];

  const renderSidebarContent = () => (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-[#282828] bg-[#111] px-3 py-5">
      <div className="mb-7 flex items-center justify-between px-2">
        <button
          type="button"
          onClick={() => navigateTab('get-started')}
          className="flex cursor-pointer items-center gap-2.5 text-base font-semibold tracking-tight text-white transition-colors hover:text-[#48de94]"
        >
          <img
            src="/cssbee-icon.png"
            alt=""
            aria-hidden="true"
            className="h-7 w-7 shrink-0 rounded-md"
          />
          <span>CssBee</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close navigation"
          className="grid h-8 w-8 place-items-center rounded-md text-neutral-400 hover:bg-white/5 hover:text-white md:hidden"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mb-2 px-2 text-[11px] font-medium uppercase tracking-[0.06em] text-neutral-500">
        Account
      </p>

      <nav className="flex flex-col gap-0.5" aria-label="Account navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTab(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex w-full cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors duration-150 ${
                active
                  ? 'bg-white/[0.07] text-white'
                  : 'text-neutral-400 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-[#48de94]"
                />
              )}
              <Icon
                className={`h-4 w-4 shrink-0 ${active ? 'text-[#48de94]' : 'text-current'}`}
                aria-hidden="true"
              />
              <span className="truncate whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4 pt-10">
        <button
          type="button"
          onClick={() => navigateTab('plan')}
          className="group cursor-pointer rounded-xl border border-[#282828] px-3 py-3 text-left transition-colors duration-150 hover:border-[#48de94]/40 hover:bg-[#48de94]/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#48de94]"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-medium leading-none text-neutral-200">
              <Zap className="h-3.5 w-3.5 shrink-0 text-[#48de94]" aria-hidden="true" />
              <span>{plan === 'pro' ? 'Manage Pro Plan' : 'Upgrade to Pro'}</span>
            </span>
            <ArrowUpRight
              className="h-3 w-3 shrink-0 text-neutral-500 transition-colors group-hover:text-[#48de94]"
              aria-hidden="true"
            />
          </span>
          <span className="mt-1.5 block pl-[22px] text-xs leading-4 text-neutral-500">
            {plan === 'pro' ? 'Switch tier or billing' : 'Unlock more credits'}
          </span>
        </button>

        <div className="h-px w-full bg-[#282828]" />

        <a
          href="https://booterlabs.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm font-medium leading-snug text-neutral-400 transition-colors duration-150 hover:text-white"
        >
          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Contact Us</span>
        </a>

        <div className="h-px w-full bg-[#282828]" />

        <div className="flex items-center justify-between gap-2 px-2 pb-1">
          <div className="min-w-0">
            <span
              className="block truncate text-xs leading-tight text-neutral-200"
              title={userEmail}
            >
              {userEmail}
            </span>
            <span className="mt-1 block truncate text-[11px] font-medium uppercase tracking-[0.04em] text-neutral-500">
              {planLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void onSignOut()}
            title="Log out"
            aria-label="Log out"
            className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-md text-neutral-400 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#48de94]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen bg-neutral-950 text-white/[0.87]">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">{renderSidebarContent()}</div>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-[1px]"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full">{renderSidebarContent()}</div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="flex items-center justify-between border-b border-[#282828] bg-[#111] px-4 py-3 md:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2">
              <img src="/cssbee-icon.png" alt="CssBee" className="h-6 w-6 rounded-md" />
              <span className="text-sm font-semibold text-white">CssBee</span>
            </div>
          </div>
          <span className="font-mono text-xs tabular-nums text-neutral-400">
            {accountLoading ? '...' : `${creditsBalance.toLocaleString()} cr`}
          </span>
        </div>

        {/* Scrollable Content */}
        <main id="account-scroll-container" className="flex-1 overflow-y-auto">
          <div className="mx-auto flex min-h-full w-full max-w-screen-xl flex-col">
            {activeTab === 'get-started' && (
              <>
                <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 px-6 pb-5 pt-6 md:pt-8">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#48de94]">
                      <img
                        src="/cssbee-icon.png"
                        alt=""
                        aria-hidden="true"
                        className="h-9 w-9 rounded-md object-contain"
                      />
                    </span>
                    <div>
                      <h1 className="text-2xl font-semibold leading-none tracking-tight text-white">
                        Welcome to CssBee!
                      </h1>
                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                        Your Chrome extension for clean HTML, CSS &amp; Tailwind extraction
                      </p>
                    </div>
                  </div>
                  <div className="mb-1 flex shrink-0 items-center gap-4">
                    <button
                      type="button"
                      onClick={() => void onRefreshAccount()}
                      disabled={accountLoading}
                      className="flex cursor-pointer items-center gap-1.5 text-sm font-medium text-neutral-400 transition-colors hover:text-white disabled:opacity-60"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${accountLoading ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                      <span>Refresh</span>
                    </button>
                  </div>
                </header>

                {/* Credits / Plan Summary Bar */}
                <section className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-[#282828] px-6 py-6">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[#282828] bg-white/[0.07] px-2.5 py-[3px] text-xs font-medium text-neutral-200">
                      {planLabel}
                    </span>
                    <span className="text-sm leading-relaxed text-white/[0.87]">
                      You have{' '}
                      <span className="font-medium tabular-nums text-white">
                        {accountLoading && !account ? '—' : creditsBalance.toLocaleString()}
                      </span>{' '}
                      {plan === 'pro' ? 'credits' : 'free credits'} in your account.
                    </span>
                    <span aria-hidden="true" className="hidden h-4 w-px bg-[#282828] sm:block" />
                    <span className="text-sm leading-snug tabular-nums text-neutral-400">
                      Next Credit Refill{' '}
                      <span className="text-white">{refillDate}</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTab('plan')}
                    className="flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-medium leading-snug text-neutral-200 transition-colors hover:text-[#48de94]"
                  >
                    <span>{plan === 'pro' ? 'Manage Plan' : 'Upgrade'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </section>

                {authError && (
                  <div
                    role="alert"
                    className="mx-6 mt-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    {authError}
                  </div>
                )}

                {/* Intentionally left blank for now */}
                <div className="flex-1" />
              </>
            )}

            {activeTab === 'plan' && (
              <>
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#282828] px-6 pb-5 pt-6 md:pt-8">
                  <div>
                    <h1 className="text-2xl font-semibold leading-none tracking-tight text-white">
                      Your Plan
                    </h1>
                    <p className="mt-1.5 text-sm text-neutral-400">
                      Manage your subscription, credit tier, and billing details.
                    </p>
                  </div>
                  {account?.hasStripeCustomer && (
                    <button
                      type="button"
                      onClick={onManageBilling}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#282828] bg-[#141414] px-3.5 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white"
                    >
                      <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Manage Subscription</span>
                    </button>
                  )}
                </header>

                <section className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-[#282828] px-6 py-5">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="inline-flex shrink-0 items-center rounded-full border border-[#282828] bg-white/[0.07] px-2.5 py-[3px] text-xs font-medium text-neutral-200">
                      Current: {planLabel}
                    </span>
                    <span className="text-sm text-neutral-300 tabular-nums">
                      <span className="font-medium text-white">
                        {creditsBalance.toLocaleString()}
                      </span>{' '}
                      / {monthlyAllowance.toLocaleString()} credits remaining
                    </span>
                    <span aria-hidden="true" className="hidden h-4 w-px bg-[#282828] sm:block" />
                    <span className="text-sm text-neutral-400 tabular-nums">
                      Refills <span className="text-white">{refillDate}</span>
                    </span>
                  </div>
                  <span className="text-xs text-neutral-500">
                    1 credit per element · 2 credits per full page
                  </span>
                </section>

                {authError && (
                  <div
                    role="alert"
                    className="mx-6 mt-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    {authError}
                  </div>
                )}

                <div className="border-b border-[#282828] px-6 py-10">
                  <PricingSection
                    isSignedIn
                    currentPlan={plan}
                    hasStripeCustomer={account?.hasStripeCustomer}
                    checkoutLoading={checkoutLoading}
                    onSelectFree={() => navigateTab('get-started')}
                    onSelectPro={onSelectPro}
                    onManageBilling={onManageBilling}
                  />
                </div>
              </>
            )}

            {activeTab === 'usage' && (
              <>
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#282828] px-6 pb-5 pt-6 md:pt-8">
                  <div>
                    <h1 className="text-2xl font-semibold leading-none tracking-tight text-white">
                      Your Usage
                    </h1>
                    <p className="mt-1.5 text-sm text-neutral-400">
                      Track your monthly credit balance and refill cycle.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void onRefreshAccount()}
                    disabled={accountLoading}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#282828] bg-[#141414] px-3.5 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${accountLoading ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>Refresh Balance</span>
                  </button>
                </header>

                {authError && (
                  <div
                    role="alert"
                    className="mx-6 mt-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    {authError}
                  </div>
                )}

                {/* Credit Meter */}
                <section className="space-y-6 px-6 py-8">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#282828] bg-[#111] p-5">
                      <div className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                        Remaining Credits
                      </div>
                      <div className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-white">
                        {accountLoading && !account ? '—' : creditsBalance.toLocaleString()}
                      </div>
                      <div className="mt-1 text-xs text-neutral-400">
                        {remainingPct}% of monthly allowance
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#282828] bg-[#111] p-5">
                      <div className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                        Used This Cycle
                      </div>
                      <div className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-white">
                        {accountLoading && !account ? '—' : creditsUsed.toLocaleString()}
                      </div>
                      <div className="mt-1 text-xs text-neutral-400">
                        {usedPct}% of {monthlyAllowance.toLocaleString()} credits
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#282828] bg-[#111] p-5">
                      <div className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                        Next Credit Refill
                      </div>
                      <div className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-white">
                        {refillDate}
                      </div>
                      <div className="mt-1 text-xs text-neutral-400">
                        Cycle started {periodStartDate}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border border-[#282828] bg-[#111] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-neutral-200">
                        Monthly Credit Balance ({planLabel})
                      </span>
                      <span className="font-mono text-xs tabular-nums text-neutral-300">
                        {creditsBalance.toLocaleString()} / {monthlyAllowance.toLocaleString()} credits
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-[#48de94] transition-all duration-300"
                        style={{ width: `${remainingPct}%` }}
                      />
                    </div>
                    <p className="text-xs text-neutral-500">
                      Element extraction uses 1 credit. Full-page extraction uses 2 credits. Unused monthly credits reset on refill.
                    </p>
                  </div>
                </section>
              </>
            )}

            <footer className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#282828] px-6 py-7 text-sm text-neutral-500">
              <a
                href="https://booterlabs.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-neutral-200"
              >
                Made by Booter Labs
              </a>
              <a
                href="https://booterlabs.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-neutral-300 transition-colors hover:text-white"
              >
                Contact Us
              </a>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
