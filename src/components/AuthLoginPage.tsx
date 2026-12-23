import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabaseClient';

interface AuthLoginPageProps {
  authLoading: boolean;
  authError: string | null;
  authNotice: string | null;
  extensionId: string | null;
  onSignInEmail: (email: string, password: string) => Promise<void>;
  onSignUpEmail: (email: string, password: string) => Promise<void>;
  onSignInGoogle: () => Promise<void>;
  onResetPassword: (email: string) => Promise<void>;
  onClearMessages: () => void;
}

interface ShowcaseItem {
  src: string;
  aspect: string;
  label: string;
}

const SHOWCASE_COL_1: ShowcaseItem[] = [
  {
    src: '/src/assets/images/showcase_saas_analytics_1798034060269.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Analytics Dashboard',
  },
  {
    src: '/src/assets/images/showcase_editorial_hero_1798034058764.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Editorial Hero',
  },
  {
    src: '/src/assets/images/showcase_design_tokens_1798034061869.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Design Tokens',
  },
  {
    src: '/src/assets/images/showcase_pricing_grid_1798034060337.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Pricing Grid',
  },
];

const SHOWCASE_COL_2: ShowcaseItem[] = [
  {
    src: '/src/assets/images/showcase_mobile_fintech_1798034061811.jpg',
    aspect: 'aspect-[3/4]',
    label: 'Mobile Finance',
  },
  {
    src: '/src/assets/images/showcase_mobile_commerce_1798034060752.jpg',
    aspect: 'aspect-[3/4]',
    label: 'Mobile Commerce',
  },
  {
    src: '/src/assets/images/showcase_mobile_fintech_1798034061811.jpg',
    aspect: 'aspect-[3/4]',
    label: 'Account Overview',
  },
];

const SHOWCASE_COL_3: ShowcaseItem[] = [
  {
    src: '/src/assets/images/showcase_pricing_grid_1798034060337.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Plan Comparison',
  },
  {
    src: '/src/assets/images/showcase_design_tokens_1798034061869.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Color System',
  },
  {
    src: '/src/assets/images/showcase_saas_analytics_1798034060269.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Revenue View',
  },
  {
    src: '/src/assets/images/showcase_editorial_hero_1798034058764.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Architecture Layout',
  },
];

const SHOWCASE_COL_4: ShowcaseItem[] = [
  {
    src: '/src/assets/images/showcase_editorial_hero_1798034058764.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Landing Showcase',
  },
  {
    src: '/src/assets/images/showcase_pricing_grid_1798034060337.jpg',
    aspect: 'aspect-[16/9]',
    label: 'SaaS Tiers',
  },
  {
    src: '/src/assets/images/showcase_design_tokens_1798034061869.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Tailwind Tokens',
  },
  {
    src: '/src/assets/images/showcase_saas_analytics_1798034060269.jpg',
    aspect: 'aspect-[16/9]',
    label: 'Product Metrics',
  },
];

const SHOWCASE_COL_5: ShowcaseItem[] = [
  {
    src: '/src/assets/images/showcase_mobile_commerce_1798034060752.jpg',
    aspect: 'aspect-[3/4]',
    label: 'Product Detail',
  },
  {
    src: '/src/assets/images/showcase_mobile_fintech_1798034061811.jpg',
    aspect: 'aspect-[3/4]',
    label: 'Wallet View',
  },
  {
    src: '/src/assets/images/showcase_mobile_commerce_1798034060752.jpg',
    aspect: 'aspect-[3/4]',
    label: 'Headphones Store',
  },
];

