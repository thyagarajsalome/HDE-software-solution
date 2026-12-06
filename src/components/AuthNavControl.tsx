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
        <div className="space-y-2 pt-2">
          <Link
            href="/dashboard"
            onClick={onNavigate}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-line bg-bg-raised text-ink font-mono uppercase text-xs tracking-[0.14em] font-semibold"
          >
            <User className="w-4 h-4" aria-hidden="true" />
            <span>Client Portal</span>
          </Link>
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-line text-muted hover:text-ink font-mono uppercase text-xs tracking-[0.14em] cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Log Out</span>
            </button>
          </form>
        </div>
      );
    }

    return (
      <Link
        href="/login"
        onClick={onNavigate}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-line bg-bg-raised text-ink font-mono uppercase text-xs tracking-[0.14em] font-semibold"
      >
        <User className="w-4 h-4" aria-hidden="true" />
        <span>Client Login</span>
      </Link>
    );
  }

  if (signedInEmail) {
    return (
      <div className="hidden sm:flex items-center gap-2">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 px-3 min-h-[40px] border border-line hover:border-line-strong bg-bg-raised text-ink font-mono uppercase text-[11px] tracking-[0.12em] font-semibold transition-colors"
        >
          <User className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          <span>Portal</span>
        </Link>
        <form action="/auth/signout" method="post">
          <button
            type="submit"
            aria-label="Log out"
            title="Log out"
            className="min-w-[40px] min-h-[40px] border border-line hover:border-line-strong bg-bg-raised text-muted hover:text-ink flex items-center justify-center transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="hidden sm:inline-flex items-center gap-1.5 px-3 min-h-[40px] border border-line hover:border-line-strong bg-bg-raised text-ink font-mono uppercase text-[11px] tracking-[0.12em] font-semibold transition-colors"
    >
      <User className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
      <span>Login</span>
    </Link>
  );
};
