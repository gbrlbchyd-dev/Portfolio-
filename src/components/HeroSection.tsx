import {
  AI_TOOLS,
  LINKEDIN_PROFILE,
  PROFILE,
  SOCIAL_LINKS,
  TECH_STACK,
} from '../data/projects';
import { useRetro } from '../context/RetroContext';
import { PixelExternalIcon, PixelGitHubIcon } from './PixelArtwork';
import { AiToolLogo, TechLogo } from './TechIcons';

interface HeroSectionProps {
  onExploreProjects: () => void;
}

const QUICK_FACTS = [
  {
    label: 'DEGREE TRACK',
    value: 'BS Information Systems',
    detail: 'System & Network Security',
  },
  {
    label: 'FOCUS AREAS',
    value: 'UI/UX · Full-Stack',
    detail: 'React, TypeScript & Security',
  },
  {
    label: 'AVAILABILITY',
    value: 'Open to Roles',
    detail: 'Internships & Junior SWE',
  },
] as const;

export function HeroSection({ onExploreProjects }: HeroSectionProps) {
  const { playBlip } = useRetro();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-5xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 lg:gap-10 items-center">
        {/* Left Column: Stepped Portrait Frame + Location Badge (static, stays opacity: 1 for LCP) */}
        <div className="relative mx-auto w-[220px] sm:w-[240px] pb-3">
          <div className="pixel-box p-1.5">
            <div className="aspect-square w-full overflow-hidden border-2 border-dmg-ink bg-dmg-muted">
              <img
                src={PROFILE.avatarSrc}
                alt={PROFILE.avatarAlt}
                width={240}
                height={240}
                decoding="sync"
                {...({ fetchpriority: 'high' } as Record<string, string>)}
                className={`h-full w-full object-cover ${
                  PROFILE.avatarIsPhoto ? 'pixel-photo' : 'pixel-art-tinted'
                }`}
              />
            </div>
          </div>

          <span className="pixel-badge absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap z-10">
            {PROFILE.location}
          </span>
        </div>

        {/* Right Column: Eyebrow, Fluid H1, Role, Readable Bio, Action Row */}
        <div className="hero-stagger text-center md:text-left">
          <p
            className="hero-enter inline-flex items-center gap-2 border-2 border-dmg-ink bg-dmg-input px-2.5 py-1 font-pixel-body text-xs font-bold uppercase tracking-wide text-dmg-ink"
            style={{ '--stagger-index': 0 } as React.CSSProperties}
          >
            <span>{PROFILE.statusBadge}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </p>

          <h1
            id="hero-heading"
            className="hero-enter mt-3 font-pixel text-pixel-xl text-dmg-ink uppercase tracking-wide leading-[1.1] heading-balance"
            style={{ '--stagger-index': 1 } as React.CSSProperties}
          >
            {PROFILE.name}
          </h1>

          <p
            className="hero-enter mt-2 font-pixel text-pixel-sm sm:text-pixel-base text-dmg-ink"
            style={{ '--stagger-index': 2 } as React.CSSProperties}
          >
            {PROFILE.title}
          </p>

          <p
            className="hero-enter mt-4 prose-pretty font-pixel-body text-body-sm sm:text-body-base text-dmg-ink-secondary leading-[1.6] mx-auto md:mx-0"
            style={{ '--stagger-index': 3 } as React.CSSProperties}
          >
            {PROFILE.bio}
          </p>

          <div
            className="hero-enter mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3"
            style={{ '--stagger-index': 4 } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={() => {
                playBlip('click');
                onExploreProjects();
              }}
              onMouseEnter={() => playBlip('hover')}
              className="pixel-btn pixel-btn--primary"
            >
              <span>View Projects</span>
              <span aria-hidden="true">↓</span>
            </button>

            <a
              href={LINKEDIN_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playBlip('click')}
              onMouseEnter={() => playBlip('hover')}
              className="pixel-btn"
            >
              <span>LinkedIn</span>
              <PixelExternalIcon />
            </a>

            <a
              href={SOCIAL_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playBlip('click')}
              onMouseEnter={() => playBlip('hover')}
              className="pixel-btn"
            >
              <PixelGitHubIcon />
              <span>GitHub</span>
              <PixelExternalIcon />
            </a>
          </div>
        </div>
      </div>

      {/* Quick-Facts Strip */}
      <dl
        aria-label="Quick profile facts"
        className="hero-enter pixel-box mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-dmg-ink/25"
        style={{ '--stagger-index': 5 } as React.CSSProperties}
      >
        {QUICK_FACTS.map((fact) => (
          <div key={fact.label} className="p-4 text-center sm:text-left">
            <dt className="font-pixel text-pixel-xs text-dmg-ink-secondary uppercase tracking-wide">
              {fact.label}
            </dt>
            <dd className="mt-1 font-pixel-body text-body-base font-bold text-dmg-ink">
              {fact.value}
            </dd>
            <dd className="mt-0.5 font-pixel-body text-sm text-dmg-ink-secondary">
              {fact.detail}
            </dd>
          </div>
        ))}
      </dl>

      {/* Tech Stack With Brand Icons (placed immediately after personal details) */}
      <div
        aria-labelledby="tech-stack-heading"
        className="hero-enter pixel-box mt-5 p-4 sm:p-5"
        style={{ '--stagger-index': 6 } as React.CSSProperties}
      >
        <div className="mb-3.5 flex items-center gap-3">
          <h2
            id="tech-stack-heading"
            className="font-pixel text-pixel-xs sm:text-pixel-sm text-dmg-ink uppercase tracking-wide whitespace-nowrap"
          >
            TECH STACK
          </h2>
          <div className="h-[2px] flex-1 bg-dmg-ink/25" aria-hidden="true" />
        </div>

        <ul
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
          aria-label="Core technologies and tools"
        >
          {TECH_STACK.map((item) => (
            <li
              key={item.name}
              className="pixel-card-hover flex items-center gap-2.5 border-2 border-dmg-ink bg-dmg-input px-3 py-2.5 font-pixel-body text-sm font-bold text-dmg-ink"
            >
              <TechLogo
                icon={item.icon}
                className="h-5 w-5 text-dmg-accent"
              />
              <span className="truncate">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* AI Tools Strip (compact matching panel directly underneath Tech Stack) */}
      <div
        aria-labelledby="ai-tools-heading"
        className="hero-enter pixel-box mt-4 p-4 sm:p-5"
        style={{ '--stagger-index': 7 } as React.CSSProperties}
      >
        <div className="mb-3.5 flex items-center gap-3">
          <h2
            id="ai-tools-heading"
            className="font-pixel text-pixel-xs sm:text-pixel-sm text-dmg-ink uppercase tracking-wide whitespace-nowrap"
          >
            AI TOOLS
          </h2>
          <div className="h-[2px] flex-1 bg-dmg-ink/25" aria-hidden="true" />
        </div>

        <ul
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
          aria-label="AI tools used in workflow"
        >
          {AI_TOOLS.map((tool) => (
            <li
              key={tool.id}
              className="pixel-card-hover flex items-center gap-2.5 border-2 border-dmg-ink bg-dmg-input px-3 py-2.5 font-pixel-body text-sm font-bold text-dmg-ink"
            >
              <AiToolLogo
                icon={tool.id}
                className="h-5 w-5 text-dmg-accent"
              />
              <span className="truncate">{tool.name}</span>
              <span className="ml-auto font-pixel-body text-xs font-normal text-dmg-ink-secondary">
                {tool.provider}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
