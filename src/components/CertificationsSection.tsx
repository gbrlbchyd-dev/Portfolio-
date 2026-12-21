import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { BADGES, CERTIFICATIONS, CREDENTIAL_TABS } from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { CredentialTab } from '../types/portfolio';
import { copyTextToClipboard } from '../utils/clipboard';
import {
  PixelChevronLeftIcon,
  PixelChevronRightIcon,
  PixelCopyIcon,
  PixelExternalIcon,
  PixelEyeIcon,
  PixelImageIcon,
} from './PixelArtwork';

const CertificatePreviewModal = lazy(
  () => import('./CertificatePreviewModal'),
);

function padIndex(value: number): string {
  return String(value).padStart(2, '0');
}

const MAX_VISIBLE_DOTS = 5;
const INITIAL_BADGES_LIMIT = 8;

function getDotWindow(activeIdx: number, total: number) {
  if (total <= MAX_VISIBLE_DOTS) {
    return {
      start: 0,
      end: Math.max(total - 1, 0),
      hasMoreLeft: false,
      hasMoreRight: false,
    };
  }
  const half = Math.floor(MAX_VISIBLE_DOTS / 2);
  const start = Math.max(
    0,
    Math.min(activeIdx - half, total - MAX_VISIBLE_DOTS),
  );
  const end = start + MAX_VISIBLE_DOTS - 1;
  return {
    start,
    end,
    hasMoreLeft: start > 0,
    hasMoreRight: end < total - 1,
  };
}

