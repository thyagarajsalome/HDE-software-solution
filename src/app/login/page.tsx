import React from 'react';
import { AuthForm } from '@/components/AuthForm';
import { HDELogo } from '@/components/HDELogo';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

interface LoginPageProps {
  searchParams?: {
    error?: string;
    next?: string;
    setup?: string;
  };
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  const initialError =
    searchParams?.error === 'auth_callback_failed'
      ? 'Could not complete authentication callback. Please try signing in again.'
      : null;

  const safeNext =
    searchParams?.next && searchParams.next.startsWith('/') && !searchParams.next.startsWith('//')
      ? searchParams.next
      : '/dashboard';

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <header className="border-b border-line bg-bg/90">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[72px] flex items-center justify-between border-x border-line">
          <Link href="/" aria-label="HDE Software Studio Home">
            <HDELogo size={36} />
          </Link>
          <Link
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors"
          >
            &larr; Studio Home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12 max-w-[1440px] w-full mx-auto border-x border-line">
        <AuthForm initialError={initialError} nextPath={safeNext} />
      </main>
    </div>
  );
}
