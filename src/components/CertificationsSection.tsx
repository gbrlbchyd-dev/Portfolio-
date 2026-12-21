import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { CERTIFICATIONS, CREDENTIAL_FILTERS } from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { CredentialFilter } from '../types/portfolio';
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
  const [selectedFilter, setSelectedFilter] = useState<CredentialFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<{
    id: string;
    state: 'copied' | 'failed';
  } | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTimerRef = useRef<number | null>(null);

  const visibleItems =
    selectedFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.kind === selectedFilter);

  const total = visibleItems.length;
  const safeActiveIndex = Math.min(activeIndex, Math.max(total - 1, 0));
  const dotWindow = getDotWindow(safeActiveIndex, total);
  const visibleDotIndices = Array.from(
    { length: total > 0 ? dotWindow.end - dotWindow.start + 1 : 0 },
    (_, offset) => dotWindow.start + offset,
  );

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
        const item = visibleItems[wrapped];
        if (item) {
          setStatusMessage(
            `Slide ${wrapped + 1} of ${total}: ${item.title}`,
          );
        }
      }
    },
    [total, visibleItems, prefersReducedMotion],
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
      }
    };
  }, [syncIndexFromScroll]);

  const handleFilterChange = (nextFilter: CredentialFilter) => {
    playBlip('click');
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }
    setSelectedFilter(nextFilter);
    setActiveIndex(0);
    setPreviewIndex(null);
    setStatusMessage('');
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: 0,
        behavior: 'instant' as ScrollBehavior,
      });
    }
  };

  const handleCopyId = async (id: string, credentialId: string) => {
    const ok = await copyTextToClipboard(credentialId);
    playBlip(ok ? 'success' : 'click');
    setCopyStatus({ id, state: ok ? 'copied' : 'failed' });
    window.setTimeout(() => setCopyStatus(null), 2200);
  };

  const handlePreviewOpen = (idx: number) => {
    playBlip('click');
    scrollToSlide(idx, false);
    setPreviewIndex(idx);
  };

  const handlePreviewNavigate = useCallback(
    (nextIdx: number) => {
      setPreviewIndex(nextIdx);
      scrollToSlide(nextIdx, true);
    },
    [scrollToSlide],
  );

  const isLoopable = total >= 3;
  const disablePrev = !isLoopable && safeActiveIndex <= 0;
  const disableNext = !isLoopable && safeActiveIndex >= total - 1;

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
          className="font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink whitespace-nowrap"
        >
          04 / CERTIFICATIONS
        </h2>
        <div className="h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      {/* Compact Filter Bar + Carousel Prev/Next Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter credentials by type"
        >
          {CREDENTIAL_FILTERS.map((filter) => {
            const isSelected = selectedFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleFilterChange(filter.id)}
                onMouseEnter={() => playBlip('hover')}
                className="pixel-filter-pill"
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <span className="font-pixel text-pixel-xs text-dmg-ink-secondary tabular-nums">
          {total > 0
            ? `${padIndex(safeActiveIndex + 1)} / ${padIndex(total)}`
            : '00 / 00'}
        </span>
      </div>

      {/* Horizontal Landscape Certificate Carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Certifications and training carousel"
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
          {visibleItems.map((entry, idx) => {
            const isActive = idx === safeActiveIndex;
            const entryStatus =
              copyStatus?.id === entry.id ? copyStatus.state : null;
            const hasImage = Boolean(
              entry.imageSrc && entry.imageSrc.trim().length > 0,
            );
            const hasValidUrl = Boolean(
              entry.credentialUrl && /^https?:\/\//i.test(entry.credentialUrl),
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
                          alt={entry.imageAlt || `${entry.title} certificate`}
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
                            void handleCopyId(entry.id, entry.credentialId!);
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
                const entry = visibleItems[idx];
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
                  Showing dots {dotWindow.start + 1} to {dotWindow.end + 1} of{' '}
                  {total}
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

      {previewIndex !== null && (
        <Suspense fallback={null}>
          <CertificatePreviewModal
            entries={visibleItems}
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
