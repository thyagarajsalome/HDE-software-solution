'use client';

import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

export const Hero: React.FC = () => {
  const headerRef = useRef<HTMLElement>(null);
  const installsRef = useRef<HTMLSpanElement>(null);
  const lifecycleRef = useRef<HTMLSpanElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('.hero-badge', { y: 14, autoAlpha: 0, duration: 0.5, clearProps: 'transform,opacity,visibility' })
          .from('.hero-headline', { y: 28, autoAlpha: 0, duration: 0.75, clearProps: 'transform,opacity,visibility' }, '-=0.25')
          .from('.hero-sub', { y: 18, autoAlpha: 0, duration: 0.6, clearProps: 'transform,opacity,visibility' }, '-=0.45')
          .from('.hero-cta', { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.1, clearProps: 'transform,opacity,visibility' }, '-=0.35')
          .from('.hero-metric', { y: 20, autoAlpha: 0, duration: 0.55, stagger: 0.08, clearProps: 'transform,opacity,visibility' }, '-=0.25');

        // Animated counter: 0 -> 5,000+
        const installCounter = { val: 0 };
        gsap.to(installCounter, {
          val: 5000,
          duration: 1.6,
          delay: 0.55,
          ease: 'power2.out',
          onUpdate: () => {
            if (installsRef.current) {
              installsRef.current.textContent = `${Math.round(installCounter.val).toLocaleString('en-US')}+`;
            }
          },
        });

        // Animated counter: 0 -> 100%
        const lifecycleCounter = { val: 0 };
        gsap.to(lifecycleCounter, {
          val: 100,
          duration: 1.4,
          delay: 0.65,
          ease: 'power2.out',
          onUpdate: () => {
            if (lifecycleRef.current) {
              lifecycleRef.current.textContent = `${Math.round(lifecycleCounter.val)}%`;
            }
          },
        });

        // Subtle background grid parallax on scroll
        gsap.to('.hero-grid-bg', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      let cancelled = false;
      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
      return () => {
        cancelled = true;
      };
    },
    { scope: headerRef }
  );

  // Subtle magnetic pull on primary CTA
  const handleMagneticMove = contextSafe((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    gsap.to(el, { x, y, duration: 0.25, ease: 'power2.out' });
  });

  const handleMagneticLeave = contextSafe((e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.45)' });
  });

  return (
    <header
      ref={headerRef}
      className="relative pt-16 pb-16 md:pt-24 md:pb-24 border-b border-line overflow-hidden"
    >
      {/* Background Subtle Tech Gridlines */}
      <div
        className="hero-grid-bg absolute -inset-y-12 inset-x-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, var(--ink) 1px, transparent 1px), linear-gradient(to bottom, var(--ink) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="px-4 sm:px-6 lg:px-12 relative max-w-6xl mx-auto text-center">
        {/* Top HUD Index Badge */}
        <div className="hero-badge inline-flex items-center gap-2 border border-line bg-bg-raised px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-muted mb-8">
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
          <span>[ 00 // HDE SOFTWARE STUDIO ]</span>
          <span className="text-faint" aria-hidden="true">&bull;</span>
          <span className="text-ink font-semibold">CUSTOM ENGINEERING</span>
        </div>

        {/* Main Display Headline with Archivo + Instrument Serif */}
        <h1 className="hero-headline font-display uppercase text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] leading-[0.96] text-ink max-w-5xl mx-auto mb-8">
          Custom Software Engineered For{' '}
          <span className="font-serif italic font-normal tracking-normal lowercase block sm:inline text-ink">
            real business
          </span>{' '}
          Impact.
        </h1>

        {/* Precision Subtitle */}
        <p className="hero-sub font-sans text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
          We architect and engineer customized software applications tailored exactly to your requirements. From initial scratch to finish, production deployment, bug fixing, ongoing maintenance, and cloud hosting solutions.
        </p>

        {/* Studio Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 mb-16">
          <a
            href="#order"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            className="hero-cta btn-sheen group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 min-h-[48px] py-3.5 bg-invert-bg text-invert-fg border border-invert-bg font-mono uppercase text-[11px] font-semibold tracking-[0.14em] hover:opacity-95 transition-opacity"
          >
            <span>Order Your Custom App</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>

          <a
            href="#portfolio"
            className="hero-cta group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 min-h-[48px] py-3.5 bg-bg-raised text-ink border border-line hover:border-line-strong font-mono uppercase text-[11px] font-semibold tracking-[0.14em] hover:bg-bg-sunken transition-colors"
          >
            <span>Explore Built Systems</span>
            <ArrowUpRight className="w-4 h-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden="true" />
          </a>
        </div>

        {/* Architectural 4-Metric Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-line bg-bg text-left">
          <div className="hero-metric group p-6 border-b sm:border-b-0 border-r border-line hover:bg-bg-raised transition-colors duration-200 relative">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted flex items-center justify-between mb-2">
              <span>[ METRIC // 01 ]</span>
              <span className="inline-flex items-center gap-1.5 text-accent font-bold">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent motion-safe:animate-ping" />
                LIVE
              </span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-1 tabular-nums">
              <span ref={installsRef}>5,000+</span>
            </div>
            <div className="font-sans text-xs font-semibold text-ink">
              Active Installs
            </div>
            <div className="font-mono text-[11px] text-faint mt-0.5">
              Google Play Store &amp; Web
            </div>
          </div>

          <div className="hero-metric group p-6 border-b sm:border-b-0 lg:border-r border-line hover:bg-bg-raised transition-colors duration-200 relative">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
              <span>[ METRIC // 02 ]</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-1 tabular-nums">
              0 &rarr; <span ref={lifecycleRef}>100%</span>
            </div>
            <div className="font-sans text-xs font-semibold text-ink">
              Full Lifecycle
            </div>
            <div className="font-mono text-[11px] text-faint mt-0.5">
              Scratch to Cloud Hosting
            </div>
          </div>

          <div className="hero-metric group p-6 border-r border-line hover:bg-bg-raised transition-colors duration-200 relative">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
              <span>[ METRIC // 03 ]</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-1">
              YES / NO
            </div>
            <div className="font-sans text-xs font-semibold text-ink">
              Honest Scope
            </div>
            <div className="font-mono text-[11px] text-faint mt-0.5">
              We respect business reality
            </div>
          </div>

          <div className="hero-metric group p-6 hover:bg-bg-raised transition-colors duration-200 relative">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
              <span>[ METRIC // 04 ]</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-1">
              Distributed
            </div>
            <div className="font-sans text-xs font-semibold text-ink">
              Specialized Team
            </div>
            <div className="font-mono text-[11px] text-faint mt-0.5">
              Devs, Designers, SEO, Translators
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};