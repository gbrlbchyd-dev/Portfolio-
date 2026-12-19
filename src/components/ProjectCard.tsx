import { useRetro } from '../context/RetroContext';
import type { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  onOpenDemo: (project: Project) => void;
}

export function ProjectCard({ project, onOpenDemo }: ProjectCardProps) {
  const { playBlip } = useRetro();

  return (
    <article className="pixel-box flex h-full flex-col justify-between p-4">
      <div>
        {/* 1. Framed 16:9 Pixel-Art Thumbnail */}
        <div className="aspect-video w-full overflow-hidden border-2 border-dmg-ink bg-dmg-canvas">
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            width={320}
            height={180}
            loading="lazy"
            className={`h-full w-full object-cover ${
              project.thumbnailIsPhoto ? 'pixel-photo' : 'pixel-art-tinted'
            }`}
          />
        </div>

        {/* 2. Meta strip + Numbered Title */}
        <div className="mt-3 flex items-center justify-between gap-2 font-pixel-body text-xs font-bold uppercase text-dmg-ink-secondary">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-1 font-pixel text-pixel-base text-dmg-ink">
          {project.number} / {project.title}
        </h3>

        {/* 3. Concise Description (no line-clamp clipping of pixel descenders) */}
        <p className="mt-2 font-pixel-body text-body-sm text-dmg-ink-secondary min-h-[3.1rem]">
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
          className="pixel-btn w-full text-pixel-sm"
        >
          Demo
        </button>

        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playBlip('click')}
          onMouseEnter={() => playBlip('hover')}
          className="pixel-btn w-full text-pixel-sm"
          aria-label={`View source code for ${project.title}`}
        >
          Code
        </a>
      </div>
    </article>
  );
}
