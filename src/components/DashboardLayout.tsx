import { useMemo, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  FileText,
  LayoutGrid,
  Loader2,
  LogOut,
  Mail,
  Menu,
  RefreshCw,
  Search,
  X,
  Zap,
} from 'lucide-react';
import { PricingSection } from './PricingSection';
import type { CssBeeUserAccount } from '../lib/cssbeeApi';
import type { ProCreditTier } from '../lib/plans';

export type DashboardTab = 'get-started' | 'plan' | 'usage';
export type LayerCategory = 'all' | 'runtime' | 'worker' | 'preview' | 'assets';

export interface ExtensionFile {
  path: string;
  layer: Exclude<LayerCategory, 'all'>;
  role: string;
  bytes: number;
}

const LAYER_LABELS: { id: LayerCategory; label: string }[] = [
  { id: 'all', label: 'All files' },
  { id: 'runtime', label: 'Extension & UI' },
  { id: 'worker', label: 'Workers & WASM' },
  { id: 'preview', label: 'Sandpack Preview' },
  { id: 'assets', label: 'Icons & Previews' },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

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
  downloading: boolean;
  downloadError: string | null;
  copiedUrl: boolean;
  extensionId: string | null;
  extensionSyncStatus: 'idle' | 'synced' | 'failed';
  extensionFiles: ExtensionFile[];
  totalBytes: number;
  onDownloadZip: () => void;
  onCopyPath: () => void;
  onSignOut: () => Promise<void>;
  onRefreshAccount: () => Promise<void>;
  onSyncExtension: (manualExtId?: string) => Promise<void>;
  onSelectPro: (tier: ProCreditTier) => void;
  onManageBilling: () => void;
}

