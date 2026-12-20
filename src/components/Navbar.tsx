import { useCallback, useEffect, useRef, useState } from 'react';
import {
  NAV_ITEMS,
  PROFILE,
  THEME_LABELS,
} from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { NavSectionId } from '../types/portfolio';
import {
  PixelCharacterSprite,
  PixelCrtIcon,
  PixelDownloadIcon,
  PixelMenuIcon,
  PixelMusicIcon,
  PixelSpeakerIcon,
} from './PixelArtwork';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  onOpenResume: () => void;
}

const DRAWER_EXIT_MS = 220;
const SPRITE_TAP_TARGET = 7;
const SPRITE_TAP_WINDOW_MS = 3000;

export function Navbar({
  activeSection,
  onNavigate,
  onOpenResume,
}: NavbarProps) {
  const {
    soundEnabled,
    bgmEnabled,
    crtEnabled,
    theme,
    availableThemes,
    prefersReducedMotion,
    toggleSound,
    toggleBgm,
    toggleCrt,
    cycleTheme,
    unlockSecret,
    playBlip,
  } = useRetro();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerClosing, setDrawerClosing] = useState(false);
  const [bgmToastVisible, setBgmToastVisible] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const bgmMountedRef = useRef(false);
  const bgmToastTimerRef = useRef<number | null>(null);
  const spriteTapCountRef = useRef(0);
  const spriteTapTimerRef = useRef<number | null>(null);

  const nextTheme =
    availableThemes[(availableThemes.indexOf(theme) + 1) % availableThemes.length];

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openDrawer = useCallback(() => {
    clearCloseTimer();
    setDrawerClosing(false);
    setMobileMenuOpen(true);
  }, [clearCloseTimer]);

  const closeDrawer = useCallback(
    (restoreFocus = false) => {
      if (!mobileMenuOpen && !drawerClosing) return;
      clearCloseTimer();
      setDrawerClosing(true);
      const delay = prefersReducedMotion ? 100 : DRAWER_EXIT_MS;
      closeTimerRef.current = window.setTimeout(() => {
        setMobileMenuOpen(false);
        setDrawerClosing(false);
        closeTimerRef.current = null;
        if (restoreFocus) {
          menuButtonRef.current?.focus();
        }
      }, delay);
    },
    [mobileMenuOpen, drawerClosing, prefersReducedMotion, clearCloseTimer],
  );

  const toggleDrawer = useCallback(() => {
    playBlip('click');
    if (mobileMenuOpen && !drawerClosing) {
      closeDrawer(false);
    } else {
      openDrawer();
    }
  }, [mobileMenuOpen, drawerClosing, closeDrawer, openDrawer, playBlip]);

  useEffect(() => {
    return () => {
      clearCloseTimer();
      if (spriteTapTimerRef.current !== null) {
        window.clearTimeout(spriteTapTimerRef.current);
      }
    };
  }, [clearCloseTimer]);

  const handleNavClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, id: NavSectionId) => {
      event.preventDefault();
      playBlip('click');
      if (mobileMenuOpen) {
        closeDrawer(false);
      }
      onNavigate(id);
    },
    [playBlip, mobileMenuOpen, closeDrawer, onNavigate],
  );

  const handleSpriteTap = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      handleNavClick(event, 'home');
      spriteTapCountRef.current += 1;
      if (spriteTapTimerRef.current !== null) {
        window.clearTimeout(spriteTapTimerRef.current);
      }
      if (spriteTapCountRef.current >= SPRITE_TAP_TARGET) {
        spriteTapCountRef.current = 0;
        spriteTapTimerRef.current = null;
        unlockSecret('konami');
        return;
      }
      spriteTapTimerRef.current = window.setTimeout(() => {
        spriteTapCountRef.current = 0;
        spriteTapTimerRef.current = null;
      }, SPRITE_TAP_WINDOW_MS);
    },
    [handleNavClick, unlockSecret],
  );

  // Close overlay on Escape (returning focus to burger button) or resize >= xl
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        playBlip('click');
        closeDrawer(true);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        clearCloseTimer();
        setMobileMenuOpen(false);
        setDrawerClosing(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen, closeDrawer, clearCloseTimer, playBlip]);

  // Brief non-blocking "Now playing" cue when BGM turns ON (skips initial mount)
  useEffect(() => {
    if (!bgmMountedRef.current) {
      bgmMountedRef.current = true;
      return;
    }
    if (bgmToastTimerRef.current !== null) {
      window.clearTimeout(bgmToastTimerRef.current);
      bgmToastTimerRef.current = null;
    }
    if (bgmEnabled) {
      setBgmToastVisible(true);
      bgmToastTimerRef.current = window.setTimeout(() => {
        setBgmToastVisible(false);
        bgmToastTimerRef.current = null;
      }, 2600);
    } else {
      setBgmToastVisible(false);
    }
    return () => {
      if (bgmToastTimerRef.current !== null) {
        window.clearTimeout(bgmToastTimerRef.current);
        bgmToastTimerRef.current = null;
      }
    };
  }, [bgmEnabled]);

  return (
    <>
      {/* Backdrop scrim behind the sticky header (catches outside clicks without shifting <main>) */}
      {mobileMenuOpen && (
        <div
          className="nav-overlay-scrim xl:hidden"
          data-closing={drawerClosing ? '' : undefined}
          aria-hidden="true"
          onClick={() => {
            playBlip('click');
            closeDrawer(true);
          }}
        />
      )}

      <header className="sticky top-2 z-40 px-4 pt-2 sm:px-6">
        <div className="pixel-box mx-auto max-w-6xl px-2.5 py-1.5 sm:px-3.5">
          <div className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-2">
            {/* Left: 24x24 Sprite + Handle + Availability Pill */}
            <div className="flex items-center gap-2 min-w-0 shrink-0">
              <a
                href="#home"
                onClick={handleSpriteTap}
                onMouseEnter={() => playBlip('hover')}
                className="flex items-center gap-2 shrink-0"
                aria-label={`${PROFILE.name} — Home`}
              >
                <PixelCharacterSprite className="pixel-art-tinted h-6 w-6" />
              </a>
              <div className="flex flex-col items-start gap-0.5 min-w-0">
                <span className="font-pixel text-pixel-xs sm:text-pixel-sm text-dmg-ink leading-none whitespace-nowrap">
                  {PROFILE.handle}
                </span>
                <span className="inline-block bg-dmg-accent px-1.5 py-0.5 font-pixel-body text-xs font-bold tracking-wide text-dmg-btn-primary-ink leading-none uppercase whitespace-nowrap">
                  {PROFILE.statusBadge}
                </span>
              </div>
            </div>

            {/* Center: Semantic Primary Navigation (expanded at xl to avoid crowding) */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-3 2xl:gap-4"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, item.id)}
                    onMouseEnter={() => playBlip('hover')}
                    className={`relative py-2 font-pixel-body text-sm font-bold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-dmg-ink'
                        : 'text-dmg-ink-secondary hover:text-dmg-ink'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-1 h-[2px] bg-dmg-ink"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right: Resume CTA + Compact Horizontal SFX / CRT / PAL Row */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  playBlip('click');
                  if (mobileMenuOpen) closeDrawer(false);
                  onOpenResume();
                }}
                onMouseEnter={() => playBlip('hover')}
                className="pixel-btn text-pixel-xs sm:text-pixel-sm px-3"
              >
                <span>Resume</span>
                <PixelDownloadIcon />
              </button>

              <div
                className="hidden sm:flex items-center gap-1 border-l-2 border-dmg-ink/30 pl-2"
                role="group"
                aria-label="Audio, display, and color palette preferences"
              >
                <button
                  type="button"
                  aria-pressed={bgmEnabled}
                  aria-label={`Background music: ${bgmEnabled ? 'on' : 'off'}`}
                  title={`BGM: ${bgmEnabled ? 'ON' : 'OFF'}`}
                  onClick={toggleBgm}
                  className="pixel-toggle pixel-toggle--icon"
                >
                  <PixelMusicIcon muted={!bgmEnabled} />
                </button>
                <button
                  type="button"
                  aria-pressed={soundEnabled}
                  aria-label={`Sound effects: ${soundEnabled ? 'on' : 'off'}`}
                  title={`SFX: ${soundEnabled ? 'ON' : 'OFF'}`}
                  onClick={toggleSound}
                  className="pixel-toggle pixel-toggle--icon"
                >
                  <PixelSpeakerIcon muted={!soundEnabled} />
                </button>
                <button
                  type="button"
                  aria-pressed={crtEnabled}
                  aria-label={`CRT scanline overlay: ${crtEnabled ? 'on' : 'off'}`}
                  title={`CRT: ${crtEnabled ? 'ON' : 'OFF'}`}
                  onClick={toggleCrt}
                  className="pixel-toggle pixel-toggle--icon"
                >
                  <PixelCrtIcon active={crtEnabled} />
                </button>
                <button
                  type="button"
                  data-active={theme !== 'blueprint' ? 'true' : 'false'}
                  onClick={cycleTheme}
                  aria-label={`Color palette: ${THEME_LABELS[theme]}. Click to switch to ${THEME_LABELS[nextTheme]}.`}
                  title={`Palette: ${THEME_LABELS[theme]}`}
                  className="pixel-toggle"
                >
                  PAL: {THEME_LABELS[theme]}
                </button>
              </div>

              {/* Mobile / Tablet Nav Drawer Button */}
              <button
                ref={menuButtonRef}
                type="button"
                aria-expanded={mobileMenuOpen && !drawerClosing}
                aria-controls="mobile-nav-drawer"
                aria-label={
                  mobileMenuOpen && !drawerClosing
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
                }
                onClick={toggleDrawer}
                className="pixel-btn xl:hidden px-2.5"
              >
                <PixelMenuIcon open={mobileMenuOpen && !drawerClosing} />
              </button>
            </div>
          </div>
        </div>

        {/* Out-of-flow Overlay Drawer (zero layout shift on <main>) */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            data-closing={drawerClosing ? '' : undefined}
            className="nav-overlay-drawer xl:hidden"
          >
            <div className="pixel-box mx-auto max-w-6xl p-3 sm:p-4">
              <nav
                aria-label="Mobile navigation"
                className="grid grid-cols-2 sm:grid-cols-3 gap-2"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`min-h-[44px] flex items-center justify-center border-2 border-dmg-ink px-3 font-pixel-body text-body-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-dmg-accent text-dmg-btn-primary-ink'
                          : 'bg-dmg-surface text-dmg-ink hover:bg-dmg-surface-hover'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <div
                className="mt-2.5 grid grid-cols-[44px_44px_44px_1fr] gap-2 sm:hidden border-t-2 border-dmg-ink/30 pt-2.5"
                role="group"
                aria-label="Mobile retro preferences"
              >
                <button
                  type="button"
                  aria-pressed={bgmEnabled}
                  aria-label={`Background music: ${bgmEnabled ? 'on' : 'off'}`}
                  title={`BGM: ${bgmEnabled ? 'ON' : 'OFF'}`}
                  onClick={toggleBgm}
                  className="pixel-toggle pixel-toggle--icon min-h-[44px] min-w-[44px] justify-center border-dmg-ink"
                >
                  <PixelMusicIcon muted={!bgmEnabled} />
                </button>
                <button
                  type="button"
                  aria-pressed={soundEnabled}
                  aria-label={`Sound effects: ${soundEnabled ? 'on' : 'off'}`}
                  title={`SFX: ${soundEnabled ? 'ON' : 'OFF'}`}
                  onClick={toggleSound}
                  className="pixel-toggle pixel-toggle--icon min-h-[44px] min-w-[44px] justify-center border-dmg-ink"
                >
                  <PixelSpeakerIcon muted={!soundEnabled} />
                </button>
                <button
                  type="button"
                  aria-pressed={crtEnabled}
                  aria-label={`CRT scanline overlay: ${crtEnabled ? 'on' : 'off'}`}
                  title={`CRT: ${crtEnabled ? 'ON' : 'OFF'}`}
                  onClick={toggleCrt}
                  className="pixel-toggle pixel-toggle--icon min-h-[44px] min-w-[44px] justify-center border-dmg-ink"
                >
                  <PixelCrtIcon active={crtEnabled} />
                </button>
                <button
                  type="button"
                  data-active={theme !== 'blueprint' ? 'true' : 'false'}
                  onClick={cycleTheme}
                  aria-label={`Color palette: ${THEME_LABELS[theme]}. Click to switch to ${THEME_LABELS[nextTheme]}.`}
                  title={`Palette: ${THEME_LABELS[theme]}`}
                  className="pixel-toggle min-h-[44px] justify-center border-dmg-ink"
                >
                  PAL: {THEME_LABELS[theme]}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {bgmToastVisible && (
        <aside
          role="status"
          aria-live="polite"
          className="bgm-toast pixel-box font-pixel-body text-xs font-bold text-dmg-ink"
        >
          <PixelMusicIcon className="h-3.5 w-3.5 text-dmg-accent" />
          <span>Now playing: Littleroot Town</span>
        </aside>
      )}
    </>
  );
}
