import { useEffect } from 'react';

const VIEW_TIMELINE_SUPPORT =
  '(animation-timeline: view()) and (animation-range: entry)';

/**
 * Progressive scroll-reveal fallback for browsers lacking CSS Scroll-Driven
 * Animations (`animation-timeline: view()`). Elements remain 100% visible by
 * default; only when JS runs AND `prefers-reduced-motion: no-preference`
 * matches does `html.reveal-ready` opt elements into the one-shot fade/lift.
 */
export function useScrollReveal(): void {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    )?.matches;
    if (reducedMotion) {
      return;
    }

    if (
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports(VIEW_TIMELINE_SUPPORT)
    ) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    );
    if (targets.length === 0) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );

    targets.forEach((el) => observer.observe(el));

    const mutationObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver((mutations) => {
            for (const mutation of mutations) {
              mutation.addedNodes.forEach((node) => {
                if (!(node instanceof HTMLElement)) return;
                if (node.matches('[data-reveal]')) {
                  observer.observe(node);
                }
                node
                  .querySelectorAll<HTMLElement>('[data-reveal]')
                  .forEach((child) => observer.observe(child));
              });
            }
          })
        : null;

    mutationObserver?.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);
}
