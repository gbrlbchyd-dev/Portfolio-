import { QUEST_LOG } from '../data/projects';
import { PixelBriefcaseIcon } from './PixelArtwork';

export function QuestLogSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="cv-section mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Header + 2px Horizontal Divider */}
      <div data-reveal className="reveal-on-scroll mb-6 flex items-center gap-4">
        <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-dmg-ink bg-dmg-accent text-dmg-btn-primary-ink shrink-0">
          <PixelBriefcaseIcon />
        </span>
        <h2
          id="experience-heading"
          className="font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink whitespace-nowrap"
        >
          02 / EXPERIENCE
        </h2>
        <div className="h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      {/* Vertical Pixel Spine + Role Cards */}
      <ol className="relative space-y-5 pl-6 sm:pl-8 before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-[2px] before:bg-dmg-ink">
        {QUEST_LOG.map((entry) => (
          <li key={entry.id} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-6 sm:-left-8 top-5 h-5 w-5 border-2 border-dmg-ink ${
                entry.status === 'CURRENT'
                  ? 'bg-dmg-accent'
                  : 'bg-dmg-surface'
              }`}
            />

            <article
              data-reveal
              className="reveal-on-scroll pixel-card-hover pixel-box p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="pixel-badge">{entry.period}</span>
                  {entry.location && (
                    <span className="font-pixel-body text-sm font-bold text-dmg-ink-secondary">
                      {entry.location}
                    </span>
                  )}
                </div>

                <span
                  className={`px-2 py-0.5 border-2 border-dmg-ink font-pixel-body text-xs font-bold uppercase ${
                    entry.status === 'CURRENT'
                      ? 'bg-dmg-accent text-dmg-btn-primary-ink'
                      : 'bg-dmg-input text-dmg-ink'
                  }`}
                >
                  {entry.status === 'CURRENT' ? 'Current' : 'Previous'}
                </span>
              </div>

              <h3 className="mt-3.5 font-pixel text-pixel-base sm:text-pixel-lg uppercase text-dmg-ink heading-balance leading-snug">
                {entry.organization}
              </h3>

              <p className="mt-1.5 font-pixel-body text-body-base font-bold text-dmg-accent">
                {entry.role}
              </p>

              <p className="mt-1 prose-pretty font-pixel-body text-body-sm text-dmg-ink-secondary">
                {entry.summary}
              </p>

              <ul
                className="mt-3 flex flex-wrap gap-2"
                aria-label={`${entry.organization} technologies`}
              >
                {entry.stack.map((item) => (
                  <li key={item} className="pixel-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
