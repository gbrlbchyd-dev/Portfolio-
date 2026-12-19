import type { SVGProps } from 'react';

/**
 * Crisp 24x24 pixel character sprite for the floating top navigation bar.
 * Built strictly on integer SVG coordinates with crispEdges rendering.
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
      className={`pixel-svg shrink-0 ${className}`}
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
      width={14}
      height={14}
      viewBox="0 0 14 14"
      aria-hidden="true"
      className={`pixel-svg shrink-0 ${className}`}
    >
      <rect x="6" y="1" width="2" height="7" fill="currentColor" />
      <rect x="3" y="6" width="2" height="2" fill="currentColor" />
      <rect x="9" y="6" width="2" height="2" fill="currentColor" />
      <rect x="5" y="8" width="4" height="2" fill="currentColor" />
      <rect x="2" y="11" width="10" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelMailIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={12}
      viewBox="0 0 16 12"
      aria-hidden="true"
      className={`pixel-svg shrink-0 ${className}`}
    >
      <rect x="0" y="0" width="16" height="2" fill="currentColor" />
      <rect x="0" y="10" width="16" height="2" fill="currentColor" />
      <rect x="0" y="2" width="2" height="8" fill="currentColor" />
      <rect x="14" y="2" width="2" height="8" fill="currentColor" />
      <rect x="2" y="2" width="2" height="2" fill="currentColor" />
      <rect x="12" y="2" width="2" height="2" fill="currentColor" />
      <rect x="4" y="4" width="2" height="2" fill="currentColor" />
      <rect x="10" y="4" width="2" height="2" fill="currentColor" />
      <rect x="6" y="6" width="4" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelLinkedInIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`pixel-svg shrink-0 ${className}`}
    >
      {/* Outer badge border */}
      <rect x="0" y="0" width="16" height="2" fill="currentColor" />
      <rect x="0" y="14" width="16" height="2" fill="currentColor" />
      <rect x="0" y="2" width="2" height="12" fill="currentColor" />
      <rect x="14" y="2" width="2" height="12" fill="currentColor" />
      {/* 'i' */}
      <rect x="3" y="4" width="2" height="2" fill="currentColor" />
      <rect x="3" y="7" width="2" height="5" fill="currentColor" />
      {/* 'n' */}
      <rect x="7" y="7" width="2" height="5" fill="currentColor" />
      <rect x="9" y="7" width="2" height="2" fill="currentColor" />
      <rect x="11" y="8" width="2" height="4" fill="currentColor" />
    </svg>
  );
}

export function PixelGitHubIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`pixel-svg shrink-0 ${className}`}
    >
      <rect x="4" y="1" width="8" height="2" fill="currentColor" />
      <rect x="2" y="3" width="12" height="2" fill="currentColor" />
      <rect x="1" y="5" width="4" height="5" fill="currentColor" />
      <rect x="11" y="5" width="4" height="5" fill="currentColor" />
      <rect x="2" y="10" width="12" height="2" fill="currentColor" />
      <rect x="4" y="12" width="3" height="3" fill="currentColor" />
      <rect x="9" y="12" width="3" height="3" fill="currentColor" />
      <rect x="5" y="6" width="2" height="2" fill="currentColor" />
      <rect x="9" y="6" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelExternalIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`pixel-svg shrink-0 ${className}`}
    >
      <rect x="5" y="1" width="6" height="2" fill="currentColor" />
      <rect x="9" y="3" width="2" height="4" fill="currentColor" />
      <rect x="7" y="3" width="2" height="2" fill="currentColor" />
      <rect x="5" y="5" width="2" height="2" fill="currentColor" />
      <rect x="3" y="7" width="2" height="2" fill="currentColor" />
      <rect x="1" y="3" width="2" height="8" fill="currentColor" />
      <rect x="3" y="9" width="6" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelCopyIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 14 14"
      aria-hidden="true"
      className={`pixel-svg shrink-0 ${className}`}
    >
      <rect x="1" y="1" width="8" height="2" fill="currentColor" />
      <rect x="1" y="3" width="2" height="6" fill="currentColor" />
      <rect x="5" y="5" width="8" height="2" fill="currentColor" />
      <rect x="5" y="11" width="8" height="2" fill="currentColor" />
      <rect x="5" y="7" width="2" height="4" fill="currentColor" />
      <rect x="11" y="7" width="2" height="4" fill="currentColor" />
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
        width={16}
        height={16}
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={`pixel-svg shrink-0 ${className}`}
      >
        <rect x="2" y="2" width="3" height="3" fill="currentColor" />
        <rect x="11" y="2" width="3" height="3" fill="currentColor" />
        <rect x="5" y="5" width="2" height="2" fill="currentColor" />
        <rect x="9" y="5" width="2" height="2" fill="currentColor" />
        <rect x="6" y="6" width="4" height="4" fill="currentColor" />
        <rect x="5" y="9" width="2" height="2" fill="currentColor" />
        <rect x="9" y="9" width="2" height="2" fill="currentColor" />
        <rect x="2" y="11" width="3" height="3" fill="currentColor" />
        <rect x="11" y="11" width="3" height="3" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`pixel-svg shrink-0 ${className}`}
    >
      <rect x="2" y="3" width="12" height="2" fill="currentColor" />
      <rect x="2" y="7" width="12" height="2" fill="currentColor" />
      <rect x="2" y="11" width="12" height="2" fill="currentColor" />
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
      className={`pixel-svg shrink-0 ${className}`}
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