function ShowcaseTile({ item }: { item: ShowcaseItem }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={`mb-[clamp(10px,1.5vmin,20px)] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#191919] shadow-lg ${item.aspect}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-neutral-900 via-[#151c18] to-neutral-950 p-5">
          <div className="h-2 w-12 rounded-full bg-[#48de94]/40" />
          <div className="space-y-2">
            <div className="h-3 w-3/4 rounded bg-white/10" />
            <div className="h-2 w-1/2 rounded bg-white/5" />
          </div>
        </div>
      ) : (
        <img
          src={item.src}
          alt={item.label}
          draggable={false}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </figure>
  );
}

function ShowcaseColumn({
  items,
  widthClass,
  animClass,
}: {
  items: ShowcaseItem[];
  widthClass: string;
  animClass: string;
}) {
  return (
    <div className={`h-full overflow-hidden ${widthClass}`}>
      <div className={`flex flex-col will-change-transform ${animClass}`}>
        {items.map((item, idx) => (
          <ShowcaseTile key={`a-${idx}-${item.label}`} item={item} />
        ))}
        {items.map((item, idx) => (
          <ShowcaseTile key={`b-${idx}-${item.label}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function AuthLoginPage({
  authLoading,
  authError,
  authNotice,
  extensionId,
  onSignInEmail,
  onSignUpEmail,
  onSignInGoogle,
  onResetPassword,
  onClearMessages,
}: AuthLoginPageProps) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const switchMode = (next: 'signin' | 'signup' | 'forgot') => {
    setMode(next);
    onClearMessages();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    if (mode === 'forgot') {
      await onResetPassword(trimmed);
      return;
    }
    if (!password) return;
    if (mode === 'signin') {
      await onSignInEmail(trimmed, password);
    } else {
      await onSignUpEmail(trimmed, password);
    }
  };

  const heading =
    mode === 'signin'
      ? 'Welcome back'
      : mode === 'signup'
      ? 'Create your account'
      : 'Reset your password';

  const subtitle =
    mode === 'signin'
      ? 'Extract clean HTML, CSS & Tailwind from any website.'
      : mode === 'signup'
      ? 'Start free with 200 monthly credits included.'
      : 'Enter your email and we will send a password reset link.';

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-neutral-950 text-white lg:h-screen lg:min-h-0 lg:overflow-y-hidden">
      <div className="relative flex w-full flex-col lg:h-full lg:flex-row">
        {/* Left Auth Form Panel */}
        <section className="relative z-20 w-full bg-neutral-950 lg:h-full lg:w-[460px] lg:shrink-0 lg:overflow-y-auto lg:overscroll-contain xl:w-[500px]">
          <div className="flex min-h-screen w-full items-center justify-center px-6 py-16 lg:min-h-full lg:py-8">
            <div className="flex w-full max-w-sm flex-col items-center">
              {/* Brand Mark */}
              <div
                className="auth-item-in flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-[#48de94] shadow-sm"
                style={{ animationDelay: '0ms' }}
              >
                <img
                  src="/cssbee-icon.png"
                  alt="CssBee"
                  width={56}
                  height={56}
                  className="h-14 w-14 object-cover"
                  decoding="async"
                />
              </div>

              {/* Heading */}
              <div
                className="auth-item-in mt-7 w-full text-center"
                style={{ animationDelay: '60ms' }}
              >
                <h1 className="text-[28px] font-medium leading-9 tracking-[-0.4px] text-white [text-wrap:balance]">
                  {heading}
                </h1>
                <p className="mt-3 text-sm leading-5 text-neutral-400">{subtitle}</p>
              </div>

              {!isSupabaseConfigured ? (
                <div
                  role="alert"
                  className="auth-item-in mt-6 flex w-full items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200"
                  style={{ animationDelay: '100ms' }}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>
                    Supabase credentials are not configured. Set{' '}
                    <code className="font-mono text-amber-100">VITE_SUPABASE_URL</code> and{' '}
                    <code className="font-mono text-amber-100">VITE_SUPABASE_ANON_KEY</code> to enable sign-in.
                  </span>
                </div>
              ) : null}

              {mode !== 'forgot' && (
                <>
                  {/* Google Sign-in */}
                  <div
                    className="auth-item-in mt-7 w-full"
                    style={{ animationDelay: '120ms' }}
                  >
                    <button
                      type="button"
                      aria-label="Continue with Google"
                      disabled={authLoading || !isSupabaseConfigured}
                      onClick={() => void onSignInGoogle()}
                      className="inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-neutral-800 bg-transparent px-4 text-sm font-medium text-white outline-2 outline-solid outline-transparent outline-offset-2 transition-colors duration-150 ease-in-out hover:border-neutral-600 hover:bg-neutral-900 focus-visible:outline-[#48de94] disabled:pointer-events-none disabled:opacity-50"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="h-5 w-5 shrink-0">
                        <path
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          fill="#34A853"
                        />
                        <path
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                          fill="#EA4335"
                        />
                      </svg>
                      <span>Continue with Google</span>
                    </button>
                  </div>

                  {/* Divider */}
                  <div
                    className="auth-item-in w-full"
                    style={{ animationDelay: '160ms' }}
                  >
                    <div className="my-4 flex w-full items-center gap-4">
                      <span className="h-px flex-1 bg-neutral-800" />
                      <span className="text-xs uppercase tracking-[-0.2px] text-neutral-500">or</span>
                      <span className="h-px flex-1 bg-neutral-800" />
                    </div>
                  </div>
                </>
              )}

              {/* Email Form */}
              <form
                onSubmit={(e) => void handleSubmit(e)}
                className={`auth-item-in flex w-full flex-col gap-4 ${mode === 'forgot' ? 'mt-7' : ''}`}
                style={{ animationDelay: '200ms' }}
              >
                <div className="w-full">
                  <label
                    htmlFor="cssbee-auth-email"
                    className="mb-2 flex select-none items-center text-sm font-medium leading-5 text-neutral-200"
                  >
                    Email
                  </label>
                  <input
                    id="cssbee-auth-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="username"
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-12 w-full rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-1 text-sm text-white outline-2 outline-solid outline-transparent outline-offset-2 transition-all duration-150 ease-in-out placeholder:text-neutral-500 selection:bg-[#48de94] selection:text-[#0b1e14] hover:border-white/25 focus-visible:border-[#48de94] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>

                {mode !== 'forgot' && (
                  <div className="w-full">
                    <label
                      htmlFor="cssbee-auth-password"
                      className="mb-2 flex select-none items-center text-sm font-medium leading-5 text-neutral-200"
                    >
                      Password
                    </label>
                    <input
                      id="cssbee-auth-password"
                      name="password"
                      type="password"
                      required
                      minLength={6}
                      autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === 'signin' ? 'Your password' : 'Minimum 6 characters'}
                      className="h-12 w-full rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-1 text-sm text-white outline-2 outline-solid outline-transparent outline-offset-2 transition-all duration-150 ease-in-out placeholder:text-neutral-500 selection:bg-[#48de94] selection:text-[#0b1e14] hover:border-white/25 focus-visible:border-[#48de94] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                    />
                    {mode === 'signin' && (
                      <div className="mt-2 text-right">
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="inline-flex h-auto cursor-pointer items-center justify-center whitespace-nowrap rounded-lg text-sm font-normal text-neutral-400 underline-offset-4 outline-2 outline-solid outline-transparent outline-offset-2 transition-colors duration-150 ease-in-out hover:text-neutral-200 hover:underline focus-visible:outline-[#48de94]"
                        >
                          Forgot password?
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {authError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
                    <span>{authError}</span>
                  </div>
                )}

                {authNotice && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#48de94]/30 bg-[#48de94]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#b7f5d5]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#48de94]" aria-hidden="true" />
                    <span>{authNotice}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authLoading || !isSupabaseConfigured}
                  className="mt-2 inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#48de94] px-4 text-sm font-medium text-[#0b1e14] outline-2 outline-solid outline-transparent outline-offset-2 transition-colors duration-150 ease-in-out hover:bg-[#3bc583] active:bg-[#30ad73] focus-visible:outline-[#48de94] disabled:pointer-events-none disabled:opacity-50"
                >
                  {authLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  <span>
                    {mode === 'signin'
                      ? 'Log in'
                      : mode === 'signup'
                      ? 'Sign up'
                      : 'Send reset link'}
                  </span>
                </button>
              </form>

              {/* Mode Switch */}
              <p
                className="auth-item-in mt-6 text-center text-sm leading-5 text-neutral-400"
                style={{ animationDelay: '240ms' }}
              >
                {mode === 'signin' ? (
                  <>
                    Don&apos;t have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="cursor-pointer rounded-lg font-medium text-[#48de94] underline-offset-4 outline-2 outline-solid outline-transparent outline-offset-2 transition-colors duration-150 hover:underline focus-visible:outline-[#48de94]"
                    >
                      Sign up
                    </button>
                  </>
                ) : (
                  <>
                    {mode === 'signup' ? 'Already have an account? ' : 'Remembered your password? '}
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className="cursor-pointer rounded-lg font-medium text-[#48de94] underline-offset-4 outline-2 outline-solid outline-transparent outline-offset-2 transition-colors duration-150 hover:underline focus-visible:outline-[#48de94]"
                    >
                      Log in
                    </button>
                  </>
                )}
              </p>

              {extensionId ? (
                <p
                  className="auth-item-in mt-4 text-center text-xs text-neutral-500"
                  style={{ animationDelay: '260ms' }}
                >
                  CssBee Chrome extension detected · syncs automatically after sign-in.
                </p>
              ) : null}

              <footer
                className="auth-item-in mt-10 text-center text-xs text-neutral-500"
                style={{ animationDelay: '280ms' }}
              >
                <span>CssBee</span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <a
                  href="https://booterlabs.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-neutral-300 hover:underline"
                >
                  Made by Booter Labs
                </a>
              </footer>
            </div>
          </div>
        </section>

        {/* Right Angled Masonry Showcase */}
        <section
          aria-hidden="true"
          className="relative hidden flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_140px)] lg:block"
        >
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-neutral-950">
            <div className="absolute left-1/2 top-1/2 flex h-[clamp(950px,calc(28vw+100vh+40px),2200px)] -translate-x-1/2 -translate-y-1/2 rotate-[26deg] gap-[clamp(10px,1.5vmin,20px)]">
              <ShowcaseColumn
                items={SHOWCASE_COL_1}
                widthClass="w-[clamp(240px,38vmin,500px)]"
                animClass="masonry-up"
              />
              <ShowcaseColumn
                items={SHOWCASE_COL_2}
                widthClass="w-[clamp(120px,17vmin,220px)]"
                animClass="masonry-down"
              />
              <ShowcaseColumn
                items={SHOWCASE_COL_3}
                widthClass="w-[clamp(240px,38vmin,500px)]"
                animClass="masonry-up-slow"
              />
              <ShowcaseColumn
                items={SHOWCASE_COL_4}
                widthClass="w-[clamp(240px,38vmin,500px)]"
                animClass="masonry-down"
              />
              <ShowcaseColumn
                items={SHOWCASE_COL_5}
                widthClass="w-[clamp(120px,17vmin,220px)]"
                animClass="masonry-up"
              />
            </div>
            <div className="absolute inset-0 bg-neutral-950/15" />
          </div>
        </section>
      </div>
    </div>
  );
}
