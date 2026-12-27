import { useEffect, useRef } from 'react';
import { useRetro } from '../context/RetroContext';

const BURST_POOL_SIZE = 4;

/**
 * Crisp 8-bit touch reticle + tap-burst overlay.
 * - Tracks finger/pen drags smoothly via direct DOM refs + translate3d (zero
 *   React re-renders per pointer frame).
 * - Fires a 4-corner expanding pixel spark burst on both touch taps and
 *   desktop clicks without hiding or replacing the system cursor.
 * - Automatically disabled when `prefers-reduced-motion: reduce` is active.
 */
export function PixelTouchPointer() {
  const { prefersReducedMotion } = useRetro();
  const reticleRef = useRef<SVGSVGElement | null>(null);
  const burstRefs = useRef<(SVGSVGElement | null)[]>([]);
  const burstIndexRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      return;
    }

    const activeTouchIds = new Set<number>();

    const moveReticle = (clientX: number, clientY: number) => {
      const reticle = reticleRef.current;
      if (!reticle) return;
      reticle.style.transform = `translate3d(${Math.round(clientX - 14)}px, ${Math.round(clientY - 14)}px, 0)`;
    };

    const fireBurst = (clientX: number, clientY: number) => {
      const node = burstRefs.current[burstIndexRef.current % BURST_POOL_SIZE];
      burstIndexRef.current += 1;
      if (!node) return;

      const tx = `${Math.round(clientX - 18)}px`;
      const ty = `${Math.round(clientY - 18)}px`;
      node.style.transform = `translate3d(${tx}, ${ty}, 0)`;
      if (typeof node.animate === 'function') {
        node.getAnimations().forEach((anim) => anim.cancel());
        node.animate(
          [
            {
              opacity: 1,
              transform: `translate3d(${tx}, ${ty}, 0) scale(0.45)`,
            },
            {
              opacity: 0.95,
              transform: `translate3d(${tx}, ${ty}, 0) scale(1.05)`,
              offset: 0.55,
            },
            {
              opacity: 0,
              transform: `translate3d(${tx}, ${ty}, 0) scale(1.35)`,
            },
          ],
          { duration: 280, easing: 'steps(4, end)' },
        );
        return;
      }
      node.style.setProperty('--tx', tx);
      node.style.setProperty('--ty', ty);
      node.classList.remove('is-firing');
      void node.getBoundingClientRect();
      node.classList.add('is-firing');
    };

    const handlePointerDown = (event: PointerEvent) => {
      fireBurst(event.clientX, event.clientY);
      if (event.pointerType === 'touch' || event.pointerType === 'pen') {
        activeTouchIds.add(event.pointerId);
        moveReticle(event.clientX, event.clientY);
        reticleRef.current?.classList.add('is-active');
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (activeTouchIds.has(event.pointerId)) {
        moveReticle(event.clientX, event.clientY);
      }
    };

    const handlePointerEnd = (event: PointerEvent) => {
      if (activeTouchIds.delete(event.pointerId) && activeTouchIds.size === 0) {
        reticleRef.current?.classList.remove('is-active');
      }
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerEnd, { passive: true });
    window.addEventListener('pointercancel', handlePointerEnd, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      id="pixel-touch-layer"
      className="pixel-touch-layer"
      aria-hidden="true"
    >
      {/* Active touch/pen crosshair reticle */}
      <svg
        ref={reticleRef}
        id="pixel-touch-reticle"
        width={28}
        height={28}
        viewBox="0 0 28 28"
        className="pixel-svg pixel-touch-reticle"
      >
        {/* Outer corner brackets in crisp ink */}
        <rect x="2" y="2" width="6" height="2" fill="var(--ink-primary)" />
        <rect x="2" y="2" width="2" height="6" fill="var(--ink-primary)" />
        <rect x="20" y="2" width="6" height="2" fill="var(--ink-primary)" />
        <rect x="24" y="2" width="2" height="6" fill="var(--ink-primary)" />
        <rect x="2" y="24" width="6" height="2" fill="var(--ink-primary)" />
        <rect x="2" y="20" width="2" height="6" fill="var(--ink-primary)" />
        <rect x="20" y="24" width="6" height="2" fill="var(--ink-primary)" />
        <rect x="24" y="20" width="2" height="6" fill="var(--ink-primary)" />
        {/* Center pixel diamond in active theme accent */}
        <rect x="12" y="12" width="4" height="4" fill="currentColor" />
        <rect x="13" y="13" width="2" height="2" fill="var(--bg-surface)" />
      </svg>

      {/* Reusable pool of 4 pixel spark bursts */}
      {Array.from({ length: BURST_POOL_SIZE }).map((_, idx) => (
        <svg
          key={idx}
          ref={(el) => {
            burstRefs.current[idx] = el;
          }}
          width={36}
          height={36}
          viewBox="0 0 36 36"
          className="pixel-svg pixel-touch-burst"
        >
          {/* Cardinal pixel sparks */}
          <rect x="16" y="2" width="4" height="4" fill="currentColor" />
          <rect x="16" y="30" width="4" height="4" fill="currentColor" />
          <rect x="2" y="16" width="4" height="4" fill="currentColor" />
          <rect x="30" y="16" width="4" height="4" fill="currentColor" />
          {/* Diagonal pixel sparks */}
          <rect x="7" y="7" width="3" height="3" fill="var(--ink-primary)" />
          <rect x="26" y="7" width="3" height="3" fill="var(--ink-primary)" />
          <rect x="7" y="26" width="3" height="3" fill="var(--ink-primary)" />
          <rect x="26" y="26" width="3" height="3" fill="var(--ink-primary)" />
        </svg>
      ))}
    </div>
  );
}
