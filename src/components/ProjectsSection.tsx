import { useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  SOCIAL_LINKS,
} from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { Project, ProjectCategory } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { PixelExternalIcon, PixelGitHubIcon } from './PixelArtwork';

interface ProjectsSectionProps {
  onOpenDemo: (project: Project) => void;
}

export function ProjectsSection({ onOpenDemo }: ProjectsSectionProps) {
  const { playBlip } = useRetro();
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('all');

  const hasProjects = PROJECTS.length > 0;
  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="cv-section mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Header + 2px Horizontal Divider */}
      <div data-reveal className="reveal-on-scroll mb-5 flex items-center gap-4">
        <h2
          id="projects-heading"
          className="font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink whitespace-nowrap"
        >
          01 / FEATURED PROJECTS
        </h2>
        <div className="h-[2px] flex-1 bg-dmg-ink" aria-hidden="true" />
      </div>

      {hasProjects ? (
        <>
          {/* Category Filter Strip */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      playBlip('click');
                      setSelectedCategory(category.id);
                    }}
                    onMouseEnter={() => playBlip('hover')}
                    className="pixel-filter-pill"
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <p
              aria-live="polite"
              className="font-pixel-body text-sm font-bold text-dmg-ink-secondary"
            >
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </p>
          </div>

          {/* Responsive 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenDemo={onOpenDemo}
              />
            ))}
          </div>
        </>
      ) : (
        <div
          data-reveal
          className="reveal-on-scroll pixel-box px-5 py-8 sm:px-8 sm:py-10 text-center"
        >
          <span className="inline-block border-2 border-dmg-ink bg-dmg-accent px-2.5 py-0.5 font-pixel-body text-xs font-bold uppercase text-dmg-btn-primary-ink">
            In Progress
          </span>
          <h3 className="mt-3 font-pixel text-pixel-sm sm:text-pixel-base text-dmg-ink heading-balance">
            PROJECTS COMING SOON
          </h3>
          <p className="mx-auto mt-3 max-w-xl prose-pretty font-pixel-body text-body-sm sm:text-body-base text-dmg-ink-secondary leading-[1.6]">
            Real-world projects are currently in active development and will be
            featured here as they ship. In the meantime, check out my latest
            work and experiments on GitHub.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={SOCIAL_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playBlip('click')}
              onMouseEnter={() => playBlip('hover')}
              className="pixel-btn pixel-btn--primary min-h-[44px]"
            >
              <PixelGitHubIcon />
              <span>GitHub</span>
              <PixelExternalIcon />
            </a>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                playBlip('click');
                document
                  .getElementById('experience')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onMouseEnter={() => playBlip('hover')}
              className="pixel-btn min-h-[44px]"
            >
              <span>See Experience</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
