import { useCallback, useEffect, useRef, useState } from 'react';
import { CERTIFICATIONS, CREDENTIAL_FILTERS } from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { CredentialFilter } from '../types/portfolio';
import { copyTextToClipboard } from '../utils/clipboard';
import { LinkedInProfileCard } from './LinkedInProfileCard';
import {
  PixelChevronLeftIcon,
  PixelChevronRightIcon,
  PixelCopyIcon,
  PixelExternalIcon,
} from './PixelArtwork';

function padIndex(value: number): string {
  return String(value).padStart(2, '0');
}

export function CertificationsSection() {
  const { playBlip, prefersReducedMotion } = useRetro();
  const [selectedFilter, setSelectedFilter] = useState<CredentialFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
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
    setStatusMessage('');
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleCopyId = async (id: string, credentialId: string) => {
    const ok = await copyTextToClipboard(credentialId);
    playBlip(ok ? 'success' : 'click');
    setCopyStatus({ id, state: ok ? 'copied' : 'failed' });
    window.setTimeout(() => setCopyStatus(null), 2200);
  };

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
          04 / CERTIFICATIONS &amp; LINKEDIN
        </h2>
        <div className="h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      {/* LinkedIn Profile Summary Card */}
      <LinkedInProfileCard />

      {/* Filter Bar + Carousel Controls */}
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

        <div className="flex items-center gap-2.5">
          <span className="font-pixel text-pixel-xs text-dmg-ink-secondary tabular-nums">
            {total > 0
              ? `${padIndex(safeActiveIndex + 1)} / ${padIndex(total)}`
              : '00 / 00'}
          </span>

          <div
            className="flex items-center gap-1.5"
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
              className="pixel-btn cert-nav-btn px-2.5"
            >
              <PixelChevronLeftIcon />
            </button>
            <button
              type="button"
              onClick={() => {
                playBlip('click');
                scrollToSlide(safeActiveIndex + 1);
              }}
              disabled={disableNext}
              aria-label="Next certificate"
              className="pixel-btn cert-nav-btn px-2.5"
            >
              <PixelChevronRightIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Selectable Credential Carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Certifications and training carousel"
        className="cert-carousel"
      >
        {/* Scrollable Selectable Marker Strip */}
        <nav
          aria-label="Select a certificate"
          className="cert-marker-strip mb-4"
        >
          {visibleItems.map((entry, idx) => {
            const isActive = idx === safeActiveIndex;
            return (
              <button
                key={entry.id}
                type="button"
                aria-current={isActive ? 'true' : undefined}
                onClick={() => {
                  playBlip('click');
                  scrollToSlide(idx);
                }}
                onMouseEnter={() => playBlip('hover')}
                className="cert-marker"
              >
                <span className="font-pixel text-xs">
                  {padIndex(idx + 1)}
                </span>
                <span className="truncate max-w-[14rem]">{entry.title}</span>
              </button>
            );
          })}
        </nav>

        {/* Scroll-Snap Horizontal Card Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Certificate slides"
          className="cert-carousel-track"
        >
          {visibleItems.map((entry, idx) => {
            const isActive = idx === safeActiveIndex;
            const entryStatus =
              copyStatus?.id === entry.id ? copyStatus.state : null;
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
                className="cert-slide pixel-box flex flex-col justify-between p-4 sm:p-5"
              >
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
                      <span className="font-bold text-dmg-ink">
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

                {(entry.credentialId || hasValidUrl) && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t-2 border-dmg-ink/20 pt-3">
                    {entry.credentialId ? (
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
                    ) : (
                      <span className="font-pixel-body text-xs text-dmg-ink-secondary">
                        Completed
                      </span>
                    )}

                    {hasValidUrl ? (
                      <a
                        href={entry.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          playBlip('click');
                        }}
                        onMouseEnter={() => playBlip('hover')}
                        className="pixel-btn pixel-btn--primary text-xs"
                      >
                        <span>Verify</span>
                        <PixelExternalIcon />
                      </a>
                    ) : (
                      <span className="font-pixel-body text-xs font-bold text-dmg-ink-secondary">
                        ID Listed
                      </span>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {statusMessage}
        </p>
      </div>
    </section>
  );
}
