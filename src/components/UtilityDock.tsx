import { useEffect, useRef, useState } from 'react';
import { SOCIAL_LINKS } from '../data/projects';
import { useRetro } from '../context/RetroContext';
import { copyTextToClipboard } from '../utils/clipboard';
import {
  PixelCopyIcon,
  PixelExternalIcon,
  PixelGitHubIcon,
  PixelLinkedInIcon,
  PixelMailIcon,
} from './PixelArtwork';

export function UtilityDock() {
  const { playBlip } = useRetro();
  const [emailCopyState, setEmailCopyState] = useState<
    'idle' | 'copied' | 'failed'
  >('idle');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(SOCIAL_LINKS.email);
    playBlip(ok ? 'success' : 'click');
    setEmailCopyState(ok ? 'copied' : 'failed');
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setEmailCopyState('idle');
      copyTimerRef.current = null;
    }, 2200);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="cv-section mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Header + 2px Horizontal Divider */}
      <div data-reveal className="reveal-on-scroll mb-6 flex items-center gap-4">
        <h2
          id="contact-heading"
          className="font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink whitespace-nowrap"
        >
          05 / CONTACT
        </h2>
        <div className="h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      <div data-reveal className="reveal-on-scroll pixel-box p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_minmax(0,22rem)] items-center gap-6 lg:gap-8">
          {/* Left column: Direct contact info & invite */}
          <div>
            <p className="font-pixel text-pixel-xs text-dmg-accent uppercase tracking-wide">
              DIRECT OUTREACH
            </p>
            <p className="mt-2 font-pixel-body text-body-base font-bold text-dmg-ink break-all">
              {SOCIAL_LINKS.email}
            </p>
            <p className="mt-1 font-pixel-body text-xs text-dmg-ink-secondary">
              {SOCIAL_LINKS.responseNote} · {SOCIAL_LINKS.timezone}
            </p>
            <p className="mt-2.5 prose-pretty font-pixel-body text-sm text-dmg-ink-secondary">
              Open to internships, junior software engineering roles, and
              collaborations.
            </p>
          </div>

          {/* Right column: Balanced 2x2 action grid */}
          <div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                onClick={() => playBlip('click')}
                onMouseEnter={() => playBlip('hover')}
                className="pixel-btn pixel-btn--primary w-full px-2.5 text-xs whitespace-nowrap"
              >
                <PixelMailIcon />
                <span>Email Me</span>
              </a>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                onMouseEnter={() => playBlip('hover')}
                className="pixel-btn w-full px-2.5 text-xs whitespace-nowrap"
              >
                <PixelCopyIcon />
                <span>
                  {emailCopyState === 'copied'
                    ? 'Copied!'
                    : emailCopyState === 'failed'
                      ? 'Failed'
                      : 'Copy Email'}
                </span>
              </button>

              <a
                href={SOCIAL_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip('click')}
                onMouseEnter={() => playBlip('hover')}
                className="pixel-btn w-full px-2.5 text-xs whitespace-nowrap"
              >
                <PixelLinkedInIcon />
                <span>LinkedIn</span>
                <PixelExternalIcon />
              </a>

              <a
                href={SOCIAL_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip('click')}
                onMouseEnter={() => playBlip('hover')}
                className="pixel-btn w-full px-2.5 text-xs whitespace-nowrap"
              >
                <PixelGitHubIcon />
                <span>GitHub</span>
                <PixelExternalIcon />
              </a>
            </div>

            <span role="status" aria-live="polite" className="sr-only">
              {emailCopyState === 'copied'
                ? 'Email address copied to clipboard.'
                : emailCopyState === 'failed'
                  ? 'Failed to copy email address.'
                  : ''}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
