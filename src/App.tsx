import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Loader2 } from 'lucide-react';
import { AuthLoginPage } from './components/AuthLoginPage';
import { DashboardLayout, type ExtensionFile } from './components/DashboardLayout';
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
  isSupabaseConfigured,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from './lib/supabaseClient';

const EXTENSION_FILES: ExtensionFile[] = [
  { path: 'manifest.json', layer: 'runtime', role: 'Manifest V3 definition, CSP sandbox, and web-accessible resources', bytes: 1615 },
  { path: '_locales/en/messages.json', layer: 'runtime', role: 'Extension display name and localized description', bytes: 203 },
  { path: 'background.js', layer: 'runtime', role: 'Service worker managing script injection, tab messaging, and HTTPS asset fetch proxy', bytes: 252258 },
  { path: 'worker-proxy.js', layer: 'runtime', role: 'Content-script Worker proxy bridging page origin and sandboxed worker frame', bytes: 6533 },
  { path: 'worker-proxy.html', layer: 'runtime', role: 'Sandboxed extension page hosting worker threads with wasm/eval CSP', bytes: 40 },
  { path: 'iframe-bridge.js', layer: 'runtime', role: 'All-frames inspector bridge capturing nested iframe elements and styles', bytes: 4737 },
  { path: 'content-runtime/all.iife.js', layer: 'runtime', role: 'Shadow DOM floating inspector, canvas highlight overlay, and results modal UI', bytes: 1210110 },
  { path: 'content-runtime/core-browser.js', layer: 'runtime', role: 'Design Token analyzer, Tailwind converter, tolerance tuner, and asset packager', bytes: 3183628 },
  { path: 'content-runtime/worker-client.js', layer: 'runtime', role: 'DOM/CSSOM snapshot collector and extraction worker RPC client', bytes: 1557985 },
  { path: 'worker/index.js', layer: 'worker', role: 'Primary extraction worker running JSDOM, PostCSS, UA baseline diffing, and LightningCSS', bytes: 13009512 },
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

export default function App() {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(!isSupabaseConfigured);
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

    supabase.auth
      .getSession()
      .then(({ data }) => {
        const current = data.session ?? null;
        setSession(current);
        if (current) {
          void loadAccount(current);
          void pushSessionToExt(current);
        }
      })
      .catch(() => {
        // Proceed to unauthenticated view if initial session check fails
      })
      .finally(() => {
        setAuthChecked(true);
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

  const handleResetPassword = async (email: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setAuthLoading(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      const redirectTo = extensionId
        ? `${window.location.origin}/?ext_id=${encodeURIComponent(extensionId)}`
        : window.location.origin;
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) throw error;
      setAuthNotice('Password reset instructions sent. Check your email inbox.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to send reset email.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleClearAuthMessages = () => {
    setAuthError(null);
    setAuthNotice(null);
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

  const handleSelectPro = async (tier: ProCreditTier) => {
    if (!session) return;
    if (!isApiConfigured) {
      setAuthError('VITE_CSSBEE_API_URL is not configured yet.');
      return;
    }
    setCheckoutLoading(true);
    setAuthError(null);
    try {
      const suffix = extensionId ? `&ext_id=${encodeURIComponent(extensionId)}` : '';
      const checkoutUrl = await createStripeCheckout(session.access_token, {
        tierId: tier.id,
        successUrl: `${window.location.origin}/?checkout=success${suffix}`,
        cancelUrl: `${window.location.origin}/?checkout=cancel${suffix}`,
      });
      window.location.href = checkoutUrl;
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to start Stripe Checkout.');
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
        `${window.location.origin}/${suffix}`
      );
      window.location.href = portalUrl;
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to open Stripe Billing Portal.');
    }
  };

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

  if (isSupabaseConfigured && !authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-300">
        <Loader2 className="h-6 w-6 animate-spin text-[#48de94]" aria-label="Loading CssBee" />
      </div>
    );
  }

  if (!session) {
    return (
      <AuthLoginPage
        authLoading={authLoading}
        authError={authError}
        authNotice={authNotice}
        extensionId={extensionId}
        onSignInEmail={handleSignInEmail}
        onSignUpEmail={handleSignUpEmail}
        onSignInGoogle={handleSignInGoogle}
        onResetPassword={handleResetPassword}
        onClearMessages={handleClearAuthMessages}
      />
    );
  }

  return (
    <DashboardLayout
      session={session}
      account={account}
      accountLoading={accountLoading}
      authError={authError}
      checkoutLoading={checkoutLoading}
      downloading={downloading}
      downloadError={downloadError}
      copiedUrl={copiedUrl}
      extensionId={extensionId}
      extensionSyncStatus={extensionSyncStatus}
      extensionFiles={EXTENSION_FILES}
      totalBytes={totalBytes}
      onDownloadZip={() => void handleDownloadZip()}
      onCopyPath={() => void handleCopyPath()}
      onSignOut={handleSignOut}
      onRefreshAccount={() => loadAccount(session)}
      onSyncExtension={(manualExtId) => pushSessionToExt(session, manualExtId)}
      onSelectPro={(tier) => void handleSelectPro(tier)}
      onManageBilling={() => void handleManageBilling()}
    />
  );
}
