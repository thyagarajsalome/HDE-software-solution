'use client';

import React, { useRef } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Mail, MessageCircle, MapPin } from 'lucide-react';
import { engagementPackagesData, faqData } from '../data/portfolioData';
import { EngagementPackage } from '../types';
import { useScrollReveal } from '@/lib/gsap';

interface TrustAndFaqProps {
  onSelectPackage: (pkg: EngagementPackage) => void;
}

export const TrustAndFaq: React.FC<TrustAndFaqProps> = ({ onSelectPackage }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef, [
    { selector: '.engage-card', trigger: '.engage-grid', y: 14, stagger: 0.06 },
    { selector: '.founder-card', trigger: '.founder-card', y: 14 },
  ]);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="bg-bg-raised border-t border-line py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* 1. Simple ways to work together */}
        <div>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink mb-3">
              Ways to work together
            </h2>
            <p className="text-base sm:text-lg text-muted">
              Clear scopes with honest quotes after a quick chat—no surprise retainers.
            </p>
          </div>

          <div className="engage-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagementPackagesData.map((pkg) => {
              const highlighted = pkg.id === 'custom-mvp';
              return (
                <article
                  key={pkg.id}
                  className={`engage-card rounded-3xl p-7 flex flex-col justify-between bg-bg transition-shadow duration-200 hover:shadow-card-hover ${
                    highlighted
                      ? 'border-2 border-accent shadow-card'
                      : 'border border-line'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full ${
                          highlighted
                            ? 'bg-accent-soft text-accent-ink'
                            : 'bg-bg-sunken text-muted'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-xl text-ink mb-1">
                      {pkg.title}
                    </h3>
                    <p className="text-sm font-medium text-accent mb-3">
                      {pkg.tagline}
                    </p>
                    <p className="text-sm text-muted leading-relaxed mb-5">
                      {pkg.description}
                    </p>

                    <ul className="space-y-2.5 text-sm text-ink mb-6">
                      {pkg.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 text-success mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full h-11 rounded-full inline-flex items-center justify-center gap-2 text-sm font-medium transition-colors active:scale-[0.98] cursor-pointer ${
                      highlighted
                        ? 'bg-invert-bg hover:bg-accent-hover text-invert-fg'
                        : 'border border-line hover:border-line-strong bg-bg hover:bg-bg-sunken text-accent'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>

        {/* 2. About the founder */}
        <div className="founder-card max-w-4xl mx-auto rounded-3xl bg-bg border border-line p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-xl">
            <img
              src="/images/thyagaraja-m.png"
              alt="Thyagaraja M"
              width={64}
              height={64}
              loading="lazy"
              className="w-16 h-16 rounded-full object-cover border border-line flex-shrink-0"
            />
            <div>
              <h3 className="font-display font-semibold text-lg text-ink">
                Thyagaraja M
              </h3>
              <p className="text-sm font-medium text-accent mt-0.5">
                Product Developer &middot; SaaS &amp; AI Application Developer
              </p>
              <p className="text-sm text-muted leading-relaxed mt-2">
                Founder and lead builder at HDE Software Solutions. When you reach out, I review your project personally and give you a straight answer within 24 hours.
              </p>
              <p className="text-xs text-muted mt-2 inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bengaluru, Karnataka &middot; Working with clients worldwide</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-col gap-2 w-full sm:w-auto flex-shrink-0">
            <a
              href="https://wa.me/919113989237?text=Hi%20Thyagaraja%2C%20I%27d%20like%20to%20discuss%20a%20software%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 h-10 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="mailto:hdeadmin@gmail.com?subject=Quick%2015-min%20project%20chat"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 h-10 rounded-full border border-line hover:bg-bg-sunken text-ink text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-muted" aria-hidden="true" />
              <span>Request a call</span>
            </a>
          </div>
        </div>

        {/* 3. Short FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-ink text-center mb-8">
            Quick questions
          </h2>

          <div className="space-y-3">
            {faqData.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-line bg-bg px-6 py-4"
              >
                <summary className="flex items-center justify-between gap-4 text-sm sm:text-base font-medium text-ink cursor-pointer select-none">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="w-4 h-4 text-muted transition-transform duration-200 group-open:rotate-180 flex-shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
