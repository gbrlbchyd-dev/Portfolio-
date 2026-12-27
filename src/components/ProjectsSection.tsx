import { useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  QUEST_LOG,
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
  const latestWork = QUEST_LOG[0];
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
          className="reveal-on-scroll pixel-box p-5 sm:p-7"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-6 items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block border-2 border-dmg-ink bg-dmg-accent px-2.5 py-0.5 font-pixel-body text-xs font-bold uppercase text-dmg-btn-primary-ink">
                  Currently Building
                </span>
                <span className="font-pixel-body text-xs font-bold text-dmg-ink-secondary">
                  Showcase case studies coming soon
                </span>
              </div>
              <h3 className="mt-3 font-pixel text-pixel-sm sm:text-pixel-base text-dmg-ink heading-balance">
                REAL-WORLD BUILDS IN ACTIVE DEVELOPMENT
              </h3>
              <p className="mt-2.5 prose-pretty font-pixel-body text-body-sm text-dmg-ink-secondary leading-[1.6]">
                Full project write-ups, architecture notes, and live demos will
                land here as each build ships. Explore active repositories on
                GitHub or jump straight to my capstone experience below.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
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

            {latestWork && (
              <div className="pixel-card-flat p-4">
                <p className="font-pixel text-xs text-dmg-accent uppercase tracking-wide">
                  CAPSTONE SPOTLIGHT · {latestWork.period}
                </p>
                <p className="mt-1.5 font-pixel-body text-body-sm font-bold text-dmg-ink">
                  {latestWork.role}
                </p>
                <p className="mt-1 font-pixel-body text-xs text-dmg-ink-secondary leading-relaxed">
                  {latestWork.summary}
                </p>
                <ul
                  className="mt-3 flex flex-wrap gap-1.5"
                  aria-label="Capstone stack"
                >
                  {latestWork.stack.map((tech) => (
                    <li key={tech} className="pixel-tag text-xs">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
