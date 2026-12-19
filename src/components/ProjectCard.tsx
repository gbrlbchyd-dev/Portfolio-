import { useRetro } from '../context/RetroContext';
import type { Project } from '../types/portfolio';
import { PixelExternalIcon } from './PixelArtwork';

interface ProjectCardProps {
  project: Project;
  onOpenDemo: (project: Project) => void;
}

export function ProjectCard({ project, onOpenDemo }: ProjectCardProps) {
  const { playBlip } = useRetro();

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

      {/* 5. Equal-Width Bottom Action Pair */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            playBlip('click');
            onOpenDemo(project);
          }}
          onMouseEnter={() => playBlip('hover')}
          className="pixel-btn pixel-btn--primary w-full text-pixel-xs sm:text-pixel-sm"
        >
          Case Study
        </button>

        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playBlip('click')}
          onMouseEnter={() => playBlip('hover')}
          className="pixel-btn w-full text-pixel-xs sm:text-pixel-sm"
          aria-label={`View source code for ${project.title}`}
        >
          <span>Code</span>
          <PixelExternalIcon />
        </a>
      </div>
    </article>
  );
}
