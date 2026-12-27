import type { SVGProps } from 'react';

/**
 * Crisp 24x24 pixel character sprite for the floating top navigation bar.
 * Built strictly on integer SVG coordinates with crispEdges rendering.
 *
 * UI icons below are vendored from `halfmage/pixelarticons` (MIT License):
 * https://github.com/halfmage/pixelarticons
 */
export function PixelCharacterSprite({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
      {...props}
    >
      {/* Hair & Headphones Outline */}
      <rect x="7" y="2" width="10" height="2" fill="var(--ink-primary)" />
      <rect x="5" y="4" width="14" height="2" fill="var(--ink-primary)" />
      <rect x="4" y="6" width="16" height="2" fill="var(--ink-secondary)" />
      <rect x="3" y="8" width="3" height="6" fill="var(--ink-primary)" />
      <rect x="18" y="8" width="3" height="6" fill="var(--ink-primary)" />
      <rect x="4" y="9" width="2" height="4" fill="var(--accent-primary)" />
      <rect x="18" y="9" width="2" height="4" fill="var(--accent-primary)" />

      {/* Face */}
      <rect x="6" y="7" width="12" height="7" fill="var(--bg-surface)" />
      <rect x="6" y="6" width="12" height="2" fill="var(--ink-primary)" />
      <rect x="7" y="7" width="10" height="1" fill="var(--ink-secondary)" />

      {/* Glasses */}
      <rect x="7" y="9" width="4" height="3" fill="var(--ink-primary)" />
      <rect x="13" y="9" width="4" height="3" fill="var(--ink-primary)" />
      <rect x="11" y="10" width="2" height="1" fill="var(--ink-primary)" />
      <rect x="8" y="10" width="2" height="1" fill="var(--bg-surface)" />
      <rect x="14" y="10" width="2" height="1" fill="var(--bg-surface)" />

      {/* Smile & Chin */}
      <rect x="10" y="13" width="4" height="1" fill="var(--ink-secondary)" />
      <rect x="7" y="14" width="10" height="2" fill="var(--bg-canvas)" />
      <rect x="8" y="15" width="8" height="1" fill="var(--ink-primary)" />

      {/* Hoodie & Shoulders */}
      <rect x="5" y="16" width="14" height="6" fill="var(--ink-primary)" />
      <rect x="6" y="17" width="12" height="5" fill="var(--accent-primary)" />
      <rect x="9" y="17" width="6" height="3" fill="var(--bg-muted)" />
      <rect x="10" y="18" width="1" height="4" fill="var(--bg-surface)" />
      <rect x="13" y="18" width="1" height="4" fill="var(--bg-surface)" />
    </svg>
  );
}

export function PixelDownloadIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M21 15v4h-2v-4zm0 4v2H3v-2zM5 15v4H3v-4zm8-12v14h-2V3z" />
      <path d="M7 11v2h10v-2zm2 2v2h2v-2zm4 0v2h2v-2z" />
      <path d="M15 11v2h2v-2z" />
    </svg>
  );
}

export function PixelMailIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M6 8h2v2H6zm2 2h2v2H8zm10-2h-2v2h2zm-2 2h-2v2h2zm-6 2h4v2h-4zM2 6h2v12H2zm18 0h2v12h-2zM2 4h20v2H2zm0 14h20v2H2z" />
    </svg>
  );
}

export function PixelLinkedInIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M7 22H1V8h6v14Zm12-12h-8v10h2v-8h4v2h-2v8H9V8h10v2Zm4 12h-6v-8h2v6h2v-8h2v10ZM3 20h2V10H3v10Zm18-8h-2v-2h2v2ZM5 7H3V5h2v2ZM3 5H1V3h2v2Zm4 0H5V3h2v2ZM5 3H3V1h2v2Z" />
    </svg>
  );
}

export function PixelGitHubIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M5 2h4v2H7v2H5V2Zm0 10H3V6h2v6Zm2 2H5v-2h2v2Zm2 2v-2H7v2H3v-2H1v2h2v2h4v4h2v-4h2v-2H9Zm0 0v2H7v-2h2Zm6-12v2H9V4h6Zm4 2h-2V4h-2V2h4v4Zm0 6V6h2v6h-2Zm-2 2v-2h2v2h-2Zm-2 2v-2h2v2h-2Zm0 2h-2v-2h2v2Zm0 0h2v4h-2v-4Z" />
    </svg>
  );
}

export function PixelExternalIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M11 5H3v2h8V5ZM5 7H3v12h2V7Zm14 12H3v2h16v-2Zm0-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
      <path d="M21 3h-8v2h8V3Z" />
    </svg>
  );
}

