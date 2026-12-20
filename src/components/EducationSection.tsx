import { EDUCATION } from '../data/projects';
import { PixelBookOpenIcon } from './PixelArtwork';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="cv-section mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Header + 2px Horizontal Divider */}
      <div data-reveal className="reveal-on-scroll mb-6 flex items-center gap-4">
        <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-dmg-ink bg-dmg-accent text-dmg-btn-primary-ink shrink-0">
          <PixelBookOpenIcon />
        </span>
        <h2
          id="education-heading"
          className="font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink whitespace-nowrap"
        >
          03 / EDUCATION
        </h2>
        <div className="h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      <div
        className={`grid grid-cols-1 gap-5 ${
          EDUCATION.length > 1 ? 'md:grid-cols-2' : ''
        }`}
      >
        {EDUCATION.map((edu) => (
          <article
            key={edu.id}
            data-reveal
            className="reveal-on-scroll pixel-card-hover pixel-box p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="pixel-badge">{edu.period}</span>
              {edu.location && (
                <span className="font-pixel-body text-sm font-bold text-dmg-ink-secondary">
                  {edu.location}
                </span>
              )}
            </div>

            <h3 className="mt-3.5 font-pixel text-pixel-base sm:text-pixel-lg uppercase text-dmg-ink heading-balance leading-snug">
              {edu.school}
            </h3>

            <p className="mt-1.5 font-pixel-body text-body-base font-bold text-dmg-accent">
              {edu.degree}
            </p>

            {edu.fieldOfStudy && (
              <p className="mt-0.5 font-pixel-body text-body-sm text-dmg-ink-secondary">
                {edu.fieldOfStudy}
              </p>
            )}

            {edu.honors && (
              <p className="mt-1.5 prose-pretty font-pixel-body text-sm text-dmg-ink-secondary">
                {edu.honors}
              </p>
            )}

            {edu.activities && (
              <p className="mt-1 prose-pretty font-pixel-body text-sm text-dmg-ink-secondary">
                Activities: {edu.activities}
              </p>
            )}

            {edu.highlights && edu.highlights.length > 0 && (
              <ul
                className="mt-3 flex flex-wrap gap-2"
                aria-label={`${edu.school} highlights`}
              >
                {edu.highlights.map((item) => (
                  <li key={item} className="pixel-tag">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
