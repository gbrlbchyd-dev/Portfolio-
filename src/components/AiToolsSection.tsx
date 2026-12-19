import { AI_TOOLS } from '../data/projects';
import { AiToolLogo } from './TechIcons';

export function AiToolsSection() {
  return (
    <section
      id="ai-tools"
      aria-labelledby="ai-tools-heading"
      className="cv-section mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Header + 2px Horizontal Divider */}
      <div data-reveal className="reveal-on-scroll mb-6 flex items-center gap-4">
        <h2
          id="ai-tools-heading"
          className="font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink whitespace-nowrap"
        >
          04 / AI TOOLS &amp; WORKFLOW
        </h2>
        <div className="h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      {/* Responsive 3-Column AI Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {AI_TOOLS.map((tool) => (
          <article
            key={tool.id}
            data-reveal
            className="reveal-on-scroll pixel-card-hover pixel-box flex h-full flex-col justify-between p-4 sm:p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-dmg-ink bg-dmg-accent text-dmg-btn-primary-ink">
                    <AiToolLogo icon={tool.id} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-pixel text-pixel-base text-dmg-ink heading-balance leading-tight">
                      {tool.name}
                    </h3>
                    <p className="mt-0.5 font-pixel-body text-xs font-bold uppercase tracking-wide text-dmg-ink-secondary">
                      {tool.provider}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 border-2 border-dmg-ink bg-dmg-input px-2 py-0.5 font-pixel-body text-xs font-bold uppercase text-dmg-ink">
                  {tool.role}
                </span>
              </div>

              <p className="mt-4 prose-pretty font-pixel-body text-body-sm text-dmg-ink-secondary">
                {tool.description}
              </p>
            </div>

            <ul
              className="mt-4 flex flex-wrap gap-2 border-t-2 border-dmg-ink/20 pt-3"
              aria-label={`${tool.name} workflows`}
            >
              {tool.workflows.map((workflow) => (
                <li key={workflow} className="pixel-tag">
                  {workflow}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
