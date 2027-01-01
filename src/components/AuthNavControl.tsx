'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { User, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export const AuthNavControl: React.FC<{ mobile?: boolean; onNavigate?: () => void }> = ({
  mobile = false,
  onNavigate,
}) => {
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active) {
        setSignedInEmail(data.user?.email ?? null);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setSignedInEmail(session?.user?.email ?? null);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (mobile) {
    if (signedInEmail) {
      return (
        <div className="space-y-2">
          <Link
            href="/dashboard"
            onClick={onNavigate}
            className="w-full flex items-center justify-center gap-2 rounded-full px-5 py-3 border border-line bg-bg text-ink text-sm font-medium"
          >
            <User className="w-4 h-4 text-accent" aria-hidden="true" />
            <span>Client portal</span>
          </Link>
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-full px-5 py-3 border border-line text-muted hover:text-ink text-sm font-medium cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Log out</span>
            </button>
          </form>
        </div>
      );
    }

    return (
      <Link
        href="/login"
        onClick={onNavigate}
        className="w-full flex items-center justify-center gap-2 rounded-full px-5 py-3 border border-line bg-bg text-ink text-sm font-medium"
      >
        <User className="w-4 h-4 text-muted" aria-hidden="true" />
        <span>Sign in</span>
      </Link>
    );
  }

  if (signedInEmail) {
    return (
      <div className="hidden sm:flex items-center gap-1.5">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full border border-line hover:bg-bg-sunken text-ink text-sm font-medium transition-colors"
        >
          <User className="w-4 h-4 text-accent" aria-hidden="true" />
          <span>Portal</span>
        </Link>
        <form action="/auth/signout" method="post">
          <button
            type="submit"
            aria-label="Log out"
            title="Log out"
            className="w-10 h-10 rounded-full hover:bg-bg-sunken text-muted hover:text-ink flex items-center justify-center transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="hidden sm:inline-flex items-center px-4 h-10 rounded-full border border-line hover:bg-bg-sunken text-accent text-sm font-medium transition-colors"
    >
      Sign in
    </Link>
  );
};
