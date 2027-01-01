'use client';

import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';

export const LiveProduction: React.FC = () => {
  return (
    <section
      aria-label="Live web apps and regional platforms built by HDE"
      className="bg-bg-raised border-y border-line py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-center">
          <span className="text-sm font-medium text-muted">
            Live products built by HDE
          </span>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="https://aihomedecorator.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pl-2 pr-4 py-1.5 min-h-[44px] rounded-full bg-bg border border-line hover:border-line-strong hover:shadow-card transition-all text-sm font-medium text-ink"
            >
              <img
                src="/images/ai-home-decorator-logo.jpg"
                alt=""
                width={28}
                height={28}
                className="w-7 h-7 rounded-full object-contain bg-white p-0.5 border border-line/60 flex-shrink-0"
              />
              <span>AI Home Decorator</span>
              <span className="text-xs text-muted font-normal">Web &middot; 5K+ App</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            </a>

            <a
              href="https://www.homedesignenglish.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pl-2 pr-4 py-1.5 min-h-[44px] rounded-full bg-bg border border-line hover:border-line-strong hover:shadow-card transition-all text-sm font-medium text-ink"
            >
              <img
                src="/images/hde-directory-logo.png"
                alt=""
                width={28}
                height={28}
                className="w-7 h-7 rounded-full object-contain bg-white p-0.5 border border-line/60 flex-shrink-0"
              />
              <span>Home Design English</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            </a>

            <a
              href="https://www.convertpdftojpg.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pl-2 pr-4 py-1.5 min-h-[44px] rounded-full bg-bg border border-line hover:border-line-strong hover:shadow-card transition-all text-sm font-medium text-ink"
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

        {/* Highlighted domain-separated regional web apps */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm pt-2 border-t border-line/60">
          <span className="inline-flex items-center gap-1.5 text-muted font-medium mr-1">
            <Globe className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>Domain-separated regional apps:</span>
          </span>

          <a
            href="https://www.homedesignenglish.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-bg border border-line hover:border-accent text-ink transition-colors"
          >
            <span>India / Global</span>
            <ExternalLink className="w-3 h-3 text-muted" aria-hidden="true" />
          </a>

          <a
            href="https://us.homedesignenglish.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-bg border border-line hover:border-accent text-ink transition-colors"
          >
            <span>USA</span>
            <ExternalLink className="w-3 h-3 text-muted" aria-hidden="true" />
          </a>

          <a
            href="https://dubai.homedesignenglish.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-bg border border-line hover:border-accent text-ink transition-colors"
          >
            <span>Dubai / UAE</span>
            <ExternalLink className="w-3 h-3 text-muted" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
