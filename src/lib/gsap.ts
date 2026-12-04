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
  x?: number;
  duration?: number;
  stagger?: number;
}

/**
 * Registers one-time scroll-triggered entrance animations scoped to `scopeRef`,
 * respecting `prefers-reduced-motion` and clearing inline styles afterward.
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
            y: group.y ?? 22,
            x: group.x ?? 0,
            autoAlpha: 0,
            duration: group.duration ?? 0.6,
            stagger: group.stagger ?? 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: triggerEl,
              start: group.start ?? 'top 84%',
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
