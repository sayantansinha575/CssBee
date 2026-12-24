import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Loader2 } from 'lucide-react';
import { AuthLoginPage } from './components/AuthLoginPage';
import { DashboardLayout } from './components/DashboardLayout';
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

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(!isSupabaseConfigured);
  const [account, setAccount] = useState<CssBeeUserAccount | null>(null);
  const [accountLoading, setAccountLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [extensionId] = useState<string | null>(() => getExtensionIdFromUrl());

  const pushSessionToExt = useCallback(
    async (activeSession: Session | null, targetExtId?: string | null) => {
      const extId = targetExtId || extensionId;
      if (!extId || !activeSession) return;
      await syncSessionToExtension(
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
      onSignOut={handleSignOut}
      onRefreshAccount={() => loadAccount(session)}
      onSelectPro={(tier) => void handleSelectPro(tier)}
      onManageBilling={() => void handleManageBilling()}
    />
  );
}
