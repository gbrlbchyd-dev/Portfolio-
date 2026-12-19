import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { THEME_CANVAS_COLORS, THEME_ORDER } from '../data/projects';
import type {
  HardwareTheme,
  RetroContextValue,
  SoundEffectType,
} from '../types/portfolio';

const STORAGE_KEYS = {
  sound: 'dmg-portfolio:sound-enabled',
  crt: 'dmg-portfolio:crt-enabled',
  theme: 'dmg-portfolio:theme',
} as const;

const RetroContext = createContext<RetroContextValue | null>(null);

function readStoredBoolean(key: string, fallback: boolean): boolean {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
    return fallback;
  } catch {
    return fallback;
  }
}

function readStoredTheme(): HardwareTheme {
  if (typeof window === 'undefined') {
    return 'blueprint';
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.theme);
    if (raw && THEME_ORDER.includes(raw as HardwareTheme)) {
      return raw as HardwareTheme;
    }
    return 'blueprint';
  } catch {
    return 'blueprint';
  }
}

function writeStoredValue(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as Window & { webkitAudioContext?: typeof AudioContext };
  return window.AudioContext ?? win.webkitAudioContext ?? null;
}

export function RetroProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    readStoredBoolean(STORAGE_KEYS.sound, false),
  );
  const [crtEnabled, setCrtEnabled] = useState<boolean>(() =>
    readStoredBoolean(STORAGE_KEYS.crt, false),
  );
  const [theme, setThemeState] = useState<HardwareTheme>(() => readStoredTheme());
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = theme;
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', THEME_CANVAS_COLORS[theme]);
      }
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    setPrefersReducedMotion(mediaQuery.matches);
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const triggerSquareTone = useCallback((type: SoundEffectType) => {
    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) return;

    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'hover') {
        osc.frequency.setValueAtTime(660, now);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
        osc.start(now);
        osc.stop(now + 0.042);
      } else if (type === 'click') {
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.setValueAtTime(880, now + 0.025);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.075);
      } else {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(783.99, now + 0.055);
        osc.frequency.setValueAtTime(1046.5, now + 0.11);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch {
      // Ignore Web Audio autoplay/hardware errors cleanly
    }
  }, []);

  const playBlip = useCallback(
    (type: SoundEffectType) => {
      if (!soundEnabled || prefersReducedMotion) return;
      triggerSquareTone(type);
    },
    [soundEnabled, prefersReducedMotion, triggerSquareTone],
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      writeStoredValue(STORAGE_KEYS.sound, String(next));
      if (next && !prefersReducedMotion) {
        triggerSquareTone('click');
      }
      return next;
    });
  }, [prefersReducedMotion, triggerSquareTone]);

  const toggleCrt = useCallback(() => {
    setCrtEnabled((prev) => {
      const next = !prev;
      writeStoredValue(STORAGE_KEYS.crt, String(next));
      if (soundEnabled && !prefersReducedMotion) {
        triggerSquareTone('click');
      }
      return next;
    });
  }, [soundEnabled, prefersReducedMotion, triggerSquareTone]);

  const setTheme = useCallback(
    (nextTheme: HardwareTheme) => {
      setThemeState(nextTheme);
      writeStoredValue(STORAGE_KEYS.theme, nextTheme);
      if (soundEnabled && !prefersReducedMotion) {
        triggerSquareTone('click');
      }
    },
    [soundEnabled, prefersReducedMotion, triggerSquareTone],
  );

  const cycleTheme = useCallback(() => {
    setThemeState((prev) => {
      const idx = THEME_ORDER.indexOf(prev);
      const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
      writeStoredValue(STORAGE_KEYS.theme, next);
      if (soundEnabled && !prefersReducedMotion) {
        triggerSquareTone('click');
      }
      return next;
    });
  }, [soundEnabled, prefersReducedMotion, triggerSquareTone]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const value = useMemo<RetroContextValue>(
    () => ({
      soundEnabled,
      crtEnabled,
      theme,
      prefersReducedMotion,
      toggleSound,
      toggleCrt,
      cycleTheme,
      setTheme,
      playBlip,
    }),
    [
      soundEnabled,
      crtEnabled,
      theme,
      prefersReducedMotion,
      toggleSound,
      toggleCrt,
      cycleTheme,
      setTheme,
      playBlip,
    ],
  );

  return <RetroContext.Provider value={value}>{children}</RetroContext.Provider>;
}

export function useRetro(): RetroContextValue {
  const ctx = useContext(RetroContext);
  if (!ctx) {
    throw new Error('useRetro must be used within a RetroProvider');
  }
  return ctx;
}
