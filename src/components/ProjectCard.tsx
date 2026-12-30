import { useRetro } from '../context/RetroContext';
import type { Project } from '../types/portfolio';
import { PixelExternalIcon } from './PixelArtwork';

interface ProjectCardProps {
  project: Project;
  onOpenDemo: (project: Project) => void;
  featured?: boolean;
}

function isHttpUrl(url?: string): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

export function ProjectCard({
  project,
  onOpenDemo,
  featured = false,
}: ProjectCardProps) {
  const { playBlip } = useRetro();
  const hasLiveUrl = isHttpUrl(project.liveUrl);

  const actions = (
    <div
      className={
        featured
          ? 'mt-5 flex flex-wrap items-center gap-3'
          : hasLiveUrl
            ? 'mt-5 grid grid-cols-2 gap-2.5'
            : 'mt-5 grid grid-cols-2 gap-3'
      }
    >
      {hasLiveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playBlip('click')}
          onMouseEnter={() => playBlip('hover')}
          className={`pixel-btn pixel-btn--primary text-pixel-xs sm:text-pixel-sm ${
            featured ? '' : 'col-span-2 w-full'
          }`}
          aria-label={`Open live app for ${project.title}`}
        >
          <span>Live App</span>
          <PixelExternalIcon />
        </a>
      )}

      <button
        type="button"
        onClick={() => {
          playBlip('click');
          onOpenDemo(project);
        }}
        onMouseEnter={() => playBlip('hover')}
        className={`pixel-btn text-pixel-xs sm:text-pixel-sm ${
          hasLiveUrl ? '' : 'pixel-btn--primary'
        } ${featured ? '' : 'w-full'}`}
      >
        Case Study
      </button>

      <a
        href={project.codeUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playBlip('click')}
        onMouseEnter={() => playBlip('hover')}
        className={`pixel-btn text-pixel-xs sm:text-pixel-sm ${
          featured ? '' : 'w-full'
        }`}
        aria-label={`View source code for ${project.title}`}
      >
        <span>Code</span>
        <PixelExternalIcon />
      </a>
    </div>
  );

  if (featured) {
    return (
      <article
        data-reveal
        className="reveal-on-scroll pixel-card-hover pixel-box p-4 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.15fr)_1fr] gap-5 sm:gap-6 items-center">
          {/* Left: Framed 16:9 Pixel-Art Thumbnail */}
          <div className="aspect-video w-full overflow-hidden border-2 border-dmg-ink bg-dmg-canvas">
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              width={640}
              height={360}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover ${
                project.thumbnailIsPhoto ? 'pixel-photo' : 'pixel-art-tinted'
              }`}
            />
          </div>

          {/* Right: Spotlight Copy, Key Metrics, Tags & Actions */}
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <p className="font-pixel-body text-xs font-bold uppercase tracking-wide text-dmg-ink-secondary">
                {project.number} · {project.category} · {project.year}
              </p>

              <h3 className="mt-1 font-pixel text-pixel-lg text-dmg-ink heading-balance">
                {project.title}
              </h3>

              <p className="mt-2.5 prose-pretty font-pixel-body text-body-sm sm:text-body-base text-dmg-ink-secondary leading-[1.6]">
                {project.description}
              </p>

              {project.metrics.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="border-2 border-dmg-ink bg-dmg-input px-2 py-1.5 text-center"
                    >
                      <p className="font-pixel-body text-xs font-bold uppercase text-dmg-ink-secondary">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 font-pixel text-xs sm:text-sm text-dmg-ink">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label={`${project.title} technologies`}
              >
                {project.tags.map((tag) => (
                  <li key={tag} className="pixel-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {actions}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      data-reveal
      className="reveal-on-scroll pixel-card-hover pixel-box flex h-full flex-col justify-between p-4 sm:p-5"
    >
      <div>
        {/* 1. Framed 16:9 Pixel-Art Thumbnail */}
        <div className="aspect-video w-full overflow-hidden border-2 border-dmg-ink bg-dmg-canvas">
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            width={320}
            height={180}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover ${
              project.thumbnailIsPhoto ? 'pixel-photo' : 'pixel-art-tinted'
            }`}
          />
        </div>

        {/* 2. Unified Eyebrow Meta + Balanced Title */}
        <p className="mt-3 font-pixel-body text-xs font-bold uppercase tracking-wide text-dmg-ink-secondary">
          {project.number} · {project.category} · {project.year}
        </p>

        <h3 className="mt-1 font-pixel text-pixel-base text-dmg-ink heading-balance">
          {project.title}
        </h3>

        {/* 3. Concise Description (no line-clamp clipping of pixel descenders) */}
        <p className="mt-2 prose-pretty font-pixel-body text-body-sm text-dmg-ink-secondary min-h-[3.2rem]">
          {project.description}
        </p>

        {/* 4. Compact Bordered Tech Tags */}
        <ul
          className="mt-3 flex flex-wrap gap-2"
          aria-label={`${project.title} technologies`}
        >
          {project.tags.map((tag) => (
            <li key={tag} className="pixel-tag">
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {/* 5. Bottom Action Row (surfaces Live App directly when available) */}
      {actions}
    </article>
  );
}
