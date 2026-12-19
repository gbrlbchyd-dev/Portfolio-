import { useState } from 'react';
import {
  CAPABILITY_TIERS,
  EQUIPPED_TECH,
  SOCIAL_LINKS,
} from '../data/projects';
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

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(SOCIAL_LINKS.email);
    playBlip(ok ? 'success' : 'click');
    setEmailCopyState(ok ? 'copied' : 'failed');
    window.setTimeout(() => setEmailCopyState('idle'), 2200);
  };

  return (
    <section
      id="about"
      aria-label="Capabilities, toolkit, and contact information"
      className="mx-auto max-w-6xl px-4 pt-4 pb-10 sm:px-6"
    >
      <div className="pixel-box p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Column 1: CAPABILITIES */}
          <div>
            <h2 className="font-pixel text-pixel-sm text-dmg-ink uppercase tracking-wide">
              CAPABILITIES
            </h2>
            <dl className="mt-3.5 space-y-3">
              {CAPABILITY_TIERS.map((group) => (
                <div
                  key={group.id}
                  className="border-2 border-dmg-ink bg-dmg-input p-2.5"
                >
                  <dt className="font-pixel text-xs text-dmg-ink">
                    {group.tier}
                  </dt>
                  <dd className="mt-1 font-pixel-body text-sm text-dmg-ink-secondary">
                    {group.domains.join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 2: TOOLKIT */}
          <div className="border-t-2 border-dmg-ink/25 pt-5 lg:border-t-0 lg:border-l-2 lg:pl-7 lg:pt-0">
            <h2 className="font-pixel text-pixel-sm text-dmg-ink uppercase tracking-wide">
              TOOLKIT
            </h2>
            <ul
              className="mt-3.5 flex flex-wrap gap-2"
              aria-label="Core technologies and tools"
            >
              {EQUIPPED_TECH.map((tech) => (
                <li key={tech} className="pixel-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: CONTACT (honest email + LinkedIn + GitHub actions) */}
          <div
            id="contact"
            className="border-t-2 border-dmg-ink/25 pt-5 lg:border-t-0 lg:border-l-2 lg:pl-7 lg:pt-0"
          >
            <h2 className="font-pixel text-pixel-sm text-dmg-ink uppercase tracking-wide">
              CONTACT
            </h2>

            <p className="mt-3 font-pixel-body text-sm font-bold text-dmg-ink break-all">
              {SOCIAL_LINKS.email}
            </p>
            <p className="mt-0.5 font-pixel-body text-xs text-dmg-ink-secondary">
              {SOCIAL_LINKS.responseNote} · {SOCIAL_LINKS.timezone}
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  onClick={() => playBlip('click')}
                  onMouseEnter={() => playBlip('hover')}
                  className="pixel-btn pixel-btn--primary w-full text-xs"
                >
                  <PixelMailIcon />
                  <span>Email Me</span>
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  onMouseEnter={() => playBlip('hover')}
                  className="pixel-btn w-full text-xs"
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
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SOCIAL_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playBlip('click')}
                  onMouseEnter={() => playBlip('hover')}
                  className="pixel-btn w-full text-xs"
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
                  className="pixel-btn w-full text-xs"
                >
                  <PixelGitHubIcon />
                  <span>GitHub</span>
                  <PixelExternalIcon />
                </a>
              </div>
            </div>

            <span className="sr-only" role="status" aria-live="polite">
              {emailCopyState === 'copied'
                ? 'Email address copied to clipboard.'
                : emailCopyState === 'failed'
                  ? 'Could not copy email address.'
                  : ''}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
