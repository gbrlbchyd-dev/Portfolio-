import { useEffect, useRef } from 'react';
import { useRetro } from '../context/RetroContext';
import type { CredentialEntry } from '../types/portfolio';
import {
  PixelChevronLeftIcon,
  PixelChevronRightIcon,
  PixelCopyIcon,
  PixelExternalIcon,
  PixelImageIcon,
} from './PixelArtwork';

interface CertificatePreviewModalProps {
  entries: CredentialEntry[];
  activeIndex: number | null;
  copyStatus: { id: string; state: 'copied' | 'failed' } | null;
  onCopyId: (id: string, credentialId: string) => void;
  onNavigate: (nextIndex: number) => void;
  onClose: () => void;
}

function supportsTopLayerExit(): boolean {
  if (typeof window === 'undefined' || !window.CSS?.supports) return false;
  return (
    window.CSS.supports('overlay', 'auto') &&
    window.CSS.supports('transition-behavior', 'allow-discrete')
  );
}

function padIndex(value: number): string {
  return String(value).padStart(2, '0');
}

export function CertificatePreviewModal({
  entries,
  activeIndex,
  copyStatus,
  onCopyId,
  onNavigate,
  onClose,
}: CertificatePreviewModalProps) {
  const { playBlip } = useRetro();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closingRef = useRef(false);

  const isOpen = activeIndex !== null && entries[activeIndex] !== undefined;
  const total = entries.length;
  const safeIndex =
    activeIndex !== null ? Math.min(Math.max(activeIndex, 0), Math.max(total - 1, 0)) : 0;
  const entry = isOpen ? entries[safeIndex] : null;

  useEffect(() => {
    closingRef.current = false;
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!isOpen) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    dialog.removeAttribute('data-closing');
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [isOpen]);

  // ArrowLeft / ArrowRight navigation while the preview lightbox is open
  useEffect(() => {
    if (!isOpen || total <= 1) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        playBlip('click');
        onNavigate((safeIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        playBlip('click');
        onNavigate((safeIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, total, safeIndex, onNavigate, playBlip]);

  const requestClose = () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }
    if (closingRef.current) return;
    playBlip('click');

    if (supportsTopLayerExit()) {
      dialog.close();
      return;
    }

    closingRef.current = true;
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length === 0) {
      dialog.removeAttribute('data-closing');
      closingRef.current = false;
      dialog.close();
      return;
    }
    void Promise.race([
      Promise.allSettled(animations.map((a) => a.finished)),
      new Promise((resolve) => window.setTimeout(resolve, 400)),
    ]).then(() => {
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
      closingRef.current = false;
      if (dialog.open) {
        dialog.close();
      }
    });
  };

  const handleNativeCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      requestClose();
    }
  };

  const handleNativeClose = () => {
    closingRef.current = false;
    if (dialogRef.current) {
      dialogRef.current.removeAttribute('data-closing');
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      requestClose();
    }
  };

  if (!entry) {
    return null;
  }

  const isBadge = entry.kind === 'badge';
  const itemNoun = isBadge ? 'badge' : 'certificate';
  const chipLabel = isBadge
    ? 'Badge'
    : entry.kind === 'certification'
      ? 'Certification'
      : 'Training';
  const hasImage = Boolean(entry.imageSrc && entry.imageSrc.trim().length > 0);
  const hasValidUrl = Boolean(
    entry.credentialUrl && /^https?:\/\//i.test(entry.credentialUrl),
  );
  const entryStatus = copyStatus?.id === entry.id ? copyStatus.state : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cert-preview-title"
      onCancel={handleNativeCancel}
      onClose={handleNativeClose}
      onClick={handleDialogClick}
      className="pixel-dialog cert-lightbox-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="pixel-box w-full p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-dmg-ink pb-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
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
            <h2
              id="cert-preview-title"
              className="mt-2 font-pixel text-pixel-sm sm:text-pixel-base text-dmg-ink heading-balance"
            >
              {entry.title}
            </h2>
            <p className="mt-1 font-pixel-body text-sm font-bold text-dmg-ink-secondary break-all">
              {entry.issuer}
              {entry.platform && entry.platform !== entry.issuer
                ? ` · ${entry.platform}`
                : ''}
              {entry.credentialId ? ` · ID: ${entry.credentialId}` : ''}
            </p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={requestClose}
            className="pixel-btn shrink-0 px-3"
            aria-label={`Close ${itemNoun} preview`}
          >
            X
          </button>
        </div>

        {/* Preview Stage (Centered 1:1 Plinth for Badges / Full Landscape for Certificates) */}
        <div
          className={`mt-4 overflow-hidden border-2 border-dmg-ink ${
            isBadge
              ? 'cert-lightbox-badge-stage flex items-center justify-center p-6'
              : 'bg-dmg-input'
          }`}
        >
          {hasImage ? (
            <img
              src={entry.imageSrc}
              alt={entry.imageAlt || `${entry.title} ${itemNoun}`}
              className={
                isBadge
                  ? 'block aspect-square max-h-[44dvh] w-full max-w-[320px] object-contain'
                  : 'pixel-photo block max-h-[58dvh] w-full object-contain bg-dmg-input p-2'
              }
            />
          ) : (
            <div className="flex aspect-[16/9] max-h-[56dvh] w-full flex-col items-center justify-center gap-3 p-5 text-center">
              <PixelImageIcon className="h-10 w-10 text-dmg-ink-secondary" />
              <div className="space-y-1">
                <p className="font-pixel text-pixel-xs sm:text-pixel-sm text-dmg-ink">
                  {isBadge
                    ? 'BADGE IMAGE PLACEHOLDER'
                    : 'CERTIFICATE IMAGE PLACEHOLDER'}
                </p>
                <p className="mx-auto max-w-md font-pixel-body text-sm text-dmg-ink-secondary">
                  Add your {itemNoun} image to{' '}
                  <code className="border border-dmg-ink/40 bg-dmg-surface px-1 py-0.5 text-xs font-bold text-dmg-ink">
                    {isBadge ? 'public/assets/badges/' : 'public/assets/certs/'}
                  </code>{' '}
                  and set <code className="font-bold text-dmg-ink">imageSrc</code> in{' '}
                  <code className="font-bold text-dmg-ink">src/data/projects.ts</code>.
                </p>
              </div>
              <ul
                className="mt-1 flex flex-wrap justify-center gap-2"
                aria-label={`${entry.title} skills`}
              >
                {entry.skills.map((skill) => (
                  <li key={skill} className="pixel-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playBlip('click');
                onNavigate((safeIndex - 1 + total) % total);
              }}
              disabled={total <= 1}
              aria-label={`Previous ${itemNoun} preview`}
              className="pixel-btn cert-nav-btn"
            >
              <PixelChevronLeftIcon />
            </button>
            <span className="font-pixel text-pixel-xs text-dmg-ink-secondary tabular-nums">
              {padIndex(safeIndex + 1)} / {padIndex(total)}
            </span>
            <button
              type="button"
              onClick={() => {
                playBlip('click');
                onNavigate((safeIndex + 1) % total);
              }}
              disabled={total <= 1}
              aria-label={`Next ${itemNoun} preview`}
              className="pixel-btn cert-nav-btn"
            >
              <PixelChevronRightIcon />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {entry.credentialId && (
              <button
                type="button"
                onClick={() => onCopyId(entry.id, entry.credentialId!)}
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

            {hasImage && (
              <a
                href={entry.imageSrc}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip('click')}
                className="pixel-btn text-xs"
              >
                <span>Open Image</span>
                <PixelExternalIcon />
              </a>
            )}

            {hasValidUrl && (
              <a
                href={entry.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip('click')}
                className="pixel-btn pixel-btn--primary text-xs"
              >
                <span>Verify</span>
                <PixelExternalIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default CertificatePreviewModal;