export function PixelCopyIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M6 6h16v2H6zM2 2h16v2H2zm4 6h2v12H6zM2 4h2v12H2zm4 16h16v2H6zM20 8h2v12h-2zm-4-4h2v2h-2zM2 16h4v2H2z" />
    </svg>
  );
}

export function PixelMenuIcon({
  open,
  className = '',
}: {
  open: boolean;
  className?: string;
}) {
  if (open) {
    return (
      <svg
        width={18}
        height={18}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={`pixel-svg shrink-0 pointer-events-none ${className}`}
      >
        <path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z" />
      </svg>
    );
  }
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z" />
    </svg>
  );
}

export function PixelChevronLeftIcon({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M8 13v-2h2v2H8Zm2-2V9h2v2h-2Zm0 4v-2h2v2h-2Zm2-6V7h2v2h-2Zm0 8v-2h2v2h-2Zm2-10V5h2v2h-2Zm0 12v-2h2v2h-2Z" />
    </svg>
  );
}

export function PixelChevronRightIcon({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z" />
    </svg>
  );
}

export function PixelBriefcaseIcon({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M2 8h2v12H2zm18 0h2v12h-2zM2 6h20v2H2zm0 14h20v2H2zM8 4h2v2H8zm0-2h8v2H8zm6 2h2v2h-2z" />
    </svg>
  );
}

export function PixelBookOpenIcon({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M0 3h13v2H0zm0 16h11v2H0z" />
      <path d="M11 3h13v2H11zm2 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z" />
    </svg>
  );
}

export function PixelImageIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z" />
      <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z" />
    </svg>
  );
}

export function PixelEyeIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z" />
    </svg>
  );
}

export function PixelCapIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      {/* Mortarboard top diamond */}
      <rect x="6" y="2" width="4" height="2" fill="currentColor" />
      <rect x="3" y="4" width="10" height="2" fill="currentColor" />
      <rect x="1" y="5" width="14" height="2" fill="currentColor" />
      <rect x="3" y="7" width="10" height="1" fill="currentColor" />
      {/* Cap crown */}
      <rect x="4" y="8" width="8" height="3" fill="currentColor" />
      <rect x="5" y="11" width="6" height="1" fill="currentColor" />
      {/* Tassel */}
      <rect x="13" y="7" width="1" height="5" fill="currentColor" />
      <rect x="12" y="12" width="3" height="2" fill="currentColor" />
    </svg>
  );
}

/** Beamed eighth notes (shows a diagonal pixel slash when muted). */
export function PixelMusicIcon({
  muted = false,
  className = '',
}: {
  muted?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      {/* Top beam */}
      <rect x="9" y="3" width="12" height="3" />
      <rect x="9" y="6" width="12" height="1" />
      {/* Stems */}
      <rect x="9" y="6" width="2" height="11" />
      <rect x="19" y="6" width="2" height="9" />
      {/* Left notehead */}
      <rect x="4" y="15" width="7" height="5" />
      <rect x="5" y="14" width="5" height="7" />
      {/* Right notehead */}
      <rect x="14" y="13" width="7" height="5" />
      <rect x="15" y="12" width="5" height="7" />
      {/* Crisp muted diagonal slash */}
      {muted && (
        <>
          <rect x="2" y="2" width="2" height="2" />
          <rect x="4" y="4" width="2" height="2" />
          <rect x="6" y="6" width="2" height="2" />
          <rect x="8" y="8" width="2" height="2" />
          <rect x="10" y="10" width="2" height="2" />
          <rect x="12" y="12" width="2" height="2" />
          <rect x="14" y="14" width="2" height="2" />
          <rect x="16" y="16" width="2" height="2" />
          <rect x="18" y="18" width="2" height="2" />
          <rect x="20" y="20" width="2" height="2" />
        </>
      )}
    </svg>
  );
}

/** Retro speaker cone (waves when active, crisp X when muted). */
export function PixelSpeakerIcon({
  muted = false,
  className = '',
}: {
  muted?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      {/* Speaker body & cone */}
      <rect x="2" y="9" width="4" height="6" />
      <rect x="6" y="7" width="2" height="10" />
      <rect x="8" y="5" width="2" height="14" />
      <rect x="10" y="3" width="2" height="18" />
      {muted ? (
        /* Symmetric crisp pixel X */
        <>
          <rect x="15" y="8" width="2" height="2" />
          <rect x="17" y="10" width="2" height="2" />
          <rect x="19" y="12" width="2" height="2" />
          <rect x="21" y="14" width="2" height="2" />
          <rect x="21" y="8" width="2" height="2" />
          <rect x="19" y="10" width="2" height="2" />
          <rect x="17" y="12" width="2" height="2" />
          <rect x="15" y="14" width="2" height="2" />
        </>
      ) : (
        /* Dual curved pixel sound waves */
        <>
          <rect x="14" y="7" width="2" height="2" />
          <rect x="15" y="9" width="2" height="6" />
          <rect x="14" y="15" width="2" height="2" />
          <rect x="18" y="4" width="2" height="2" />
          <rect x="20" y="6" width="2" height="12" />
          <rect x="18" y="18" width="2" height="2" />
        </>
      )}
    </svg>
  );
}

