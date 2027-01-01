'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { HDELogo } from './HDELogo';
import { AuthNavControl } from './AuthNavControl';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Work' },
  { href: '#lifecycle', label: 'How we work' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#team', label: 'Team' },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Fallback for browsers without CSS scroll-state container queries
  useEffect(() => {
    if (typeof window === 'undefined' || !headerRef.current) return;
    if (typeof CSS !== 'undefined' && CSS.supports?.('container-type', 'scroll-state')) {
      return;
    }

    const bar = headerRef.current;
    let lastY = window.scrollY;

    const onScroll = () => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.max(0, Math.min(window.scrollY, maxScroll));
      if (y === lastY) return;
      bar.classList.toggle('is-hidden', y > lastY && y > bar.offsetHeight);
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-full bg-accent text-invert-fg px-5 py-2.5 text-sm font-medium shadow-card-hover"
      >
        Skip to main content
      </a>

      <header
        ref={headerRef}
        data-menu-open={mobileOpen ? 'true' : 'false'}
        className="top-bar bg-bg/95 backdrop-blur-md border-b border-line transition-colors"
      >
        <nav
          aria-label="Primary"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[64px] py-2 flex items-center justify-between gap-4"
        >
          {/* Left: Brand */}
          <a
            href="#"
            className="inline-flex items-center rounded-lg px-1 py-1 hover:opacity-90 transition-opacity"
            aria-label="HDE Software Solutions Home"
          >
            <HDELogo size={32} />
          </a>

          {/* Center: Minimal primary links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-full text-sm font-medium text-muted hover:text-ink hover:bg-bg-sunken transition-colors inline-flex items-center"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full hover:bg-bg-sunken text-muted hover:text-ink flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>

            <AuthNavControl />

            <a
              href="#order"
              className="hidden sm:inline-flex items-center justify-center px-5 h-10 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors shadow-sm active:scale-[0.98]"
            >
              Start a project
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 rounded-full hover:bg-bg-sunken text-ink flex items-center justify-center transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-line bg-bg px-4 py-4 space-y-2 shadow-card"
          >
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-ink hover:bg-bg-sunken transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-line space-y-2">
              <a
                href="#order"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-full px-5 py-3 bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors"
              >
                Start a project
              </a>
              <AuthNavControl mobile onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        )}
      </header>
    </>
  );
};
