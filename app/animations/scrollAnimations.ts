import { useEffect, useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import { gsap, prefersReducedMotion } from './gsap';

/** Avoids React's server-side useLayoutEffect warning under Hydrogen SSR. */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface RevealOptions {
  selector?: string;
  y?: number;
  stagger?: number;
  start?: string;
  /** Re-run the reveal when async content (e.g. catalog products) arrives. */
  resetKey?: string | number;
}

/** Scroll-triggered reveals owned exclusively by GSAP. */
export function useScrollReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { selector, y = 36, stagger = 0, start = 'top 82%', resetKey }: RevealOptions = {},
) {
  useIsomorphicLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      const targets = selector ? root.querySelectorAll(selector) : [root];
      if (!targets.length) return;

      const threshold = window.innerHeight * (start.includes('%') ? 0.82 : 0.9);
      const alreadyVisible = root.getBoundingClientRect().top < threshold;

      gsap.fromTo(
        targets,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger,
          // Content already on screen must animate without waiting for a scroll event.
          ...(alreadyVisible ? {} : { scrollTrigger: { trigger: root, start, once: true } }),
        },
      );
    }, root);

    return () => context.revert();
  }, [ref, selector, y, stagger, start, resetKey]);
}

/** Hero entrance timeline. GSAP only — no Motion components inside the hero. */
export function useHeroEntrance(ref: RefObject<HTMLElement | null>) {
  useIsomorphicLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .from('[data-hero-eyebrow]', { autoAlpha: 0, x: -24, duration: 0.7 })
        .from('[data-hero-line]', { yPercent: 115, duration: 1.1, stagger: 0.12 }, '-=0.35')
        .from('[data-hero-copy]', { autoAlpha: 0, y: 24, duration: 0.8 }, '-=0.55')
        .from('[data-hero-cta]', { autoAlpha: 0, y: 20, duration: 0.7, stagger: 0.1 }, '-=0.5')
        .from('[data-hero-meta]', { autoAlpha: 0, y: 16, duration: 0.7 }, '-=0.45');
    }, root);

    return () => context.revert();
  }, [ref]);
}

/** Subtle scrub-driven depth for editorial imagery. */
export function useParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { selector = '[data-parallax]', amount = 8 }: { selector?: string; amount?: number } = {},
) {
  useIsomorphicLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      root.querySelectorAll(selector).forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, root);

    return () => context.revert();
  }, [ref, selector, amount]);
}
