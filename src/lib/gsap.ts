'use client';

import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface RevealGroup {
  selector: string;
  trigger?: string;
  start?: string;
  y?: number;
  duration?: number;
  stagger?: number;
}

/**
 * Gentle, one-time scroll-triggered reveal scoped to `scopeRef`.
 * Respects `prefers-reduced-motion` and clears inline styles after completing.
 */
export function useScrollReveal(
  scopeRef: RefObject<HTMLElement | null>,
  groups: RevealGroup[]
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        groups.forEach((group) => {
          const triggerEl = group.trigger ?? scopeRef.current;
          if (!triggerEl) return;

          gsap.from(group.selector, {
            y: group.y ?? 14,
            autoAlpha: 0,
            duration: group.duration ?? 0.45,
            stagger: group.stagger ?? 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: triggerEl,
              start: group.start ?? 'top 88%',
              once: true,
            },
          });
        });
      });
    },
    { scope: scopeRef }
  );
}

export { gsap, ScrollTrigger, useGSAP };
