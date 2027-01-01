'use client';

import React, { useRef } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useScrollReveal } from '@/lib/gsap';

export const Philosophy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef, [
    { selector: '.philosophy-header-item', stagger: 0.06 },
    { selector: '.philosophy-card', trigger: '.philosophy-grid', y: 14, stagger: 0.08 },
  ]);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="bg-bg-raised border-y border-line py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="philosophy-header-item font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink mb-3">
            Honest from day one
          </h2>
          <p className="philosophy-header-item text-base sm:text-lg text-muted">
            We only take on projects we know we can deliver reliably—no hype, no wasted budget.
          </p>
        </div>

        <div className="philosophy-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="philosophy-card rounded-2xl bg-bg border border-line p-7">
            <div className="flex items-center gap-2.5 mb-4">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" aria-hidden="true" />
              <h3 className="font-display font-semibold text-lg text-ink">
                When we say Yes
              </h3>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-muted">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-success mt-1 flex-shrink-0" aria-hidden="true" />
                <span>The scope matches our engineering strengths.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-success mt-1 flex-shrink-0" aria-hidden="true" />
                <span>The timeline allows proper testing and security.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-success mt-1 flex-shrink-0" aria-hidden="true" />
                <span>We can support it cleanly from launch to hosting.</span>
              </li>
            </ul>
          </div>

          <div className="philosophy-card rounded-2xl bg-bg border border-line p-7">
            <div className="flex items-center gap-2.5 mb-4">
              <XCircle className="w-5 h-5 text-muted flex-shrink-0" aria-hidden="true" />
              <h3 className="font-display font-semibold text-lg text-ink">
                When we say No
              </h3>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-muted">
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-muted mt-1 flex-shrink-0" aria-hidden="true" />
                <span>The project falls outside what we do best.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-muted mt-1 flex-shrink-0" aria-hidden="true" />
                <span>A rushed deadline would hurt quality or security.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-muted mt-1 flex-shrink-0" aria-hidden="true" />
                <span>An off-the-shelf tool would save you time and money.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
