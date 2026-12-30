import { useCallback, useEffect, useRef, useState } from 'react';
import {
  NAV_ITEMS,
  PROFILE,
  THEME_ACCENT_COLORS,
  THEME_CANVAS_COLORS,
  THEME_LABELS,
} from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { NavSectionId } from '../types/portfolio';
import {
  PixelCaretIcon,
  PixelCharacterSprite,
  PixelCheckIcon,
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
    setTheme,
    unlockSecret,
    playBlip,
  } = useRetro();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerClosing, setDrawerClosing] = useState(false);
  const [themePickerOpen, setThemePickerOpen] = useState(false);
  const [bgmToastVisible, setBgmToastVisible] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const themePickerRef = useRef<HTMLDivElement | null>(null);
  const mobileThemePickerRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const bgmMountedRef = useRef(false);
  const bgmToastTimerRef = useRef<number | null>(null);
  const spriteTapCountRef = useRef(0);
  const spriteTapTimerRef = useRef<number | null>(null);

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
      setThemePickerOpen(false);
      setDrawerClosing(true);
      if (prefersReducedMotion) {
        setMobileMenuOpen(false);
        setDrawerClosing(false);
        if (restoreFocus) {
          menuButtonRef.current?.focus();
        }
        return;
      }
      closeTimerRef.current = window.setTimeout(() => {
        setMobileMenuOpen(false);
        setDrawerClosing(false);
        closeTimerRef.current = null;
        if (restoreFocus) {
          menuButtonRef.current?.focus();
        }
      }, DRAWER_EXIT_MS);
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

  // Dismiss theme swatch menu on outside click or Escape
  useEffect(() => {
    if (!themePickerOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        themePickerRef.current?.contains(target) ||
        mobileThemePickerRef.current?.contains(target)
      ) {
        return;
      }
      setThemePickerOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setThemePickerOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [themePickerOpen]);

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

  // Close overlay on Escape (returning focus to burger button) or resize >= lg
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !themePickerOpen) {
        event.preventDefault();
        playBlip('click');
        closeDrawer(true);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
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
  }, [mobileMenuOpen, themePickerOpen, closeDrawer, clearCloseTimer, playBlip]);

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

  const renderSwatchMenu = (className = '') => (
    <div
      role="menu"
      aria-label="Choose color palette"
      className={`theme-popover ${className}`}
    >
      <p className="mb-2 font-pixel text-xs text-dmg-ink-secondary uppercase tracking-wide">
        Color Palette
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        {availableThemes.map((t) => {
          const isSelected = theme === t;
          return (
            <button
              key={t}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              onClick={() => {
                setTheme(t);
                setThemePickerOpen(false);
              }}
              onMouseEnter={() => playBlip('hover')}
              className="theme-swatch-btn"
            >
              <span className="theme-swatch-dot" aria-hidden="true">
                <span style={{ backgroundColor: THEME_CANVAS_COLORS[t] }} />
                <span style={{ backgroundColor: THEME_ACCENT_COLORS[t] }} />
              </span>
              <span className="flex-1 truncate">{THEME_LABELS[t]}</span>
              {isSelected && (
                <PixelCheckIcon className="h-3.5 w-3.5 text-dmg-accent" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Backdrop scrim behind the sticky header (catches outside clicks without shifting <main>) */}
      {mobileMenuOpen && (
        <div
          className="nav-overlay-scrim lg:hidden"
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
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2">
            {/* Left: 24x24 Sprite + Short Handle + Availability Pill */}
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

            {/* Tablet-only live section indicator (zero extra vertical height) */}
            {(() => {
              const activeIdx = Math.max(
                0,
                NAV_ITEMS.findIndex((item) => item.id === activeSection),
              );
              const activeItem = NAV_ITEMS[activeIdx] ?? NAV_ITEMS[0];
              const code = String(activeIdx).padStart(2, '0');
              return (
                <button
                  type="button"
                  onClick={toggleDrawer}
                  aria-controls="mobile-nav-drawer"
                  aria-expanded={mobileMenuOpen && !drawerClosing}
                  aria-label={`Current section: ${activeItem.label}. Open navigation menu.`}
                  className="hidden sm:inline-flex lg:hidden items-center gap-1.5 border-2 border-dmg-ink/40 bg-dmg-input px-2.5 py-1 font-pixel-body text-xs font-bold uppercase tracking-wide text-dmg-ink whitespace-nowrap hover:border-dmg-ink hover:bg-dmg-surface-hover"
                >
                  <span className="text-dmg-accent tabular-nums">{code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.label}</span>
                </button>
              );
            })()}

            {/* Center: Semantic Primary Navigation (expanded at lg / 1024px) */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-2.5 xl:gap-4"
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

            {/* Right: Resume CTA + Compact Horizontal BGM / SFX / CRT / Palette Picker */}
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

                <div ref={themePickerRef} className="relative">
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={themePickerOpen}
                    data-active={themePickerOpen ? 'true' : 'false'}
                    onClick={() => {
                      playBlip('click');
                      setThemePickerOpen((prev) => !prev);
                    }}
                    aria-label={`Color palette: ${THEME_LABELS[theme]}. Open palette picker.`}
                    title={`Palette: ${THEME_LABELS[theme]}`}
                    className="pixel-toggle min-h-[40px] gap-1.5"
                  >
                    <span className="theme-swatch-dot !w-3.5 !h-3.5" aria-hidden="true">
                      <span style={{ backgroundColor: THEME_CANVAS_COLORS[theme] }} />
                      <span style={{ backgroundColor: THEME_ACCENT_COLORS[theme] }} />
                    </span>
                    <span>{THEME_LABELS[theme]}</span>
                    <PixelCaretIcon open={themePickerOpen} className="h-3.5 w-3.5" />
                  </button>
                  {themePickerOpen &&
                    renderSwatchMenu('absolute right-0 top-[calc(100%+0.5rem)] z-50')}
                </div>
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
                className="pixel-btn lg:hidden px-2.5"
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
            className="nav-overlay-drawer lg:hidden"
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
                ref={mobileThemePickerRef}
                className="mt-2.5 sm:hidden border-t-2 border-dmg-ink/30 pt-2.5"
                role="group"
                aria-label="Mobile retro preferences"
              >
                <div className="grid grid-cols-[44px_44px_44px_1fr] gap-2">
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
                    aria-haspopup="menu"
                    aria-expanded={themePickerOpen}
                    data-active={themePickerOpen ? 'true' : 'false'}
                    onClick={() => {
                      playBlip('click');
                      setThemePickerOpen((prev) => !prev);
                    }}
                    aria-label={`Color palette: ${THEME_LABELS[theme]}. Open palette picker.`}
                    className="pixel-toggle min-h-[44px] justify-center gap-1.5 border-dmg-ink"
                  >
                    <span className="theme-swatch-dot !w-3.5 !h-3.5" aria-hidden="true">
                      <span style={{ backgroundColor: THEME_CANVAS_COLORS[theme] }} />
                      <span style={{ backgroundColor: THEME_ACCENT_COLORS[theme] }} />
                    </span>
                    <span>{THEME_LABELS[theme]}</span>
                    <PixelCaretIcon open={themePickerOpen} className="h-3.5 w-3.5" />
                  </button>
                </div>
                {themePickerOpen && (
                  <div className="mt-2">{renderSwatchMenu('w-full !min-w-0 !max-w-none !shadow-none border-2')}</div>
                )}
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
