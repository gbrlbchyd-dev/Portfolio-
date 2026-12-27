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

type CertTopicFilter = 'all' | 'security' | 'ai' | 'data' | 'systems';
type CertViewMode = 'carousel' | 'grid';

const CERT_TOPICS: { id: CertTopicFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security' },
  { id: 'ai', label: 'AI' },
  { id: 'data', label: 'Graph & Data' },
  { id: 'systems', label: 'Systems' },
];

function matchesTopic(
  entry: { title: string; skills: string[]; issuer: string },
  topic: CertTopicFilter,
): boolean {
  if (topic === 'all') return true;
  const hay = `${entry.title} ${entry.issuer} ${entry.skills.join(' ')}`.toLowerCase();
  if (topic === 'security') {
    return /security|iso|owasp|hacking|vmdr|qualys|splunk|appsec|infosec/.test(hay);
  }
  if (topic === 'ai') {
    return /\bai\b|generative|genai|claude|llm|graphrag|startup/.test(hay);
  }
  if (topic === 'data') {
    return /graph|neo4j|graphql|apollo|data|analytics/.test(hay);
  }
  return /itsm|20000|service|systems|c\/c\+\+|c\+\+|coding|mindset/.test(hay);
}

export function CertificationsSection() {
  const { playBlip, prefersReducedMotion } = useRetro();
  const [activeTab, setActiveTab] = useState<CredentialTab>('certificates');
  const [viewMode, setViewMode] = useState<CertViewMode>('carousel');
  const [topicFilter, setTopicFilter] = useState<CertTopicFilter>('all');
  const [activeIndices, setActiveIndices] = useState<
    Record<CredentialTab, number>
  >({
    certificates: 0,
    badges: 0,
  });
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<{
    id: string;
    state: 'copied' | 'failed';
  } | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTimerRef = useRef<number | null>(null);
  const activeIndicesRef = useRef(activeIndices);
  activeIndicesRef.current = activeIndices;
  const tabRefs = useRef<Record<CredentialTab, HTMLButtonElement | null>>({
    certificates: null,
    badges: null,
  });

  const isBadgesTab = activeTab === 'badges';
  const rawEntries = isBadgesTab ? BADGES : CERTIFICATIONS;
  const activeEntries = isBadgesTab
    ? rawEntries
    : rawEntries.filter((entry) => matchesTopic(entry, topicFilter));
  const total = activeEntries.length;
  const safeActiveIndex = Math.min(
    activeIndices[activeTab],
    Math.max(total - 1, 0),
  );
  const itemNoun = isBadgesTab ? 'badge' : 'certificate';
  const itemNounCap = isBadgesTab ? 'Badge' : 'Certificate';
  const itemNounPlural = isBadgesTab ? 'badges' : 'certificates';

  const dotWindow = getDotWindow(safeActiveIndex, total);
  const visibleDotIndices = Array.from(
    { length: total > 0 ? dotWindow.end - dotWindow.start + 1 : 0 },
    (_, offset) => dotWindow.start + offset,
  );

  const scrollToSlide = useCallback(
    (index: number, announce = true) => {
      if (total === 0) return;
      const wrapped = ((index % total) + total) % total;
      setActiveIndices((prev) =>
        prev[activeTab] === wrapped ? prev : { ...prev, [activeTab]: wrapped },
      );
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
        const item = activeEntries[wrapped];
        if (item) {
          setStatusMessage(
            `Slide ${wrapped + 1} of ${total}: ${item.title}`,
          );
        }
      }
    },
    [activeTab, activeEntries, total, prefersReducedMotion],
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
    setActiveIndices((prev) =>
      prev[activeTab] === nearest ? prev : { ...prev, [activeTab]: nearest },
    );
  }, [activeTab, total]);

  // Restore remembered slide position immediately when switching tabs or view mode
  useEffect(() => {
    if (viewMode !== 'carousel') return;
    const track = trackRef.current;
    if (!track || total === 0) return;
    const remembered = Math.min(
      activeIndicesRef.current[activeTab],
      Math.max(total - 1, 0),
    );
    const slide = slideRefs.current[remembered];
    if (slide) {
      track.scrollTo({
        left: Math.max(0, slide.offsetLeft - track.offsetLeft),
        behavior: 'instant' as ScrollBehavior,
      });
    }
  }, [activeTab, viewMode, topicFilter, total]);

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
    slideRefs.current = [];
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
          className="font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink sm:whitespace-nowrap"
        >
          04 / CERTIFICATIONS &amp; BADGES
        </h2>
        <div
          className="h-[2px] min-w-[24px] flex-1 bg-dmg-ink"
          aria-hidden="true"
        />
      </div>

      {/* WAI-ARIA 2-Tab Switcher (Certificates / Badges) + View Toggle & Counter */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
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

        <div className="flex items-center gap-2.5">
          {viewMode === 'carousel' && (
            <span className="font-pixel text-pixel-xs text-dmg-ink-secondary tabular-nums">
              {total > 0
                ? `${padIndex(safeActiveIndex + 1)} / ${padIndex(total)}`
                : '00 / 00'}
            </span>
          )}
          <div
            role="group"
            aria-label="Credential layout mode"
            className="inline-flex border-2 border-dmg-ink bg-dmg-surface"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'carousel'}
              onClick={() => {
                playBlip('click');
                setViewMode('carousel');
              }}
              className="pixel-toggle cert-view-btn border-0"
            >
              Carousel
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => {
                playBlip('click');
                setViewMode('grid');
              }}
              className="pixel-toggle cert-view-btn border-0 border-l-2 border-dmg-ink"
            >
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Topic filter chips for fast scanning of the 14 certificates */}
      {!isBadgesTab && (
        <div
          className="mb-4 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter certificates by topic"
        >
          {CERT_TOPICS.map((topic) => {
            const isSelected = topicFilter === topic.id;
            const count =
              topic.id === 'all'
                ? CERTIFICATIONS.length
                : CERTIFICATIONS.filter((c) => matchesTopic(c, topic.id)).length;
            return (
              <button
                key={topic.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  playBlip('click');
                  slideRefs.current = [];
                  setTopicFilter(topic.id);
                  setActiveIndices((prev) => ({ ...prev, certificates: 0 }));
                  setPreviewIndex(null);
                }}
                className={`min-h-[36px] border-2 border-dmg-ink px-2.5 py-1 font-pixel-body text-xs font-bold transition-colors ${
                  isSelected
                    ? 'bg-dmg-accent text-dmg-btn-primary-ink'
                    : 'bg-dmg-input text-dmg-ink hover:bg-dmg-surface-hover'
                }`}
              >
                {topic.label} <span className="opacity-80 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Unified Credential View (Horizontal Carousel or Scannable Grid) */}
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {total === 0 ? (
          <div className="pixel-box p-6 text-center">
            <p className="font-pixel text-pixel-sm text-dmg-ink">
              {!isBadgesTab && topicFilter !== 'all'
                ? 'NO MATCHING CERTIFICATES'
                : isBadgesTab
                  ? 'BADGE CASE READY'
                  : 'CERTIFICATES READY'}
            </p>
            <p className="mx-auto mt-2 max-w-md font-pixel-body text-sm text-dmg-ink-secondary">
              {!isBadgesTab && topicFilter !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setTopicFilter('all')}
                  className="pixel-btn mt-2"
                >
                  Reset Filter
                </button>
              ) : (
                <>
                  Save {itemNoun} images to{' '}
                  <code className="border border-dmg-ink/40 bg-dmg-input px-1 py-0.5 text-xs font-bold text-dmg-ink">
                    {isBadgesTab ? 'public/assets/badges/' : 'public/assets/certs/'}
                  </code>{' '}
                  and add entries to{' '}
                  <code className="font-bold text-dmg-ink">
                    {isBadgesTab ? 'BADGES' : 'CERTIFICATIONS'}
                  </code>{' '}
                  in{' '}
                  <code className="font-bold text-dmg-ink">
                    src/data/projects.ts
                  </code>
                  .
                </>
              )}
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeEntries.map((entry, idx) => {
              const isBadge = entry.kind === 'badge';
              const entryNoun = isBadge ? 'badge' : 'certificate';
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
                  className="pixel-card-flat flex flex-col p-3.5 transition-transform hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => handlePreviewOpen(idx)}
                    aria-label={`Preview ${entryNoun}: ${entry.title}`}
                    className="cert-thumb-btn"
                  >
                    <div
                      className={
                        isBadge
                          ? 'cert-thumb-frame cert-thumb-frame--badge'
                          : 'cert-thumb-frame'
                      }
                    >
                      {hasImage ? (
                        <img
                          src={entry.imageSrc}
                          alt={entry.imageAlt || `${entry.title} ${entryNoun}`}
                          loading="lazy"
                          decoding="async"
                          className={
                            isBadge
                              ? 'h-full w-full object-contain'
                              : 'pixel-photo h-full w-full object-contain bg-dmg-input'
                          }
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <PixelImageIcon className="h-7 w-7 text-dmg-ink-secondary" />
                        </div>
                      )}
                    </div>
                  </button>

                  <div className="mt-3 flex flex-1 flex-col justify-between gap-2">
                    <div>
                      <p className="font-pixel-body text-xs font-bold text-dmg-ink-secondary">
                        {entry.issuer} · {entry.issued}
                      </p>
                      <h3 className="mt-1 font-pixel text-xs text-dmg-ink heading-balance leading-snug">
                        {entry.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-dmg-ink/20 pt-2.5">
                      <button
                        type="button"
                        onClick={() => handlePreviewOpen(idx)}
                        className="pixel-btn pixel-btn--primary text-xs px-2.5"
                      >
                        <PixelEyeIcon />
                        <span>Preview</span>
                      </button>
                      {hasValidUrl && (
                        <a
                          href={entry.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playBlip('click')}
                          className="pixel-btn text-xs px-2.5"
                        >
                          <span>Verify</span>
                          <PixelExternalIcon />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            key={`${activeTab}-${topicFilter}`}
            role="region"
            aria-roledescription="carousel"
            aria-label={
              isBadgesTab ? 'Badges carousel' : 'Certificates carousel'
            }
            className="cert-carousel"
          >
            {/* Scroll-Snap Horizontal Track */}
            <div
              ref={trackRef}
              tabIndex={0}
              role="group"
              aria-label={isBadgesTab ? 'Badge slides' : 'Certificate slides'}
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
              {activeEntries.map((entry, idx) => {
                const isActive = idx === safeActiveIndex;
                const isBadge = entry.kind === 'badge';
                const entryNoun = isBadge ? 'badge' : 'certificate';
                const chipLabel = isBadge
                  ? 'Badge'
                  : entry.kind === 'certification'
                    ? 'Certification'
                    : 'Training';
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
                      {/* Left: Credential Thumbnail Preview Trigger */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePreviewOpen(idx);
                        }}
                        onMouseEnter={() => playBlip('hover')}
                        aria-label={`Preview ${entryNoun}: ${entry.title}`}
                        className="cert-thumb-btn group"
                      >
                        <div
                          className={
                            isBadge
                              ? 'cert-thumb-frame cert-thumb-frame--badge'
                              : 'cert-thumb-frame'
                          }
                        >
                          {hasImage ? (
                            <img
                              src={entry.imageSrc}
                              alt={
                                entry.imageAlt || `${entry.title} ${entryNoun}`
                              }
                              loading="lazy"
                              decoding="async"
                              className={
                                isBadge
                                  ? 'h-full w-full object-contain'
                                  : 'pixel-photo h-full w-full object-contain bg-dmg-input'
                              }
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                              <PixelImageIcon className="h-8 w-8 text-dmg-ink-secondary" />
                              <span className="font-pixel text-xs text-dmg-ink">
                                {isBadge ? 'BADGE IMAGE' : 'CERT IMAGE'}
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
                                entry.kind === 'certification' || isBadge
                                  ? 'bg-dmg-accent text-dmg-btn-primary-ink'
                                  : 'bg-dmg-input text-dmg-ink'
                              }`}
                            >
                              {chipLabel}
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
                            {entry.platform && entry.platform !== entry.issuer
                              ? ` · ${entry.platform}`
                              : ''}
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
                aria-label={`Browse ${itemNounPlural} horizontally`}
              >
                <button
                  type="button"
                  onClick={() => {
                    playBlip('click');
                    scrollToSlide(safeActiveIndex - 1);
                  }}
                  disabled={disablePrev}
                  aria-label={`Previous ${itemNoun}`}
                  className="pixel-btn cert-nav-btn"
                >
                  <PixelChevronLeftIcon />
                </button>

                <nav
                  aria-label={`${itemNounCap} slides pagination`}
                  className="cert-dots"
                >
                  {visibleDotIndices.map((idx) => {
                    const entry = activeEntries[idx];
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
                  aria-label={`Next ${itemNoun}`}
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
        )}
      </div>

      {previewIndex !== null && (
        <Suspense fallback={null}>
          <CertificatePreviewModal
            entries={activeEntries}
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
