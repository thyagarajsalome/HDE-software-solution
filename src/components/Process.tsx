'use client';

import React, { useRef } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { lifecycleSteps } from '../data/portfolioData';
import { useScrollReveal } from '@/lib/gsap';

export const Process: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef, [
    { selector: '.process-header-item', stagger: 0.06 },
    { selector: '.process-step-card', trigger: '.process-grid', y: 14, stagger: 0.06 },
    { selector: '.process-audit-banner', trigger: '.process-audit-banner', y: 14 },
  ]);

  return (
    <section
      ref={sectionRef}
      id="lifecycle"
      className="bg-bg py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <h2 className="process-header-item font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink mb-3">
            How we work
          </h2>
          <p className="process-header-item text-base sm:text-lg text-muted">
            Five clear steps from first conversation to live software and support.
          </p>
        </div>

        <ol className="process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-14">
          {lifecycleSteps.map((st) => (
            <li
              key={st.step}
              className="process-step-card rounded-2xl bg-bg-raised border border-line/70 p-6 flex flex-col gap-3"
            >
              <div className="w-9 h-9 rounded-full bg-accent-soft text-accent-ink font-display font-semibold text-sm flex items-center justify-center">
                {st.step}
              </div>
              <div>
                <h3 className="font-display font-semibold text-base text-ink mb-1">
                  {st.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {st.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="process-audit-banner rounded-3xl bg-accent-soft border border-accent/20 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded-full bg-bg text-accent flex items-center justify-center flex-shrink-0 shadow-sm">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-ink mb-1">
                Already have an app that needs fixes or hosting?
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                We can clean up existing code, fix stubborn bugs, and move your app to reliable cloud hosting.
              </p>
            </div>
          </div>

          <a
            href="#order"
            className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors whitespace-nowrap active:scale-[0.98]"
          >
            <span>Request an audit</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
