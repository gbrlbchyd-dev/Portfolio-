import { useState } from 'react';
import { LINKEDIN_PROFILE } from '../data/projects';
import { useRetro } from '../context/RetroContext';
import { copyTextToClipboard } from '../utils/clipboard';
import {
  PixelCapIcon,
  PixelCopyIcon,
  PixelExternalIcon,
  PixelLinkedInIcon,
} from './PixelArtwork';

export function LinkedInProfileCard() {
  const { playBlip } = useRetro();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );

  const handleCopyUrl = async () => {
    const ok = await copyTextToClipboard(LINKEDIN_PROFILE.url);
    playBlip(ok ? 'success' : 'click');
    setCopyState(ok ? 'copied' : 'failed');
    window.setTimeout(() => setCopyState('idle'), 2200);
  };

  return (
    <aside
      data-reveal
      aria-label="LinkedIn profile summary"
      className="reveal-on-scroll pixel-card-hover pixel-box mb-6 p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Identity */}
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-dmg-ink bg-dmg-accent text-dmg-btn-primary-ink shrink-0">
              <PixelLinkedInIcon />
            </span>
            <span className="font-pixel text-pixel-sm text-dmg-ink">
              LINKEDIN / {LINKEDIN_PROFILE.displayName}
            </span>
            <span className="border-2 border-dmg-ink bg-dmg-input px-2 py-0.5 font-pixel-body text-xs font-bold text-dmg-ink">
              {LINKEDIN_PROFILE.availability}
            </span>
          </div>

          <p className="font-pixel-body text-body-sm font-bold text-dmg-ink">
            {LINKEDIN_PROFILE.headline}
          </p>

          <p className="font-pixel-body text-sm text-dmg-ink-secondary">
            {LINKEDIN_PROFILE.location} · {LINKEDIN_PROFILE.handle}
          </p>

          {LINKEDIN_PROFILE.education && (
            <p className="flex items-center gap-2 font-pixel-body text-sm font-bold text-dmg-ink">
              <PixelCapIcon className="text-dmg-accent" />
              <span>{LINKEDIN_PROFILE.education}</span>
            </p>
          )}

          <p className="prose-pretty font-pixel-body text-sm text-dmg-ink-secondary">
            {LINKEDIN_PROFILE.about}
          </p>

          <ul
            className="flex flex-wrap gap-2 pt-0.5"
            aria-label="Open to opportunities"
          >
            {LINKEDIN_PROFILE.openTo.map((role) => (
              <li key={role} className="pixel-tag">
                {role}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch lg:shrink-0">
          <a
            href={LINKEDIN_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playBlip('click')}
            onMouseEnter={() => playBlip('hover')}
            className="pixel-btn pixel-btn--primary"
          >
            <span>View LinkedIn</span>
            <PixelExternalIcon />
          </a>

          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            onMouseEnter={() => playBlip('hover')}
            className="pixel-btn"
          >
            <PixelCopyIcon />
            <span>
              {copyState === 'copied'
                ? 'URL Copied'
                : copyState === 'failed'
                  ? 'Copy Failed'
                  : 'Copy URL'}
            </span>
          </button>

          <span className="sr-only" role="status" aria-live="polite">
            {copyState === 'copied'
              ? 'LinkedIn profile URL copied to clipboard.'
              : copyState === 'failed'
                ? 'Could not copy LinkedIn profile URL.'
                : ''}
          </span>
        </div>
      </div>
    </aside>
  );
}
