'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';

export const LiveProduction: React.FC = () => {
  return (
    <section
      aria-label="Live apps in production"
      className="bg-bg-raised border-y border-line py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-center">
        <span className="text-sm font-medium text-muted">
          Live products built by HDE
        </span>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://play.google.com/store/apps/details?id=com.aihomedecorator.twa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 min-h-[44px] rounded-full bg-bg border border-line hover:border-line-strong hover:shadow-card transition-all text-sm font-medium text-ink"
          >
            <img
              src="/images/ai-home-decorator-logo.jpg"
              alt=""
              width={28}
              height={28}
              className="w-7 h-7 rounded-full object-contain bg-white p-0.5 border border-line/60 flex-shrink-0"
            />
            <span>AI Home Decorator</span>
            <span className="text-xs text-muted font-normal">5K+ installs</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
          </a>

          <a
            href="https://homedesignenglish.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 min-h-[44px] rounded-full bg-bg border border-line hover:border-line-strong hover:shadow-card transition-all text-sm font-medium text-ink"
          >
            <img
              src="/images/hde-directory-logo.png"
              alt=""
              width={28}
              height={28}
              className="w-7 h-7 rounded-full object-contain bg-white p-0.5 border border-line/60 flex-shrink-0"
            />
            <span>HDE Directory &amp; Estimator</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
          </a>

          <a
            href="https://www.convertpdftojpg.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 min-h-[44px] rounded-full bg-bg border border-line hover:border-line-strong hover:shadow-card transition-all text-sm font-medium text-ink"
          >
            <img
              src="/images/desipdf-icon.svg"
              alt=""
              width={28}
              height={28}
              className="w-7 h-7 rounded-full object-contain flex-shrink-0"
            />
            <span>DesiPDF</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
