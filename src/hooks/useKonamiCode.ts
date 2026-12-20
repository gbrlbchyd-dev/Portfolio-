import { useEffect, useRef } from 'react';

const KONAMI_SEQUENCE = [
  'arrowup',
  'arrowup',
  'arrowdown',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'arrowleft',
  'arrowright',
  'b',
  'a',
] as const;

const RESET_IDLE_MS = 4000;

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

/**
 * Listens for the classic Konami Code (↑↑↓↓←→←→BA) outside form inputs.
 */
export function useKonamiCode(onUnlock: () => void): void {
  const indexRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const callbackRef = useRef(onUnlock);

  useEffect(() => {
    callbackRef.current = onUnlock;
  }, [onUnlock]);

  useEffect(() => {
    const reset = () => {
      indexRef.current = 0;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        isTypingTarget(event.target)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      const expected = KONAMI_SEQUENCE[indexRef.current];

      if (key === expected) {
        indexRef.current += 1;
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        if (indexRef.current === KONAMI_SEQUENCE.length) {
          reset();
          callbackRef.current();
          return;
        }
        timerRef.current = window.setTimeout(reset, RESET_IDLE_MS);
      } else {
        // Allow immediate restart if user presses ArrowUp while mismatching
        indexRef.current = key === KONAMI_SEQUENCE[0] ? 1 : 0;
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        if (indexRef.current === 1) {
          timerRef.current = window.setTimeout(reset, RESET_IDLE_MS);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      reset();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
}
