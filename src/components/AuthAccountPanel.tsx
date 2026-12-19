import { useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  CheckCircle2,
  CreditCard,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { CssBeeUserAccount } from '../lib/cssbeeApi';
import { isApiConfigured, isSupabaseConfigured } from '../lib/supabaseClient';

interface AuthAccountPanelProps {
  session: Session | null;
  account: CssBeeUserAccount | null;
  accountLoading: boolean;
  authLoading: boolean;
  authError: string | null;
  authNotice: string | null;
  extensionId: string | null;
  extensionSyncStatus: 'idle' | 'synced' | 'failed';
  onSignInEmail: (email: string, password: string) => Promise<void>;
  onSignUpEmail: (email: string, password: string) => Promise<void>;
  onSignInGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onRefreshAccount: () => Promise<void>;
  onSyncExtension: (manualExtId?: string) => Promise<void>;
  onManageBilling: () => void;
  onScrollToPricing: () => void;
}

export function AuthAccountPanel({
  session,
  account,
  accountLoading,
  authLoading,
  authError,
  authNotice,
  extensionId,
  extensionSyncStatus,
  onSignInEmail,
  onSignUpEmail,
  onSignInGoogle,
  onSignOut,
  onRefreshAccount,
  onSyncExtension,
  onManageBilling,
  onScrollToPricing,
}: AuthAccountPanelProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [manualExtId, setManualExtId] = useState(extensionId || '');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    if (mode === 'signin') {
      await onSignInEmail(email.trim(), password);
    } else {
      await onSignUpEmail(email.trim(), password);
    }
  };

  const remaining = account?.creditsBalance ?? 0;
  const allowance = account?.monthlyAllowance ?? 200;
  const progressPct = allowance > 0 ? Math.min(100, Math.round((remaining / allowance) * 100)) : 0;

  return (
    <section id="account" className="border-t border-slate-200 pt-10 space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-slate-900">Account, Credits &amp; Extension Sync</h2>
        <p className="text-sm text-slate-600">
          Sign in to activate your 200 monthly free credits and sync your session directly to the CssBee Chrome extension.
        </p>
      </div>

      {!isSupabaseConfigured || !isApiConfigured ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950 space-y-2">
          <div className="font-semibold">Backend environment variables not configured yet</div>
          <p className="text-amber-900 leading-relaxed">
            Set <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">VITE_SUPABASE_URL</code>,{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">VITE_SUPABASE_ANON_KEY</code>, and{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">VITE_CSSBEE_API_URL</code> (deployed from <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">worker-api/</code>), and run <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">supabase/schema.sql</code> in Supabase SQL Editor.
          </p>
        </div>
      ) : null}

      {!session ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">
                {mode === 'signin' ? 'Sign in to CssBee' : 'Create your free account'}
              </h3>
              <button
                type="button"
                onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
                className="text-xs font-medium text-[#2aa36a] hover:underline"
              >
                {mode === 'signin' ? 'Need an account? Sign up' : 'Already have an account? Sign in'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => void onSignInGoogle()}
              disabled={authLoading || !isSupabaseConfigured}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors"
            >
              <span>Continue with Google</span>
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200" />
              <span className="mx-3 text-xs text-slate-400">or use email</span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700" htmlFor="cssbee-email">
                  Email address
                </label>
                <input
                  id="cssbee-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3bc583] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700" htmlFor="cssbee-password">
                  Password
                </label>
                <input
                  id="cssbee-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3bc583] focus:outline-none"
                />
              </div>

              {authError && (
                <p role="alert" className="text-xs text-red-600">
                  {authError}
                </p>
              )}
              {authNotice && (
                <p className="text-xs text-emerald-700">{authNotice}</p>
              )}

              <button
                type="submit"
                disabled={authLoading || !isSupabaseConfigured}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#48de94] px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-[#3bc583] disabled:opacity-50 transition-colors"
              >
                {authLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>{mode === 'signin' ? 'Sign In' : 'Create Free Account (200 Credits)'}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Server-Verified Credits</span>
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                How Chrome Extension Auth Works
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>1. Sign in or create a free account here (200 monthly credits included).</li>
                <li>2. Open the CssBee extension and click <strong>Sign in</strong> — this page syncs your session automatically.</li>
                <li>3. Credits are verified &amp; deducted atomically on Cloudflare Workers + Supabase Postgres in parallel with extraction.</li>
              </ul>
            </div>

            {extensionId ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-900">
                Extension detected (<span className="font-mono">{extensionId}</span>). Sign in to link automatically.
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs text-slate-500">Signed in as</div>
                <div className="text-sm font-semibold text-slate-900">
                  {account?.email || session.user.email}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${
                    account?.plan === 'pro'
                      ? 'bg-[#48de94]/25 text-emerald-900'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {account?.plan === 'pro' ? 'Pro Plan' : 'Free Plan'}
                </span>
                <button
                  type="button"
                  onClick={() => void onRefreshAccount()}
                  disabled={accountLoading}
                  title="Refresh balance"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${accountLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-slate-600">Monthly Credit Balance</span>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {remaining.toLocaleString()} / {allowance.toLocaleString()} credits
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#48de94] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>1 credit per Element • 2 credits per Full Page</span>
                {account?.periodEnd && (
                  <span>
                    Resets {new Date(account.periodEnd).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>

            {authError && (
              <p role="alert" className="text-xs text-red-600">
                {authError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onScrollToPricing}
                className="inline-flex items-center gap-2 rounded-lg bg-[#48de94] px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-[#3bc583] transition-colors"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{account?.plan === 'pro' ? 'Change Pro Credits' : 'Upgrade to Pro'}</span>
              </button>
              {account?.hasStripeCustomer && (
                <button
                  type="button"
                  onClick={onManageBilling}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  <span>Manage Subscription</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">Sync with Chrome Extension</h3>
            <p className="text-xs leading-relaxed text-slate-600">
              If you opened this page from the CssBee extension, your session syncs automatically. You can also enter your Chrome extension ID from <code className="font-mono">chrome://extensions</code> to push your login manually.
            </p>

            <div className="space-y-2">
              <input
                type="text"
                value={manualExtId}
                onChange={(e) => setManualExtId(e.target.value)}
                placeholder="Chrome Extension ID (32 chars)"
                aria-label="Chrome Extension ID"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#3bc583] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => void onSyncExtension(manualExtId.trim() || undefined)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors"
              >
                Sync Session to Extension
              </button>
            </div>

            {extensionSyncStatus === 'synced' && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>Synced! You can switch back to your webpage and use CssBee.</span>
              </div>
            )}
            {extensionSyncStatus === 'failed' && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                Could not reach extension directly. Make sure CssBee is installed and check the Extension ID above.
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
