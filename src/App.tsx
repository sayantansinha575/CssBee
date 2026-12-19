import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Check, Copy, Download, Loader2, Search } from 'lucide-react';
import { AuthAccountPanel } from './components/AuthAccountPanel';
import { PricingSection } from './components/PricingSection';
import {
  createStripeCheckout,
  createStripePortal,
  fetchMe,
  type CssBeeUserAccount,
} from './lib/cssbeeApi';
import {
  getExtensionIdFromUrl,
  signOutExtension,
  syncSessionToExtension,
} from './lib/extensionBridge';
import type { ProCreditTier } from './lib/plans';
import {
  CSSBEE_API_URL,
  getSupabaseClient,
  isApiConfigured,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from './lib/supabaseClient';

type LayerCategory = 'all' | 'runtime' | 'worker' | 'preview' | 'assets';

interface ExtensionFile {
  path: string;
  layer: Exclude<LayerCategory, 'all'>;
  role: string;
  bytes: number;
}

const EXTENSION_FILES: ExtensionFile[] = [
  { path: 'manifest.json', layer: 'runtime', role: 'Manifest V3 definition, CSP sandbox, and web-accessible resources', bytes: 1562 },
  { path: '_locales/en/messages.json', layer: 'runtime', role: 'Extension display name and localized description', bytes: 203 },
  { path: 'background.js', layer: 'runtime', role: 'Service worker managing script injection, tab messaging, and HTTPS asset fetch proxy', bytes: 252251 },
  { path: 'worker-proxy.js', layer: 'runtime', role: 'Content-script Worker proxy bridging page origin and sandboxed worker frame', bytes: 6533 },
  { path: 'worker-proxy.html', layer: 'runtime', role: 'Sandboxed extension page hosting worker threads with wasm/eval CSP', bytes: 40 },
  { path: 'iframe-bridge.js', layer: 'runtime', role: 'All-frames inspector bridge capturing nested iframe elements and styles', bytes: 4737 },
  { path: 'content-runtime/all.iife.js', layer: 'runtime', role: 'Shadow DOM floating inspector, canvas highlight overlay, and results modal UI', bytes: 1210104 },
  { path: 'content-runtime/core-browser.js', layer: 'runtime', role: 'Design Token analyzer, Tailwind converter, tolerance tuner, and asset packager', bytes: 3183628 },
  { path: 'content-runtime/worker-client.js', layer: 'runtime', role: 'DOM/CSSOM snapshot collector and extraction worker RPC client', bytes: 1556567 },
  { path: 'worker/index.js', layer: 'worker', role: 'Primary extraction worker running JSDOM, PostCSS, UA baseline diffing, and LightningCSS', bytes: 13006358 },
  { path: 'worker/rerun.js', layer: 'worker', role: 'Incremental design-system worker re-applying tolerance and color/font replacements', bytes: 718115 },
  { path: 'worker/lightningcss_node.wasm', layer: 'worker', role: 'LightningCSS v1.30.2 WebAssembly CSS parser, normalizer, and minifier', bytes: 15217311 },
  { path: 'iframe-preview/index.html', layer: 'preview', role: 'Sandpack live preview and code viewer host document', bytes: 418 },
  { path: 'iframe-preview/assets/index-9FbvqJTa.css', layer: 'preview', role: 'Preview modal stylesheet', bytes: 6084 },
  { path: 'iframe-preview/assets/index-DC_3gq_d.js', layer: 'preview', role: 'Preview controller with dark mode, viewport switching, and live inspection', bytes: 2024537 },
  { path: 'iframe-preview/assets/index-gRrtaB-q.js', layer: 'preview', role: 'Sandpack runtime evaluator', bytes: 162831 },
  { path: 'iframe-preview/assets/base-80a1f760-tGOzhS3x.js', layer: 'preview', role: 'Shared preview frame base adapter', bytes: 619 },
  { path: 'iframe-preview/assets/consoleHook-59e792cb-oLaprfLr.js', layer: 'preview', role: 'Preview console capture hook', bytes: 19697 },
  { path: 'iframe-preview/assets/index-599aeaf7-CBvzeley.js', layer: 'preview', role: 'Static HTML/CSS preview renderer', bytes: 144445 },
  { path: 'iframe-preview/assets/index-CuJbcbsk.js', layer: 'preview', role: 'Node-style preview runtime bundle', bytes: 27651 },
  { path: 'icon-128.png', layer: 'assets', role: 'Toolbar extension icon (128x128)', bytes: 20060 },
  { path: 'onboarding-dialog.png', layer: 'assets', role: 'First-run guide preview graphic', bytes: 9187 },
  { path: 'content-runtime/ui-light.png', layer: 'assets', role: 'Light theme appearance selector thumbnail', bytes: 436 },
  { path: 'content-runtime/ui-dark.png', layer: 'assets', role: 'Dark theme appearance selector thumbnail', bytes: 423 },
  { path: 'content-runtime/ui-system.png', layer: 'assets', role: 'System theme appearance selector thumbnail', bytes: 626 },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

const LAYER_LABELS: { id: LayerCategory; label: string }[] = [
  { id: 'all', label: 'All files' },
  { id: 'runtime', label: 'Extension & UI' },
  { id: 'worker', label: 'Workers & WASM' },
  { id: 'preview', label: 'Sandpack Preview' },
  { id: 'assets', label: 'Icons & Previews' },
];

export default function App() {
  const [layer, setLayer] = useState<LayerCategory>('all');
  const [query, setQuery] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const [session, setSession] = useState<Session | null>(null);
  const [account, setAccount] = useState<CssBeeUserAccount | null>(null);
  const [accountLoading, setAccountLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [extensionId] = useState<string | null>(() => getExtensionIdFromUrl());
  const [extensionSyncStatus, setExtensionSyncStatus] = useState<'idle' | 'synced' | 'failed'>('idle');

  const pushSessionToExt = useCallback(
    async (activeSession: Session | null, targetExtId?: string | null) => {
      const extId = targetExtId || extensionId;
      if (!extId || !activeSession) return;
      const res = await syncSessionToExtension(
        extId,
        {
          access_token: activeSession.access_token,
          refresh_token: activeSession.refresh_token,
          expires_at: activeSession.expires_at,
          user: {
            id: activeSession.user.id,
            email: activeSession.user.email,
          },
        },
        {
          apiBaseUrl: CSSBEE_API_URL,
          appBaseUrl: window.location.origin,
          supabaseUrl: SUPABASE_URL,
          supabaseAnonKey: SUPABASE_ANON_KEY,
        }
      );
      setExtensionSyncStatus(res.ok ? 'synced' : 'failed');
    },
    [extensionId]
  );

  const loadAccount = useCallback(async (activeSession: Session | null) => {
    if (!activeSession || !isApiConfigured) {
      setAccount(null);
      return;
    }
    setAccountLoading(true);
    try {
      const data = await fetchMe(activeSession.access_token);
      setAccount(data);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to fetch credit balance.');
    } finally {
      setAccountLoading(false);
    }
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      const current = data.session ?? null;
      setSession(current);
      if (current) {
        void loadAccount(current);
        void pushSessionToExt(current);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
      if (nextSession) {
        void loadAccount(nextSession);
        void pushSessionToExt(nextSession);
      } else {
        setAccount(null);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [loadAccount, pushSessionToExt]);

  const handleSignInEmail = async (email: string, password: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setAuthLoading(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignUpEmail = async (email: string, password: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setAuthLoading(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin + window.location.search },
      });
      if (error) throw error;
      if (!data.session) {
        setAuthNotice('Check your inbox to confirm your email, then sign in.');
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-up failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignInGoogle = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setAuthLoading(true);
    setAuthError(null);
    try {
      const redirectTo = extensionId
        ? `${window.location.origin}/?ext_id=${encodeURIComponent(extensionId)}`
        : window.location.origin;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo },
      });
      if (error) throw error;
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    if (extensionId) {
      await signOutExtension(extensionId);
    }
    setAccount(null);
    setExtensionSyncStatus('idle');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPro = async (tier: ProCreditTier) => {
    if (!session) {
      setAuthNotice('Sign in or create a free account first to upgrade to Pro.');
      scrollToSection('account');
      return;
    }
    if (!isApiConfigured) {
      setAuthError('VITE_CSSBEE_API_URL is not configured yet.');
      scrollToSection('account');
      return;
    }
    setCheckoutLoading(true);
    setAuthError(null);
    try {
      const suffix = extensionId ? `&ext_id=${encodeURIComponent(extensionId)}` : '';
      const checkoutUrl = await createStripeCheckout(session.access_token, {
        tierId: tier.id,
        successUrl: `${window.location.origin}/?checkout=success${suffix}#account`,
        cancelUrl: `${window.location.origin}/?checkout=cancel${suffix}#pricing`,
      });
      window.location.href = checkoutUrl;
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to start Stripe Checkout.');
      scrollToSection('account');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleManageBilling = async () => {
    if (!session || !isApiConfigured) return;
    setAuthError(null);
    try {
      const suffix = extensionId ? `?ext_id=${encodeURIComponent(extensionId)}` : '';
      const portalUrl = await createStripePortal(
        session.access_token,
        `${window.location.origin}/${suffix}#account`
      );
      window.location.href = portalUrl;
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to open Stripe Billing Portal.');
      scrollToSection('account');
    }
  };

  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXTENSION_FILES.filter((file) => {
      if (layer !== 'all' && file.layer !== layer) return false;
      if (!q) return true;
      return file.path.toLowerCase().includes(q) || file.role.toLowerCase().includes(q);
    });
  }, [layer, query]);

  const totalBytes = useMemo(
    () => EXTENSION_FILES.reduce((acc, item) => acc + item.bytes, 0),
    []
  );

  const handleDownloadZip = async () => {
    if (downloading) return;
    setDownloading(true);
    setDownloadError(null);
    try {
      const response = await fetch('/extractcss-extension.zip', {
        credentials: 'same-origin',
      });
      if (!response.ok) {
        throw new Error(`Download failed with status ${response.status}`);
      }
      const buffer = await response.arrayBuffer();
      const header = new Uint8Array(buffer.slice(0, 4));
      const isZip =
        header[0] === 0x50 &&
        header[1] === 0x4b &&
        header[2] === 0x03 &&
        header[3] === 0x04;
      if (!isZip) {
        throw new Error(
          'Received non-ZIP content from the preview proxy. Open the preview in its own tab or load the workspace extension/ folder directly.'
        );
      }
      const blob = new Blob([buffer], { type: 'application/zip' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'cssbee-extension.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    } catch (err) {
      setDownloadError(
        err instanceof Error ? err.message : 'Unable to download ZIP archive.'
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyPath = async () => {
    try {
      await navigator.clipboard.writeText('chrome://extensions');
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Clipboard may be restricted in non-focused iframes
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#overview"
            className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            <img src="/cssbee-icon.png" alt="CssBee" className="h-7 w-7 rounded-md" />
            <span>CssBee Extension</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#overview" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Overview
            </a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Pricing
            </a>
            <a href="#account" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              {session ? `Account (${account?.creditsBalance ?? '...'} cr)` : 'Sign In'}
            </a>
            <a href="#install" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Install Steps
            </a>
            <a href="#files" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Package Files
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-lg bg-[#48de94] px-4 py-2 text-sm font-medium text-slate-950 hover:bg-[#3bc583] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3bc583]"
            >
              {downloading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{downloading ? 'Preparing ZIP...' : 'Download ZIP'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        <section id="overview" className="grid gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Chrome Manifest V3</span>
                <span aria-hidden="true">·</span>
                <span>Version 1.47.0</span>
                <span aria-hidden="true">·</span>
                <a
                  href="https://booterlabs.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-800 hover:underline"
                >
                  Made by Booter Labs
                </a>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                Ready-to-load CssBee Chrome extension package
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                CssBee inspects any webpage element and extracts clean HTML, CSS, or Tailwind CSS with live design token tuning, powered by <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-800">lightningcss-wasm</code>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadZip}
                disabled={downloading}
                className="inline-flex items-center gap-2 rounded-lg bg-[#48de94] px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-[#3bc583] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                {downloading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {downloading
                    ? 'Preparing ZIP...'
                    : 'Download Unpacked ZIP (7.48 MB)'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleCopyPath}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                {copiedUrl ? (
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copiedUrl ? 'Copied chrome://extensions' : 'Copy chrome://extensions'}</span>
              </button>
            </div>
            {downloadError && (
              <p role="alert" className="text-sm text-red-700">
                {downloadError}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-slate-900">Package summary</h2>
              <dl className="divide-y divide-slate-100 text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-600">Unpacked workspace path</dt>
                  <dd className="font-mono text-xs text-slate-900">/extension</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-600">Total bundled files</dt>
                  <dd className="font-mono tabular-nums text-slate-900">{EXTENSION_FILES.length}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-600">Uncompressed payload</dt>
                  <dd className="font-mono tabular-nums text-slate-900">{formatBytes(totalBytes)}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-600">Compressed ZIP download</dt>
                  <dd className="font-mono tabular-nums text-slate-900">7.48 MB</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-600">Publisher</dt>
                  <dd className="text-slate-900">
                    <a
                      href="https://booterlabs.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Booter Labs
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <p className="mt-4 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
              Retains Element and Page capture, Tailwind and CSS (Raw) output, Save, Code View, Preview Reload, Copy HTML, Copy CSS, and live Design Token tuning.
            </p>
          </div>
        </section>

        <PricingSection
          isSignedIn={Boolean(session)}
          currentPlan={account?.plan}
          hasStripeCustomer={account?.hasStripeCustomer}
          checkoutLoading={checkoutLoading}
          onSelectFree={() => scrollToSection('account')}
          onSelectPro={(tier) => void handleSelectPro(tier)}
          onManageBilling={() => void handleManageBilling()}
        />

        <AuthAccountPanel
          session={session}
          account={account}
          accountLoading={accountLoading}
          authLoading={authLoading}
          authError={authError}
          authNotice={authNotice}
          extensionId={extensionId}
          extensionSyncStatus={extensionSyncStatus}
          onSignInEmail={handleSignInEmail}
          onSignUpEmail={handleSignUpEmail}
          onSignInGoogle={handleSignInGoogle}
          onSignOut={handleSignOut}
          onRefreshAccount={() => loadAccount(session)}
          onSyncExtension={(manualExtId) => pushSessionToExt(session, manualExtId)}
          onManageBilling={() => void handleManageBilling()}
          onScrollToPricing={() => scrollToSection('pricing')}
        />

        <section id="install" className="border-t border-slate-200 pt-10 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-slate-900">Load in Chrome (Developer Mode)</h2>
            <p className="text-sm text-slate-600">
              Load directly from the workspace <code className="font-mono text-xs">/extension</code> folder or extract the downloaded ZIP archive first.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="font-mono text-xs font-medium text-[#3bc583]">01</div>
              <h3 className="text-sm font-semibold text-slate-900">Extract or locate folder</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Unzip <code className="font-mono text-xs">cssbee-extension.zip</code> to a permanent folder, or point Chrome straight to the <code className="font-mono text-xs">extension/</code> directory.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="font-mono text-xs font-medium text-[#3bc583]">02</div>
              <h3 className="text-sm font-semibold text-slate-900">Enable Developer mode</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Open <code className="font-mono text-xs">chrome://extensions</code> in Chrome and switch on the Developer mode toggle in the top-right corner.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="font-mono text-xs font-medium text-[#3bc583]">03</div>
              <h3 className="text-sm font-semibold text-slate-900">Click Load unpacked</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Select the folder containing <code className="font-mono text-xs">manifest.json</code>, pin CssBee to your toolbar, and click it on any HTTP or HTTPS webpage.
              </p>
            </div>
          </div>
        </section>

        <section id="files" className="border-t border-slate-200 pt-10 space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Included package files</h2>
              <p className="text-sm text-slate-600">
                Showing {filteredFiles.length} of {EXTENSION_FILES.length} files inside <code className="font-mono text-xs">extension/</code>.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by file or role..."
                  aria-label="Filter package files"
                  className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3bc583] focus:outline-none sm:w-56"
                />
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 overflow-x-auto">
                {LAYER_LABELS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLayer(item.id)}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      layer === item.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                    <th className="px-4 py-3">File path</th>
                    <th className="px-4 py-3">Layer</th>
                    <th className="px-4 py-3">Role in extension</th>
                    <th className="px-4 py-3 text-right">Size</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredFiles.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-sm text-slate-500">
                        No package files match your current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredFiles.map((file) => (
                      <tr key={file.path} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-4 py-2.5 font-mono text-xs text-slate-900 whitespace-nowrap">
                          {file.path}
                        </td>
                        <td className="px-4 py-2.5 text-xs text-slate-600 capitalize whitespace-nowrap">
                          {file.layer}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">{file.role}</td>
                        <td className="px-4 py-2.5 text-right font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap">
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

        <section id="pipeline" className="border-t border-slate-200 pt-10 space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">How the design pipeline connects</h2>
          <div className="grid gap-6 md:grid-cols-2 text-sm leading-relaxed text-slate-600">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <h3 className="font-semibold text-slate-900">Exact CSSOM &amp; WASM Normalization</h3>
              <p>
                <code className="font-mono text-xs">worker-client.js</code> collects accessible and cross-origin stylesheets plus <code className="font-mono text-xs">iframe-bridge.js</code> subframes, feeding a full DOM snapshot into <code className="font-mono text-xs">worker/index.js</code>. Inside the sandboxed worker frame, PostCSS and <code className="font-mono text-xs">lightningcss_node.wasm</code> normalize cascade rules, custom properties, and user-agent defaults.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <h3 className="font-semibold text-slate-900">Tailwind &amp; Live Design Token Tuning</h3>
              <p>
                After initial extraction produces <code className="font-mono text-xs">rerunCache</code>, <code className="font-mono text-xs">core-browser.js</code> extracts colors, typography, spacing, shadows, and radii tokens while <code className="font-mono text-xs">worker/rerun.js</code> recalculates Tailwind utility matches live whenever tolerances or token swaps change.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
