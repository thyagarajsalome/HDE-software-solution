'use client';

import React, { useState, useRef } from 'react';
import { ArrowRight, ExternalLink, Eye, CheckCircle2, ChevronDown, Globe } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

interface ProjectsProps {
  onOpenGallery: (project: Project) => void;
  onOrderApp: (appName: string) => void;
}

const filterTabs: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI' },
  { id: 'saas', label: 'SaaS' },
  { id: 'desktop', label: 'Desktop' },
  { id: 'backend', label: 'Backend' },
  { id: 'cli', label: 'CLI' },
];

export const Projects: React.FC<ProjectsProps> = ({ onOpenGallery, onOrderApp }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const prevFilterRef = useRef<ProjectCategory>(activeFilter);

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.projects-header-item', {
          y: 14,
          autoAlpha: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.project-card', {
          y: 16,
          autoAlpha: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (prevFilterRef.current === activeFilter) {
        return;
      }
      prevFilterRef.current = activeFilter;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.project-card',
          { y: 12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.3,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
          }
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: gridRef, dependencies: [activeFilter] }
  );

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="bg-bg-raised border-y border-line py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="projects-header-item font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink mb-3">
            Apps we&apos;ve built
          </h2>
          <p className="projects-header-item text-base sm:text-lg text-muted mb-7">
            Explore our live products and internal tools. Open a live app or request a custom version.
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="projects-header-item flex flex-wrap items-center justify-center gap-2"
          >
            {filterTabs.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 h-9 rounded-full text-sm font-medium border transition-colors active:scale-[0.97] cursor-pointer ${
                    active
                      ? 'bg-accent-soft text-accent-ink border-accent/40'
                      : 'bg-bg text-muted border-line hover:border-line-strong hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            return (
              <article
                key={project.id}
                className="project-card rounded-2xl border border-line bg-bg hover:shadow-card-hover p-6 flex flex-col justify-between transition-shadow duration-200"
              >
                <div>
                  {/* Header with optional official logo */}
                  <div className="flex items-start gap-3.5 mb-4">
                    {project.appLogo ? (
                      <div className="w-12 h-12 rounded-xl border border-line bg-white p-1 flex items-center justify-center flex-shrink-0">
                        <img
                          src={project.appLogo}
                          alt={`${project.title} logo`}
                          width={40}
                          height={40}
                          loading="lazy"
                          className="w-full h-full object-contain rounded-lg"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-accent-soft text-accent-ink font-display font-semibold text-sm flex items-center justify-center flex-shrink-0">
                        {project.iconLetter}
                      </div>
                    )}

                    <div className="min-w-0">
                      <span className="inline-block text-xs font-medium text-muted mb-0.5">
                        {project.categoryLabel}
                      </span>
                      <h3 className="font-display font-semibold text-lg text-ink leading-snug">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-muted leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {project.highlights[0] && (
                    <div className="flex items-center gap-2 text-sm text-ink mb-4">
                      <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />
                      <span>{project.highlights[0]}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-muted bg-bg-sunken px-2.5 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.regionLinks && project.regionLinks.length > 0 && (
                    <div className="mb-4 rounded-xl bg-accent-soft/50 border border-accent/20 p-3 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-accent-ink">
                        <Globe className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                        <span>Domain-separated by region</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.regionLinks.map((region) => (
                          <a
                            key={region.url}
                            href={region.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-bg border border-line hover:border-accent text-xs font-medium text-ink transition-colors"
                          >
                            <span>{region.label}</span>
                            <ExternalLink className="w-3 h-3 text-muted" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.caseStudy && (
                    <details className="group/case mb-4 rounded-xl bg-bg-raised border border-line/70 px-3.5 py-2.5">
                      <summary className="flex items-center justify-between gap-2 text-xs sm:text-sm font-medium text-ink cursor-pointer select-none">
                        <span>Read case study</span>
                        <ChevronDown
                          className="w-4 h-4 text-muted transition-transform duration-200 group-open/case:rotate-180 flex-shrink-0"
                          aria-hidden="true"
                        />
                      </summary>
                      <dl className="mt-2.5 space-y-2 text-xs sm:text-sm border-t border-line/70 pt-2.5">
                        <div>
                          <dt className="font-medium text-ink">Problem</dt>
                          <dd className="text-muted leading-relaxed">{project.caseStudy.problem}</dd>
                        </div>
                        <div>
                          <dt className="font-medium text-ink">Built</dt>
                          <dd className="text-muted leading-relaxed">{project.caseStudy.solution}</dd>
                        </div>
                        <div>
                          <dt className="font-medium text-ink">Result</dt>
                          <dd className="text-muted leading-relaxed">{project.caseStudy.result}</dd>
                        </div>
                      </dl>
                    </details>
                  )}
                </div>

                <div className="pt-4 border-t border-line/80 flex flex-wrap items-center gap-2">
                  {project.webLink && (
                    <a
                      href={project.webLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-full bg-invert-bg hover:bg-accent-hover text-invert-fg text-sm font-medium transition-colors active:scale-[0.98]"
                    >
                      <span>Web app</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.playStoreLink && (
                    <a
                      href={project.playStoreLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-full text-sm font-medium transition-colors active:scale-[0.98] ${
                        project.webLink
                          ? 'border border-line hover:border-line-strong bg-bg hover:bg-bg-sunken text-ink'
                          : 'bg-invert-bg hover:bg-accent-hover text-invert-fg'
                      }`}
                    >
                      <span>Play Store</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.gallery && project.gallery.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onOpenGallery(project)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-full border border-line hover:border-line-strong bg-bg hover:bg-bg-sunken text-ink text-sm font-medium transition-colors active:scale-[0.98] cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-muted" aria-hidden="true" />
                      <span>Gallery</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOrderApp(project.title)}
                    className="inline-flex items-center gap-1 px-2 h-10 text-sm font-medium text-accent hover:text-accent-hover transition-colors ml-auto cursor-pointer"
                  >
                    <span>Build similar</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
