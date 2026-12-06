'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getSupabaseConfig } from '@/lib/supabase/config';

type AuthMode = 'signin' | 'signup' | 'magic';

interface AuthFormProps {
  initialError?: string | null;
  nextPath?: string;
}

export const AuthForm: React.FC<AuthFormProps> = ({
  initialError = null,
  nextPath = '/dashboard',
}) => {
  const router = useRouter();
  const { isConfigured } = getSupabaseConfig();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(initialError);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg(
        'Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local or Vercel Environment Variables.'
      );
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (mode !== 'magic' && password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }

    setIsLoading(true);

    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (error) {
          setErrorMsg(error.message);
          return;
        }
        router.push(nextPath);
        router.refresh();
      } else if (mode === 'signup') {
        const origin = window.location.origin;
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
          },
        });
        if (error) {
          setErrorMsg(error.message);
          return;
        }
        if (data.session) {
          router.push(nextPath);
          router.refresh();
        } else {
          setInfoMsg(
            'Account created! Check your inbox for a confirmation link to finish signing in.'
          );
        }
      } else {
        const origin = window.location.origin;
        const { error } = await supabase.auth.signInWithOtp({
          email: trimmedEmail,
          options: {
            emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
          },
        });
        if (error) {
          setErrorMsg(error.message);
          return;
        }
        setInfoMsg('Magic link sent! Open the sign-in link sent to your email address.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Configure Supabase environment variables before enabling OAuth login.');
      return;
    }

    const origin = window.location.origin;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });
    if (error) {
      setErrorMsg(error.message);
    }
  };

  return (
    <div className="border border-line bg-bg-raised p-6 sm:p-8 max-w-md w-full mx-auto text-left">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-line">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          [ CLIENT PORTAL // AUTH ]
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-line text-accent">
          {isConfigured ? 'SUPABASE READY' : 'SETUP NEEDED'}
        </span>
      </div>

      <h1 className="font-display uppercase text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-2">
        {mode === 'signin'
          ? 'Sign In To Studio'
          : mode === 'signup'
          ? 'Create Client Account'
          : 'Passwordless Sign In'}
      </h1>
      <p className="font-sans text-xs sm:text-sm text-muted mb-6">
        Access your submitted application blueprints, store new project specifications, and track status updates.
      </p>

      {!isConfigured && (
        <div
          role="status"
          className="mb-6 border border-amber-500/40 bg-bg-sunken p-3.5 font-mono text-[11px] text-ink space-y-1"
        >
          <div className="font-bold uppercase tracking-wider text-amber-500">
            Supabase Env Variables Missing
          </div>
          <p className="text-muted font-sans text-xs leading-relaxed">
            Copy <code>.env.example</code> to <code>.env.local</code> (and add the keys in Vercel Settings) with{' '}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>, then run the SQL in{' '}
            <code>supabase/migrations/</code>.
          </p>
        </div>
      )}

      {/* Mode Switch Tabs */}
      <div
        role="group"
        aria-label="Authentication mode"
        className="grid grid-cols-3 border border-line mb-6"
      >
        {(
          [
            { id: 'signin', label: 'Sign In' },
            { id: 'signup', label: 'Sign Up' },
            { id: 'magic', label: 'Magic Link' },
          ] as { id: AuthMode; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={mode === tab.id}
            onClick={() => {
              setMode(tab.id);
              setErrorMsg(null);
              setInfoMsg(null);
            }}
            className={`min-h-[40px] py-2 font-mono text-[11px] uppercase tracking-[0.12em] border-r last:border-r-0 border-line transition-colors cursor-pointer ${
              mode === tab.id
                ? 'bg-invert-bg text-invert-fg font-semibold'
                : 'bg-bg text-muted hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Status / Error Banner */}
      {errorMsg && (
        <div
          role="alert"
          className="mb-5 border border-rose-500/60 bg-bg-sunken p-3 font-mono text-xs text-rose-500 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {infoMsg && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 border border-emerald-500/50 bg-bg-sunken p-3 font-mono text-xs text-emerald-500 flex items-start gap-2"
        >
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{infoMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {mode === 'signup' && (
          <div>
            <label
              htmlFor="auth-full-name"
              className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
            >
              Full Name
            </label>
            <input
              id="auth-full-name"
              name="name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="w-full min-h-[48px] bg-bg-sunken border border-line-strong/70 text-ink font-mono text-base sm:text-sm p-3 focus:border-ink transition-colors"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="auth-email"
            className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
          >
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="auth-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete={mode === 'magic' ? 'email' : 'username'}
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint={mode === 'magic' ? 'done' : 'next'}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full min-h-[48px] bg-bg-sunken border border-line-strong/70 text-ink font-mono text-base sm:text-sm p-3 focus:border-ink transition-colors"
          />
        </div>

        {mode !== 'magic' && (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="auth-password"
                className="block font-mono text-[11px] uppercase tracking-wider text-muted"
              >
                Password <span aria-hidden="true">*</span>
              </label>
              <span className="font-mono text-[10px] text-faint">Min. 8 chars</span>
            </div>
            <div className="relative flex items-center">
              <input
                id="auth-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                minLength={8}
                enterKeyHint="done"
                required
                aria-describedby="auth-password-visibility-note"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[48px] bg-bg-sunken border border-line-strong/70 text-ink font-mono text-base sm:text-sm p-3 pr-12 focus:border-ink transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <span id="auth-password-visibility-note" className="visually-hidden">
              Warning: showing password displays characters visibly on screen.
            </span>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="btn-sheen w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] py-3 bg-invert-bg text-invert-fg font-mono uppercase text-[11px] tracking-[0.14em] font-semibold hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
        >
          {mode === 'magic' ? (
            <Mail className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Lock className="w-4 h-4" aria-hidden="true" />
          )}
          <span>
            {isLoading
              ? 'Authenticating...'
              : mode === 'signin'
              ? 'Sign In'
              : mode === 'signup'
              ? 'Create Account'
              : 'Send Magic Link'}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-line" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-faint">OR</span>
        <div className="h-px flex-1 bg-line" />
      </div>

      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] py-3 bg-bg text-ink border border-line hover:border-line-strong font-mono uppercase text-[11px] tracking-[0.14em] font-semibold hover:bg-bg-sunken transition-colors cursor-pointer"
      >
        <span>Continue with Google OAuth</span>
        <ArrowUpRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
      </button>

      <div className="pt-5 mt-6 border-t border-line flex items-center justify-between font-mono text-[11px] text-muted">
        <Link href="/" className="hover:text-ink transition-colors">
          &larr; Back to HDE Studio
        </Link>
        <Link href="/#order" className="hover:text-ink transition-colors">
          Guest Order Form &rarr;
        </Link>
      </div>
    </div>
  );
};
