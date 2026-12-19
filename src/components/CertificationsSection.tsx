import { useState } from 'react';
import { CERTIFICATIONS, CREDENTIAL_FILTERS } from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { CredentialFilter } from '../types/portfolio';
import { copyTextToClipboard } from '../utils/clipboard';
import { LinkedInProfileCard } from './LinkedInProfileCard';
import { PixelCopyIcon, PixelExternalIcon } from './PixelArtwork';

export function CertificationsSection() {
  const { playBlip } = useRetro();
  const [selectedFilter, setSelectedFilter] = useState<CredentialFilter>('all');
  const [copyStatus, setCopyStatus] = useState<{
    id: string;
    state: 'copied' | 'failed';
  } | null>(null);

  const visibleItems =
    selectedFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.kind === selectedFilter);

  const handleCopyId = async (id: string, credentialId: string) => {
    const ok = await copyTextToClipboard(credentialId);
    playBlip(ok ? 'success' : 'click');
    setCopyStatus({ id, state: ok ? 'copied' : 'failed' });
    window.setTimeout(() => setCopyStatus(null), 2200);
  };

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
          03 / CERTIFICATIONS &amp; LINKEDIN
        </h2>
        <div className="h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      {/* LinkedIn Profile Summary Card */}
      <LinkedInProfileCard />

      {/* Filter Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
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
                onClick={() => {
                  playBlip('click');
                  setSelectedFilter(filter.id);
                }}
                onMouseEnter={() => playBlip('hover')}
                className="pixel-filter-pill"
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="font-pixel-body text-sm font-bold text-dmg-ink-secondary"
        >
          Showing {visibleItems.length} of {CERTIFICATIONS.length} credentials
        </p>
      </div>

      {/* Responsive 2-Column Credential Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleItems.map((entry) => {
          const entryStatus =
            copyStatus?.id === entry.id ? copyStatus.state : null;
          const hasValidUrl = Boolean(
            entry.credentialUrl && /^https?:\/\//i.test(entry.credentialUrl),
          );

          return (
            <article
              key={entry.id}
              data-reveal
              className="reveal-on-scroll pixel-card-hover pixel-box flex h-full flex-col justify-between p-4 sm:p-5"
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
                    ID: <span className="font-bold text-dmg-ink">{entry.credentialId}</span>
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
                      onClick={() =>
                        void handleCopyId(entry.id, entry.credentialId!)
                      }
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
                      onClick={() => playBlip('click')}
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
    </section>
  );
}