/** Retro CRT monitor frame (lit horizontal scanlines inside when active). */
export function PixelCrtIcon({
  active = false,
  className = '',
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      {/* Outer monitor bezel */}
      <rect x="2" y="4" width="20" height="2" />
      <rect x="2" y="16" width="20" height="2" />
      <rect x="2" y="6" width="2" height="10" />
      <rect x="20" y="6" width="2" height="10" />
      {/* Stand neck & base */}
      <rect x="10" y="18" width="4" height="2" />
      <rect x="6" y="20" width="12" height="2" />
      {active ? (
        /* Lit horizontal CRT scanlines */
        <>
          <rect x="6" y="8" width="12" height="2" />
          <rect x="6" y="12" width="12" height="2" />
        </>
      ) : (
        /* Subtle power LED dot when OFF */
        <rect x="16" y="12" width="2" height="2" />
      )}
    </svg>
  );
}

/** Stepped solid pixel caret (points down when closed, up when open). */
export function PixelCaretIcon({
  open = false,
  className = '',
}: {
  open?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      {open ? (
        <>
          <rect x="11" y="8" width="2" height="2" />
          <rect x="9" y="10" width="6" height="2" />
          <rect x="7" y="12" width="10" height="2" />
          <rect x="5" y="14" width="14" height="2" />
        </>
      ) : (
        <>
          <rect x="5" y="9" width="14" height="2" />
          <rect x="7" y="11" width="10" height="2" />
          <rect x="9" y="13" width="6" height="2" />
          <rect x="11" y="15" width="2" height="2" />
        </>
      )}
    </svg>
  );
}

/** Bold connected 2x3 pixel staircase checkmark for active selections. */
export function PixelCheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      <rect x="4" y="11" width="2" height="3" />
      <rect x="6" y="13" width="2" height="3" />
      <rect x="8" y="15" width="2" height="3" />
      <rect x="10" y="13" width="2" height="3" />
      <rect x="12" y="11" width="2" height="3" />
      <rect x="14" y="9" width="2" height="3" />
      <rect x="16" y="7" width="2" height="3" />
      <rect x="18" y="5" width="2" height="3" />
    </svg>
  );
}

/** Center framed slide with peeking side edges for Carousel view toggle. */
export function PixelCarouselIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      {/* Center framed slide */}
      <rect x="6" y="5" width="12" height="2" />
      <rect x="6" y="17" width="12" height="2" />
      <rect x="6" y="7" width="2" height="10" />
      <rect x="16" y="7" width="2" height="10" />
      {/* Peeking adjacent slides */}
      <rect x="2" y="7" width="2" height="10" />
      <rect x="20" y="7" width="2" height="10" />
    </svg>
  );
}

/** Symmetric 2x2 outlined pixel tiles for Grid view toggle. */
export function PixelGridIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg shrink-0 pointer-events-none ${className}`}
    >
      {/* Top-left tile */}
      <rect x="3" y="3" width="8" height="2" />
      <rect x="3" y="9" width="8" height="2" />
      <rect x="3" y="5" width="2" height="4" />
      <rect x="9" y="5" width="2" height="4" />
      {/* Top-right tile */}
      <rect x="13" y="3" width="8" height="2" />
      <rect x="13" y="9" width="8" height="2" />
      <rect x="13" y="5" width="2" height="4" />
      <rect x="19" y="5" width="2" height="4" />
      {/* Bottom-left tile */}
      <rect x="3" y="13" width="8" height="2" />
      <rect x="3" y="19" width="8" height="2" />
      <rect x="3" y="15" width="2" height="4" />
      <rect x="9" y="15" width="2" height="4" />
      {/* Bottom-right tile */}
      <rect x="13" y="13" width="8" height="2" />
      <rect x="13" y="19" width="8" height="2" />
      <rect x="13" y="15" width="2" height="4" />
      <rect x="19" y="15" width="2" height="4" />
    </svg>
  );
}