export function CertificationsSection() {
  const { playBlip, prefersReducedMotion } = useRetro();
  const [activeTab, setActiveTab] = useState<CredentialTab>('certificates');
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAllBadges, setShowAllBadges] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<{
    id: string;
    state: 'copied' | 'failed';
  } | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTimerRef = useRef<number | null>(null);
  const tabRefs = useRef<Record<CredentialTab, HTMLButtonElement | null>>({
    certificates: null,
    badges: null,
  });

  const total = CERTIFICATIONS.length;
  const safeActiveIndex = Math.min(activeIndex, Math.max(total - 1, 0));
  const dotWindow = getDotWindow(safeActiveIndex, total);
  const visibleDotIndices = Array.from(
    { length: total > 0 ? dotWindow.end - dotWindow.start + 1 : 0 },
    (_, offset) => dotWindow.start + offset,
  );

  const displayedBadges = showAllBadges
    ? BADGES
    : BADGES.slice(0, INITIAL_BADGES_LIMIT);
  const modalEntries = activeTab === 'certificates' ? CERTIFICATIONS : BADGES;

  const scrollToSlide = useCallback(
    (index: number, announce = true) => {
      if (total === 0) return;
      const wrapped = ((index % total) + total) % total;
      setActiveIndex(wrapped);
      const slide = slideRefs.current[wrapped];
      const track = trackRef.current;
      if (slide && track) {
        const targetLeft = slide.offsetLeft - track.offsetLeft;
        track.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
      if (announce) {
        const item = CERTIFICATIONS[wrapped];
        if (item) {
          setStatusMessage(
            `Slide ${wrapped + 1} of ${total}: ${item.title}`,
          );
        }
      }
    },
    [total, prefersReducedMotion],
  );

  // Sync active index cleanly after user-initiated horizontal swipe/scroll
  const syncIndexFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || total === 0) return;
    const trackLeft = track.scrollLeft;
    let nearest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < total; i += 1) {
      const slide = slideRefs.current[i];
      if (!slide) continue;
      const dist = Math.abs(slide.offsetLeft - track.offsetLeft - trackLeft);
      if (dist < bestDist) {
        bestDist = dist;
        nearest = i;
      }
    }
    setActiveIndex((prev) => (prev === nearest ? prev : nearest));
  }, [total]);

  useEffect(() => {
    if (activeTab !== 'certificates') return;
    const track = trackRef.current;
    if (!track) return;

    const handleScrollEnd = () => syncIndexFromScroll();
    const handleScroll = () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        syncIndexFromScroll();
        scrollTimerRef.current = null;
      }, 120);
    };

    const supportsScrollEnd = 'onscrollend' in window;
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleScrollEnd, { passive: true });
    } else {
      track.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleScrollEnd);
      } else {
        track.removeEventListener('scroll', handleScroll);
      }
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
    };
  }, [activeTab, syncIndexFromScroll]);

  const handleTabChange = (nextTab: CredentialTab) => {
    if (nextTab === activeTab) return;
    playBlip('click');
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }
    setActiveTab(nextTab);
    setPreviewIndex(null);
    setStatusMessage('');
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentTab: CredentialTab,
  ) => {
    const idx = CREDENTIAL_TABS.findIndex((t) => t.id === currentTab);
    let nextIdx = idx;
    if (event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % CREDENTIAL_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + CREDENTIAL_TABS.length) % CREDENTIAL_TABS.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = CREDENTIAL_TABS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const nextTab = CREDENTIAL_TABS[nextIdx].id;
    handleTabChange(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  const handleCopyId = async (id: string, credentialId: string) => {
    const ok = await copyTextToClipboard(credentialId);
    playBlip(ok ? 'success' : 'click');
    setCopyStatus({ id, state: ok ? 'copied' : 'failed' });
    window.setTimeout(() => setCopyStatus(null), 2200);
  };

  const handlePreviewOpen = (idx: number) => {
    playBlip('click');
    if (activeTab === 'certificates') {
      scrollToSlide(idx, false);
    }
    setPreviewIndex(idx);
  };

  const handlePreviewNavigate = useCallback(
    (nextIdx: number) => {
      setPreviewIndex(nextIdx);
      if (activeTab === 'certificates') {
        scrollToSlide(nextIdx, true);
      }
    },
    [activeTab, scrollToSlide],
  );

  const isLoopable = total >= 3;
  const disablePrev = !isLoopable && safeActiveIndex <= 0;
  const disableNext = !isLoopable && safeActiveIndex >= total - 1;

  const badgeCountLabel =
    BADGES.length > INITIAL_BADGES_LIMIT && !showAllBadges
      ? `${padIndex(INITIAL_BADGES_LIMIT)} / ${padIndex(BADGES.length)} SHOWN`
      : `${padIndex(BADGES.length)} ${BADGES.length === 1 ? 'BADGE' : 'BADGES'}`;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="cv-section mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Header + 2px Horizontal Divider */}
      <div data-reveal className="reveal-on-scroll mb-6 flex items-center gap-4">
        <h2
          id="certifications-heading"
          className="font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink sm:whitespace-nowrap"
        >
          04 / CERTIFICATIONS &amp; BADGES
        </h2>
        <div className="hidden sm:block h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      {/* WAI-ARIA 2-Tab Switcher (Certificates / Badges) + Live Readout */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Browse certificates or digital badges"
        >
          {CREDENTIAL_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            const count =
              tab.id === 'certificates' ? CERTIFICATIONS.length : BADGES.length;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleTabChange(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, tab.id)}
                onMouseEnter={() => playBlip('hover')}
                className="pixel-filter-pill gap-2"
              >
                <span>{tab.label}</span>
                <span className="cert-tab-count tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        <span className="font-pixel text-pixel-xs text-dmg-ink-secondary tabular-nums">
          {activeTab === 'certificates'
            ? total > 0
              ? `${padIndex(safeActiveIndex + 1)} / ${padIndex(total)}`
              : '00 / 00'
            : badgeCountLabel}
        </span>
      </div>

      {/* Panel 1: Horizontal Landscape Certificate Carousel */}
      {activeTab === 'certificates' && (
        <div
          id="panel-certificates"
          role="tabpanel"
          aria-labelledby="tab-certificates"
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Certificates carousel"
            className="cert-carousel"
          >
            {/* Scroll-Snap Horizontal Landscape Track */}
            <div
              ref={trackRef}
              tabIndex={0}
              role="group"
              aria-label="Certificate slides"
              onKeyDown={(e) => {
                if (total <= 1) return;
                if (e.key === 'ArrowLeft') {
                  if (disablePrev) return;
                  e.preventDefault();
                  playBlip('click');
                  scrollToSlide(safeActiveIndex - 1);
                } else if (e.key === 'ArrowRight') {
                  if (disableNext) return;
                  e.preventDefault();
                  playBlip('click');
                  scrollToSlide(safeActiveIndex + 1);
                } else if (e.key === 'Home') {
                  e.preventDefault();
                  playBlip('click');
                  scrollToSlide(0);
                } else if (e.key === 'End') {
                  e.preventDefault();
                  playBlip('click');
                  scrollToSlide(total - 1);
                }
              }}
              className="cert-carousel-track"
            >
              {CERTIFICATIONS.map((entry, idx) => {
                const isActive = idx === safeActiveIndex;
                const entryStatus =
                  copyStatus?.id === entry.id ? copyStatus.state : null;
                const hasImage = Boolean(
                  entry.imageSrc && entry.imageSrc.trim().length > 0,
                );
                const hasValidUrl = Boolean(
                  entry.credentialUrl &&
                    /^https?:\/\//i.test(entry.credentialUrl),
                );

                return (
                  <article
                    key={entry.id}
                    ref={(el) => {
                      slideRefs.current[idx] = el;
                    }}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} of ${total}: ${entry.title}`}
                    data-active={isActive ? 'true' : 'false'}
                    onClick={() => {
                      if (!isActive) {
                        playBlip('click');
                        scrollToSlide(idx);
                      }
                    }}
                    className="cert-slide pixel-box p-4 sm:p-5"
                  >
                    <div className="cert-slide-grid">
                      {/* Left: Landscape Certificate Thumbnail Preview Trigger */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePreviewOpen(idx);
                        }}
                        onMouseEnter={() => playBlip('hover')}
                        aria-label={`Preview certificate: ${entry.title}`}
                        className="cert-thumb-btn group"
                      >
                        <div className="cert-thumb-frame">
                          {hasImage ? (
                            <img
                              src={entry.imageSrc}
                              alt={
                                entry.imageAlt || `${entry.title} certificate`
                              }
                              loading="lazy"
                              decoding="async"
                              className="pixel-photo h-full w-full object-contain bg-dmg-input"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                              <PixelImageIcon className="h-8 w-8 text-dmg-ink-secondary" />
                              <span className="font-pixel text-xs text-dmg-ink">
                                CERT IMAGE
                              </span>
                              <span className="font-pixel-body text-xs text-dmg-ink-secondary">
                                Click to preview
                              </span>
                            </div>
                          )}
                        </div>
                      </button>

                      {/* Right: Credential Metadata & Action Bar */}
                      <div className="flex min-w-0 flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`px-2 py-0.5 border-2 border-dmg-ink font-pixel-body text-xs font-bold uppercase ${
                                entry.kind === 'certification'
                                  ? 'bg-dmg-accent text-dmg-btn-primary-ink'
                                  : 'bg-dmg-input text-dmg-ink'
                              }`}
                            >
                              {entry.kind === 'certification'
                                ? 'Certification'
                                : 'Training'}
                            </span>
                            <span className="font-pixel-body text-xs font-bold text-dmg-ink-secondary">
                              Issued {entry.issued}
                              {entry.expires ? ` · ${entry.expires}` : ''}
                              {entry.duration ? ` · ${entry.duration}` : ''}
                            </span>
                          </div>

                          <h3 className="mt-3 font-pixel text-pixel-sm sm:text-pixel-base text-dmg-ink heading-balance">
                            {entry.title}
                          </h3>

                          <p className="mt-1.5 font-pixel-body text-body-sm font-bold text-dmg-ink-secondary">
                            {entry.issuer}
                          </p>

                          {entry.credentialId && (
                            <p className="mt-2 font-pixel-body text-xs text-dmg-ink-secondary">
                              ID:{' '}
                              <span className="font-bold text-dmg-ink break-all">
                                {entry.credentialId}
                              </span>
                            </p>
                          )}

                          <ul
                            className="mt-3 flex flex-wrap gap-2"
                            aria-label={`${entry.title} skills`}
                          >
                            {entry.skills.map((skill) => (
                              <li key={skill} className="pixel-tag">
                                {skill}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t-2 border-dmg-ink/20 pt-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePreviewOpen(idx);
                            }}
                            onMouseEnter={() => playBlip('hover')}
                            className="pixel-btn pixel-btn--primary text-xs"
                          >
                            <PixelEyeIcon />
                            <span>Preview</span>
                          </button>

                          {entry.credentialId && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                void handleCopyId(
                                  entry.id,
                                  entry.credentialId!,
                                );
                              }}
                              onMouseEnter={() => playBlip('hover')}
                              className="pixel-btn text-xs"
                            >
                              <PixelCopyIcon />
                              <span>
                                {entryStatus === 'copied'
                                  ? 'ID Copied'
                                  : entryStatus === 'failed'
                                    ? 'Copy Failed'
                                    : 'Copy ID'}
                              </span>
                            </button>
                          )}

                          {hasValidUrl && (
                            <a
                              href={entry.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                playBlip('click');
                              }}
                              onMouseEnter={() => playBlip('hover')}
                              className="pixel-btn text-xs"
                            >
                              <span>Verify</span>
                              <PixelExternalIcon />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom-Center Controls: Prev | Windowed 5-Dash Indicator | Next */}
            {total > 1 && (
              <div
                className="cert-controls"
                role="group"
                aria-label="Browse certificates horizontally"
              >
                <button
                  type="button"
                  onClick={() => {
                    playBlip('click');
                    scrollToSlide(safeActiveIndex - 1);
                  }}
                  disabled={disablePrev}
                  aria-label="Previous certificate"
                  className="pixel-btn cert-nav-btn"
                >
                  <PixelChevronLeftIcon />
                </button>

                <nav
                  aria-label="Certificate slides pagination"
                  className="cert-dots"
                >
                  {visibleDotIndices.map((idx) => {
                    const entry = CERTIFICATIONS[idx];
                    const isActive = idx === safeActiveIndex;
                    const isEdgePip =
                      (idx === dotWindow.start && dotWindow.hasMoreLeft) ||
                      (idx === dotWindow.end && dotWindow.hasMoreRight);
                    const size = isActive ? 'active' : isEdgePip ? 'sm' : 'md';
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        aria-current={isActive ? 'true' : undefined}
                        aria-label={`Slide ${idx + 1} of ${total}: ${entry.title}`}
                        onClick={() => {
                          playBlip('click');
                          scrollToSlide(idx);
                        }}
                        onMouseEnter={() => playBlip('hover')}
                        data-size={size}
                        className="cert-dot-btn"
                      >
                        <span className="cert-dot-line" aria-hidden="true" />
                      </button>
                    );
                  })}
                  {total > MAX_VISIBLE_DOTS && (
                    <span className="sr-only">
                      Showing dots {dotWindow.start + 1} to {dotWindow.end + 1}{' '}
                      of {total}
                    </span>
                  )}
                </nav>

                <button
                  type="button"
                  onClick={() => {
                    playBlip('click');
                    scrollToSlide(safeActiveIndex + 1);
                  }}
                  disabled={disableNext}
                  aria-label="Next certificate"
                  className="pixel-btn cert-nav-btn"
                >
                  <PixelChevronRightIcon />
                </button>
              </div>
            )}

            <p className="sr-only" role="status" aria-live="polite">
              {statusMessage}
            </p>
          </div>
        </div>
      )}

      {/* Panel 2: Responsive 1:1 Trophy-Case Digital Badge Grid */}
      {activeTab === 'badges' && (
        <div
          id="panel-badges"
          role="tabpanel"
          aria-labelledby="tab-badges"
        >
          {BADGES.length === 0 ? (
            <div className="pixel-box p-6 text-center">
              <p className="font-pixel text-pixel-sm text-dmg-ink">
                BADGE CASE READY
              </p>
              <p className="mx-auto mt-2 max-w-md font-pixel-body text-sm text-dmg-ink-secondary">
                Save badge images to{' '}
                <code className="border border-dmg-ink/40 bg-dmg-input px-1 py-0.5 text-xs font-bold text-dmg-ink">
                  public/assets/badges/
                </code>{' '}
                and add entries to{' '}
                <code className="font-bold text-dmg-ink">BADGES</code> in{' '}
                <code className="font-bold text-dmg-ink">
                  src/data/projects.ts
                </code>
                .
              </p>
            </div>
          ) : (
            <>
              <div className="cert-badge-grid">
                {displayedBadges.map((badge, idx) => {
                  const hasImage = Boolean(
                    badge.imageSrc && badge.imageSrc.trim().length > 0,
                  );
                  const hasValidUrl = Boolean(
                    badge.credentialUrl &&
                      /^https?:\/\//i.test(badge.credentialUrl),
                  );

                  return (
                    <article
                      key={badge.id}
                      className="cert-badge-card pixel-box p-4"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => handlePreviewOpen(idx)}
                          onMouseEnter={() => playBlip('hover')}
                          aria-label={`Preview badge: ${badge.title}`}
                          className="cert-badge-plinth-btn"
                        >
                          <div className="cert-badge-plinth">
                            {hasImage ? (
                              <img
                                src={badge.imageSrc}
                                alt={badge.imageAlt || `${badge.title} badge`}
                                width={128}
                                height={128}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-contain"
                              />
                            ) : (
                              <PixelImageIcon className="h-10 w-10 text-dmg-ink-secondary" />
                            )}
                          </div>
                        </button>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5">
                          <span className="font-pixel-body text-xs font-bold uppercase text-dmg-ink-secondary">
                            {badge.issuer}
                          </span>
                          <span className="font-pixel-body text-xs font-bold text-dmg-ink-secondary">
                            {badge.issued}
                          </span>
                        </div>

                        {badge.platform && badge.platform !== badge.issuer && (
                          <p className="mt-0.5 font-pixel-body text-xs text-dmg-ink-secondary">
                            {badge.platform}
                          </p>
                        )}

                        <h3 className="mt-2 font-pixel text-pixel-xs sm:text-pixel-sm text-dmg-ink heading-balance">
                          {badge.title}
                        </h3>

                        <ul
                          className="mt-2.5 flex flex-wrap gap-1.5"
                          aria-label={`${badge.title} skills`}
                        >
                          {badge.skills.slice(0, 3).map((skill) => (
                            <li key={skill} className="pixel-tag text-xs">
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t-2 border-dmg-ink/20 pt-3">
                        <button
                          type="button"
                          onClick={() => handlePreviewOpen(idx)}
                          onMouseEnter={() => playBlip('hover')}
                          className="pixel-btn text-xs flex-1"
                        >
                          <PixelEyeIcon />
                          <span>Preview</span>
                        </button>

                        {hasValidUrl && (
                          <a
                            href={badge.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playBlip('click')}
                            onMouseEnter={() => playBlip('hover')}
                            className="pixel-btn pixel-btn--primary text-xs flex-1"
                          >
                            <span>Verify</span>
                            <PixelExternalIcon />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {BADGES.length > INITIAL_BADGES_LIMIT && (
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      playBlip('click');
                      setShowAllBadges((prev) => !prev);
                    }}
                    onMouseEnter={() => playBlip('hover')}
                    className="pixel-btn text-xs"
                  >
                    {showAllBadges
                      ? 'Show Fewer Badges'
                      : `Show All Badges (${BADGES.length})`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {previewIndex !== null && (
        <Suspense fallback={null}>
          <CertificatePreviewModal
            entries={modalEntries}
            activeIndex={previewIndex}
            copyStatus={copyStatus}
            onCopyId={(id, credentialId) => {
              void handleCopyId(id, credentialId);
            }}
            onNavigate={handlePreviewNavigate}
            onClose={() => setPreviewIndex(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