export function DashboardLayout({
  session,
  account,
  accountLoading,
  authError,
  checkoutLoading,
  downloading,
  downloadError,
  copiedUrl,
  extensionId,
  extensionSyncStatus,
  extensionFiles,
  totalBytes,
  onDownloadZip,
  onCopyPath,
  onSignOut,
  onRefreshAccount,
  onSyncExtension,
  onSelectPro,
  onManageBilling,
}: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('get-started');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [manualExtId, setManualExtId] = useState(extensionId || '');
  const [layer, setLayer] = useState<LayerCategory>('all');
  const [query, setQuery] = useState('');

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

  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return extensionFiles.filter((file) => {
      if (layer !== 'all' && file.layer !== layer) return false;
      if (!q) return true;
      return file.path.toLowerCase().includes(q) || file.role.toLowerCase().includes(q);
    });
  }, [extensionFiles, layer, query]);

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
                    <a
                      href="#chrome-setup"
                      className="flex items-center gap-1.5 text-sm font-medium leading-snug text-neutral-300 transition-colors hover:text-white"
                    >
                      <span>Setup guide</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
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

                {/* Extension Download & Sync (no Desktop App or IDE sections) */}
                <section id="chrome-setup" className="border-b border-[#282828] px-6 py-10">
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-7">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                          Chrome Extension · v1.47.0
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.02em] text-white">
                          Install the CssBee Chrome Extension
                        </h2>
                        <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-400">
                          Inspect any webpage element and export clean HTML, CSS, or Tailwind CSS with live design token tuning powered by{' '}
                          <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-neutral-200">
                            lightningcss-wasm
                          </code>
                          .
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={onDownloadZip}
                          disabled={downloading}
                          className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#48de94] px-5 text-sm font-medium text-[#0b1e14] transition-colors duration-150 hover:bg-[#3bc583] active:bg-[#30ad73] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#48de94]"
                        >
                          {downloading ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Download className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>
                            {downloading
                              ? 'Preparing ZIP...'
                              : 'Download Extension (7.48 MB)'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={onCopyPath}
                          className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#282828] bg-[#141414] px-4 text-sm font-medium text-neutral-200 transition-colors duration-150 hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                        >
                          {copiedUrl ? (
                            <Check className="h-4 w-4 text-[#48de94]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>
                            {copiedUrl ? 'Copied chrome://extensions' : 'Copy chrome://extensions'}
                          </span>
                        </button>
                      </div>

                      {downloadError && (
                        <p role="alert" className="text-sm text-red-400">
                          {downloadError}
                        </p>
                      )}

                      <div className="grid gap-4 pt-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-[#282828] bg-[#111] p-4">
                          <div className="font-mono text-xs font-medium text-[#48de94]">01</div>
                          <div className="mt-1.5 text-sm font-medium text-white">Unzip archive</div>
                          <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                            Extract <code className="font-mono text-neutral-300">cssbee-extension.zip</code> to a permanent folder.
                          </p>
                        </div>
                        <div className="rounded-xl border border-[#282828] bg-[#111] p-4">
                          <div className="font-mono text-xs font-medium text-[#48de94]">02</div>
                          <div className="mt-1.5 text-sm font-medium text-white">Developer mode</div>
                          <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                            Open <code className="font-mono text-neutral-300">chrome://extensions</code> and enable Developer mode.
                          </p>
                        </div>
                        <div className="rounded-xl border border-[#282828] bg-[#111] p-4">
                          <div className="font-mono text-xs font-medium text-[#48de94]">03</div>
                          <div className="mt-1.5 text-sm font-medium text-white">Load unpacked</div>
                          <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                            Select the folder with <code className="font-mono text-neutral-300">manifest.json</code> and pin CssBee.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Session Sync */}
                    <div className="flex flex-col justify-between space-y-5 lg:col-span-5 lg:border-l lg:border-[#282828] lg:pl-10">
                      <div className="space-y-3">
                        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                          Extension Sync
                        </p>
                        <h3 className="text-lg font-semibold tracking-tight text-white">
                          Link your browser session
                        </h3>
                        <p className="text-sm leading-relaxed text-neutral-400">
                          Opening this dashboard from the CssBee extension syncs your login automatically. To link manually, paste your 32-character Extension ID from{' '}
                          <code className="font-mono text-xs text-neutral-300">
                            chrome://extensions
                          </code>
                          .
                        </p>

                        <div className="space-y-2.5 pt-2">
                          <input
                            type="text"
                            value={manualExtId}
                            onChange={(e) => setManualExtId(e.target.value)}
                            placeholder="Chrome Extension ID (32 chars)"
                            aria-label="Chrome Extension ID"
                            className="w-full rounded-xl border border-[#282828] bg-[#111] px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-neutral-600 transition-colors focus:border-[#48de94] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => void onSyncExtension(manualExtId.trim() || undefined)}
                            className="w-full cursor-pointer rounded-xl border border-[#282828] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                          >
                            Sync Session to Extension
                          </button>
                        </div>

                        {extensionSyncStatus === 'synced' && (
                          <div className="flex items-center gap-2 rounded-xl border border-[#48de94]/30 bg-[#48de94]/10 px-3.5 py-2.5 text-xs text-[#7ef0b5]">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#48de94]"
                              aria-hidden="true"
                            />
                            <span>Synced! Switch back to any webpage and start extracting.</span>
                          </div>
                        )}
                        {extensionSyncStatus === 'failed' && (
                          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                            Could not reach the extension directly. Make sure CssBee is installed and check the Extension ID above.
                          </div>
                        )}
                      </div>

                      <div className="border-t border-[#282828] pt-4">
                        <dl className="grid grid-cols-2 gap-4 text-xs">
                          <div>
                            <dt className="text-neutral-500">Bundled files</dt>
                            <dd className="mt-1 font-mono tabular-nums text-neutral-200">
                              {extensionFiles.length} files
                            </dd>
                          </div>
                          <div>
                            <dt className="text-neutral-500">Uncompressed size</dt>
                            <dd className="mt-1 font-mono tabular-nums text-neutral-200">
                              {formatBytes(totalBytes)}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                </section>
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
                      Track your monthly credit balance and inspect the CssBee extension package.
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
                <section className="space-y-6 border-b border-[#282828] px-6 py-8">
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

                  <div className="rounded-xl border border-[#282828] bg-[#111] p-5 space-y-3">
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

                {/* Included Package Files */}
                <section className="space-y-5 border-b border-[#282828] px-6 py-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-lg font-medium tracking-tight text-white">
                        Extension package files
                      </h2>
                      <p className="text-sm text-neutral-400">
                        Showing {filteredFiles.length} of {extensionFiles.length} bundled files ({formatBytes(totalBytes)} uncompressed).
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Filter by file or role..."
                          aria-label="Filter package files"
                          className="w-full rounded-lg border border-[#282828] bg-[#111] py-1.5 pl-9 pr-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#48de94] focus:outline-none sm:w-56"
                        />
                      </div>

                      <div className="flex items-center gap-1 overflow-x-auto rounded-lg border border-[#282828] bg-[#111] p-1">
                        {LAYER_LABELS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setLayer(item.id)}
                            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                              layer === item.id
                                ? 'bg-white/10 text-white'
                                : 'text-neutral-400 hover:text-white'
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-[#282828] bg-[#111]">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-[#282828] bg-white/[0.02] text-xs font-medium text-neutral-400">
                            <th className="px-4 py-3">File path</th>
                            <th className="px-4 py-3">Layer</th>
                            <th className="px-4 py-3">Role in extension</th>
                            <th className="px-4 py-3 text-right">Size</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#282828]">
                          {filteredFiles.length === 0 ? (
                            <tr>
                              <td
                                colSpan={4}
                                className="px-4 py-8 text-center text-sm text-neutral-500"
                              >
                                No package files match your current filter.
                              </td>
                            </tr>
                          ) : (
                            filteredFiles.map((file) => (
                              <tr
                                key={file.path}
                                className="transition-colors hover:bg-white/[0.02]"
                              >
                                <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-neutral-200">
                                  {file.path}
                                </td>
                                <td className="whitespace-nowrap px-4 py-2.5 text-xs capitalize text-neutral-400">
                                  {file.layer}
                                </td>
                                <td className="px-4 py-2.5 text-xs text-neutral-400">
                                  {file.role}
                                </td>
                                <td className="whitespace-nowrap px-4 py-2.5 text-right font-mono text-xs tabular-nums text-neutral-300">
                                  {formatBytes(file.bytes)}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              </>
            )}

            <footer className="mt-auto flex flex-wrap items-center justify-between gap-4 px-6 py-7 text-sm text-neutral-500">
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
