import { useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { Project, ProjectCategory } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  onOpenDemo: (project: Project) => void;
}

export function ProjectsSection({ onOpenDemo }: ProjectsSectionProps) {
  const { playBlip } = useRetro();
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('all');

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
    </section>
  );
}
