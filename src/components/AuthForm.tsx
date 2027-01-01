'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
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
            'Account created. Check your inbox for a confirmation link to finish signing in.'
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
        setInfoMsg('Magic link sent. Check your email to sign in.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Configure Supabase environment variables before enabling Google sign-in.');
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
    <div className="rounded-3xl border border-line bg-bg shadow-card p-6 sm:p-9 max-w-md w-full mx-auto text-left">
      <h1 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-ink mb-2">
        {mode === 'signin'
          ? 'Sign in'
          : mode === 'signup'
          ? 'Create account'
          : 'Email sign-in link'}
      </h1>
      <p className="text-sm text-muted mb-6">
        View your saved project requests and submit new ones.
      </p>

      {!isConfigured && (
        <div
          role="status"
          className="mb-6 rounded-2xl border border-warning/40 bg-bg-raised p-4 text-xs text-muted leading-relaxed"
        >
          <p className="font-medium text-warning mb-1">Supabase setup required</p>
          <p>
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to <code>.env.local</code> or Vercel.
          </p>
        </div>
      )}

      {/* Mode Switch Pills */}
      <div
        role="group"
        aria-label="Authentication mode"
        className="grid grid-cols-3 gap-1 p-1 rounded-full bg-bg-sunken mb-6"
      >
        {(
          [
            { id: 'signin', label: 'Sign in' },
            { id: 'signup', label: 'Sign up' },
            { id: 'magic', label: 'Magic link' },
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
            className={`min-h-[38px] rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              mode === tab.id
                ? 'bg-bg text-ink shadow-sm'
                : 'text-muted hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 rounded-2xl border border-danger/40 bg-bg-raised p-3.5 text-sm text-danger flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {infoMsg && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 rounded-2xl border border-success/40 bg-success-soft p-3.5 text-sm text-success flex items-start gap-2"
        >
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{infoMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {mode === 'signup' && (
          <div>
            <label htmlFor="auth-full-name" className="block text-sm font-medium text-ink mb-1.5">
              Full name
            </label>
            <input
              id="auth-full-name"
              name="name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="w-full min-h-[48px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 focus:border-accent transition-colors"
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="block text-sm font-medium text-ink mb-1.5">
            Email address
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
            placeholder="you@company.com"
            className="w-full min-h-[48px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 focus:border-accent transition-colors"
          />
        </div>

        {mode !== 'magic' && (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="auth-password" className="block text-sm font-medium text-ink">
                Password
              </label>
              <span className="text-xs text-muted">At least 8 characters</span>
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
                placeholder="Enter password"
                className="w-full min-h-[48px] rounded-xl bg-bg border border-line-strong text-ink text-base sm:text-sm px-3.5 py-2.5 pr-12 focus:border-accent transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1.5 w-9 h-9 rounded-full flex items-center justify-center text-muted hover:text-ink hover:bg-bg-sunken cursor-pointer"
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
          className="w-full h-12 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm sm:text-base font-medium transition-colors shadow-sm active:scale-[0.98] cursor-pointer disabled:opacity-60"
        >
          {isLoading
            ? 'Please wait...'
            : mode === 'signin'
            ? 'Sign in'
            : mode === 'signup'
            ? 'Create account'
            : 'Send magic link'}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-line" />
        <span className="text-xs text-muted">or</span>
        <div className="h-px flex-1 bg-line" />
      </div>

      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="w-full h-12 rounded-full border border-line hover:border-line-strong bg-bg hover:bg-bg-sunken text-ink text-sm font-medium transition-colors cursor-pointer"
      >
        Continue with Google
      </button>

      <div className="pt-5 mt-6 border-t border-line flex items-center justify-between text-sm text-muted">
        <Link href="/" className="hover:text-ink transition-colors">
          &larr; Home
        </Link>
        <Link href="/#order" className="text-accent hover:underline">
          Guest request form
        </Link>
      </div>
    </div>
  );
};
