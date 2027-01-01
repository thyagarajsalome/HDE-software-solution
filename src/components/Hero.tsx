'use client';

import React, { useRef } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-item', {
          y: 16,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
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
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="bg-bg pt-16 pb-16 sm:pt-24 sm:pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="hero-item font-display font-semibold text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.12] tracking-[-0.025em] text-ink mb-6">
          Custom software, built simply.
        </h1>

        <p className="hero-item text-base sm:text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed mb-9 font-normal">
          We design, build, and host custom web apps, mobile apps, AI tools, and desktop software—from first sketch to live launch.
        </p>

        <div className="hero-item flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <a
            href="#order"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm sm:text-base font-medium transition-colors shadow-sm active:scale-[0.98]"
          >
            <span>Start a project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 h-12 rounded-full bg-bg hover:bg-bg-sunken text-accent text-sm sm:text-base font-medium border border-line hover:border-line-strong transition-colors active:scale-[0.98]"
          >
            See our work
          </a>
        </div>

        <ul className="hero-item flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          <li className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />
            <span>5,000+ Play Store installs</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />
            <span>Idea to cloud hosting</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />
            <span>Honest Yes / No scoping</span>
          </li>
        </ul>
      </div>
    </section>
  );
};
