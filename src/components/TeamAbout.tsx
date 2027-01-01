'use client';

import React, { useRef } from 'react';
import {
  Code,
  Database,
  Layers,
  Palette,
  TrendingUp,
  Languages,
  ChevronDown,
} from 'lucide-react';
import { teamRolesData, industriesData } from '../data/portfolioData';
import { useScrollReveal } from '@/lib/gsap';

const roleIcons: Record<string, React.ReactNode> = {
  'Frontend Developers': <Code className="w-5 h-5" aria-hidden="true" />,
  'Backend Engineers': <Database className="w-5 h-5" aria-hidden="true" />,
  'Full Stack Developers': <Layers className="w-5 h-5" aria-hidden="true" />,
  'UI/UX & Graphic Designers': <Palette className="w-5 h-5" aria-hidden="true" />,
  'SEO & Growth Researchers': <TrendingUp className="w-5 h-5" aria-hidden="true" />,
  Translators: <Languages className="w-5 h-5" aria-hidden="true" />,
};

export const TeamAbout: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef, [
    { selector: '.team-header-item', stagger: 0.06 },
    { selector: '.team-role-card', trigger: '.team-grid', y: 14, stagger: 0.05 },
  ]);

  return (
    <section
      ref={sectionRef}
      id="team"
      className="bg-bg py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <h2 className="team-header-item font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink mb-3">
            A small, focused team
          </h2>
          <p className="team-header-item text-base sm:text-lg text-muted">
            We&apos;re a distributed group of makers—you talk directly to the people building your app.
          </p>
        </div>

        <div className="team-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {teamRolesData.map((member) => (
            <div
              key={member.role}
              className="team-role-card rounded-2xl bg-bg-raised border border-line/70 p-6 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent-ink flex items-center justify-center flex-shrink-0">
                {roleIcons[member.role]}
              </div>
              <div>
                <h3 className="font-display font-semibold text-base text-ink mb-1">
                  {member.role}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <details className="group max-w-3xl mx-auto rounded-2xl border border-line bg-bg px-6 py-4">
          <summary className="flex items-center justify-between gap-4 text-sm sm:text-base font-medium text-ink cursor-pointer select-none">
            <span>Industries we commonly work with</span>
            <ChevronDown
              className="w-4 h-4 text-muted transition-transform duration-200 group-open:rotate-180 flex-shrink-0"
              aria-hidden="true"
            />
          </summary>
          <div className="pt-4 flex flex-wrap gap-2">
            {industriesData.map((industry) => (
              <span
                key={industry}
                className="text-xs sm:text-sm text-muted bg-bg-sunken px-3 py-1.5 rounded-full"
              >
                {industry}
              </span>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
};
