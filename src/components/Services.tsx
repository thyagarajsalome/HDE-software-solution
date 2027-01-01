'use client';

import React, { useRef } from 'react';
import {
  Layout,
  Database,
  Sparkles,
  Smartphone,
  Monitor,
  Wrench,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import { ServiceItem } from '../types';
import { useScrollReveal } from '@/lib/gsap';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

const serviceIcons: Record<string, React.ReactNode> = {
  'web-saas': <Layout className="w-5 h-5" aria-hidden="true" />,
  'backend-api': <Database className="w-5 h-5" aria-hidden="true" />,
  'ai-integration': <Sparkles className="w-5 h-5" aria-hidden="true" />,
  'mobile-apps': <Smartphone className="w-5 h-5" aria-hidden="true" />,
  'desktop-apps': <Monitor className="w-5 h-5" aria-hidden="true" />,
  'lifecycle-support': <Wrench className="w-5 h-5" aria-hidden="true" />,
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef, [
    { selector: '.services-header-item', stagger: 0.06 },
    { selector: '.service-card', trigger: '.services-grid', y: 16, stagger: 0.05 },
  ]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="bg-bg py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <h2 className="services-header-item font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink mb-3">
            What we build
          </h2>
          <p className="services-header-item text-base sm:text-lg text-muted">
            Pick the exact help you need—from a new product built from scratch to fixes and hosting.
          </p>
        </div>

        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => (
            <article
              key={service.id}
              className="service-card rounded-2xl border border-line bg-bg hover:shadow-card-hover p-6 flex flex-col justify-between transition-shadow duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${service.iconBg}`}
                  >
                    {serviceIcons[service.id]}
                  </div>
                  <span className="text-xs font-medium text-muted bg-bg-sunken px-2.5 py-1 rounded-full">
                    {service.badge}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-lg text-ink mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {service.description}
                </p>

                <details className="group mb-5">
                  <summary className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink cursor-pointer select-none py-1 rounded-md">
                    <span>What&apos;s included</span>
                    <ChevronDown
                      className="w-4 h-4 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted pl-1 border-l-2 border-line ml-1">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="pl-3">
                        {cap}
                      </li>
                    ))}
                  </ul>
                </details>
              </div>

              <div className="pt-4 border-t border-line/80">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors active:scale-[0.98] cursor-pointer"
                >
                  <span>Request this service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
