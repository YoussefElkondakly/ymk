import { useEffect } from 'react';

/**
 * Progressive scroll reveal for elements marked with `data-reveal`.
 *
 * Content is visible by default (server-rendered HTML, no-JS, reduced motion).
 * Only after hydration are elements that are still below the fold marked
 * `pending`, then `shown` as they enter the viewport. Above-the-fold content is
 * never hidden, so there is no flash on load.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const viewportBottom = window.innerHeight;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
      (el) => el.getBoundingClientRect().top > viewportBottom,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.reveal = 'shown';
          observer.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    for (const el of targets) {
      el.dataset.reveal = 'pending';
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      // Never leave content hidden if the component unmounts.
      for (const el of targets) el.dataset.reveal = 'shown';
    };
  }, []);
}
