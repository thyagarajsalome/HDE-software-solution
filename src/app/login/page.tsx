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
      ? 'Could not complete sign-in. Please try again.'
      : null;

  const safeNext =
    searchParams?.next && searchParams.next.startsWith('/') && !searchParams.next.startsWith('//')
      ? searchParams.next
      : '/dashboard';

  return (
    <div className="min-h-screen bg-bg-raised text-ink flex flex-col">
      <header className="border-b border-line bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[64px] flex items-center justify-between">
          <Link href="/" aria-label="HDE Software Solutions Home">
            <HDELogo size={32} />
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-muted hover:text-ink transition-colors px-3 py-2 rounded-full hover:bg-bg-sunken"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <AuthForm initialError={initialError} nextPath={safeNext} />
      </main>
    </div>
  );
}
