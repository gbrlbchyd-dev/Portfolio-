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
import {
  BGM_SRC,
  SECRET_IDS,
  SECRET_LABELS,
  SECRET_THEME,
  THEME_CANVAS_COLORS,
  THEME_ORDER,
  TOTAL_SECRETS,
} from '../data/projects';
import { ChiptuneBgmEngine } from '../utils/chiptuneBgm';
import type {
  HardwareTheme,
  RetroContextValue,
  SecretId,
  SecretToastState,
  SoundEffectType,
} from '../types/portfolio';

const STORAGE_KEYS = {
  sound: 'dmg-portfolio:sound-enabled',
  crt: 'dmg-portfolio:crt-enabled',
  theme: 'dmg-portfolio:theme',
  dmgUnlocked: 'dmg-portfolio:dmg-unlocked',
  secretsFound: 'dmg-portfolio:secrets-found',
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

function readStoredSecrets(): SecretId[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.secretsFound);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SecretId =>
      typeof item === 'string' &&
      (SECRET_IDS as readonly string[]).includes(item),
    );
  } catch {
    return [];
  }
}

function readStoredTheme(dmgUnlocked: boolean): HardwareTheme {
  if (typeof window === 'undefined') {
    return 'blueprint';
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.theme);
    if (raw === SECRET_THEME && dmgUnlocked) {
      return SECRET_THEME;
    }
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
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(false);
  const [crtEnabled, setCrtEnabled] = useState<boolean>(() =>
    readStoredBoolean(STORAGE_KEYS.crt, false),
  );
  const [dmgUnlocked, setDmgUnlocked] = useState<boolean>(() =>
    readStoredBoolean(STORAGE_KEYS.dmgUnlocked, false),
  );
  const [discoveredSecrets, setDiscoveredSecrets] = useState<SecretId[]>(() =>
    readStoredSecrets(),
  );
  const [theme, setThemeState] = useState<HardwareTheme>(() =>
    readStoredTheme(readStoredBoolean(STORAGE_KEYS.dmgUnlocked, false)),
  );
  const [secretToast, setSecretToast] = useState<SecretToastState | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgmRef = useRef<ChiptuneBgmEngine | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const availableThemes = useMemo<HardwareTheme[]>(
    () => (dmgUnlocked ? [...THEME_ORDER, SECRET_THEME] : [...THEME_ORDER]),
    [dmgUnlocked],
  );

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
    if (typeof document === 'undefined') return;
    if (bgmEnabled) {
      document.documentElement.dataset.bgm = 'playing';
    } else {
      delete document.documentElement.dataset.bgm;
    }
  }, [bgmEnabled]);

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

  const dismissSecretToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setSecretToast(null);
  }, []);

  const showToast = useCallback((toast: SecretToastState) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setSecretToast(toast);
    toastTimerRef.current = window.setTimeout(() => {
      setSecretToast(null);
      toastTimerRef.current = null;
    }, 4500);
  }, []);

  const unlockSecret = useCallback(
    (id: SecretId, customMessage?: string) => {
      if (id === 'konami') {
        setDmgUnlocked(true);
        writeStoredValue(STORAGE_KEYS.dmgUnlocked, 'true');
        setThemeState(SECRET_THEME);
        writeStoredValue(STORAGE_KEYS.theme, SECRET_THEME);
      }

      setDiscoveredSecrets((prev) => {
        const alreadyFound = prev.includes(id);
        const next = alreadyFound ? prev : [...prev, id];
        if (!alreadyFound) {
          writeStoredValue(STORAGE_KEYS.secretsFound, JSON.stringify(next));
          if (soundEnabled && !prefersReducedMotion) {
            triggerSquareTone('success');
          }
          showToast({
            id,
            message: customMessage || SECRET_LABELS[id],
            count: next.length,
            total: TOTAL_SECRETS,
          });
        } else if (id === 'konami') {
          if (soundEnabled && !prefersReducedMotion) {
            triggerSquareTone('success');
          }
          showToast({
            id,
            message: customMessage || 'CLASSIC DMG PALETTE ACTIVE',
            count: next.length,
            total: TOTAL_SECRETS,
          });
        }
        return next;
      });
    },
    [soundEnabled, prefersReducedMotion, triggerSquareTone, showToast],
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

  const toggleBgm = useCallback(() => {
    if (!bgmRef.current) {
      bgmRef.current = new ChiptuneBgmEngine(BGM_SRC);
    }
    const next = !bgmEnabled;
    if (next) {
      bgmRef.current.start();
    } else {
      bgmRef.current.pause();
    }
    if (soundEnabled && !prefersReducedMotion) {
      triggerSquareTone('click');
    }
    setBgmEnabled(next);
  }, [bgmEnabled, soundEnabled, prefersReducedMotion, triggerSquareTone]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      if (!bgmRef.current) return;
      if (document.hidden) {
        bgmRef.current.pause();
      } else if (bgmEnabled) {
        bgmRef.current.start();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [bgmEnabled]);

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
      if (nextTheme === SECRET_THEME && !dmgUnlocked) return;
      setThemeState(nextTheme);
      writeStoredValue(STORAGE_KEYS.theme, nextTheme);
      if (soundEnabled && !prefersReducedMotion) {
        triggerSquareTone('click');
      }
    },
    [dmgUnlocked, soundEnabled, prefersReducedMotion, triggerSquareTone],
  );

  const cycleTheme = useCallback(() => {
    setThemeState((prev) => {
      const idx = availableThemes.indexOf(prev);
      const next = availableThemes[(idx + 1) % availableThemes.length];
      writeStoredValue(STORAGE_KEYS.theme, next);
      if (soundEnabled && !prefersReducedMotion) {
        triggerSquareTone('click');
      }
      return next;
    });
  }, [availableThemes, soundEnabled, prefersReducedMotion, triggerSquareTone]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (bgmRef.current) {
        bgmRef.current.dispose();
        bgmRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const value = useMemo<RetroContextValue>(
    () => ({
      soundEnabled,
      bgmEnabled,
      crtEnabled,
      theme,
      availableThemes,
      dmgUnlocked,
      discoveredSecrets,
      secretToast,
      prefersReducedMotion,
      toggleSound,
      toggleBgm,
      toggleCrt,
      cycleTheme,
      setTheme,
      unlockSecret,
      dismissSecretToast,
      playBlip,
    }),
    [
      soundEnabled,
      bgmEnabled,
      crtEnabled,
      theme,
      availableThemes,
      dmgUnlocked,
      discoveredSecrets,
      secretToast,
      prefersReducedMotion,
      toggleSound,
      toggleBgm,
      toggleCrt,
      cycleTheme,
      setTheme,
      unlockSecret,
      dismissSecretToast,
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
