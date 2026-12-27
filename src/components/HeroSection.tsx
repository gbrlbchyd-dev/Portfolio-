import {
  AI_TOOLS,
  IDE_TOOLS,
  LINKEDIN_PROFILE,
  PROFILE,
  SOCIAL_LINKS,
  TECH_STACK_GROUPS,
} from '../data/projects';
import { useRetro } from '../context/RetroContext';
import { PixelExternalIcon, PixelGitHubIcon } from './PixelArtwork';
import { AiToolLogo, IdeLogo, TechLogo } from './TechIcons';

interface HeroSectionProps {
  onExploreProjects: () => void;
}

const QUICK_FACTS = [
  {
    label: 'DEGREE TRACK',
    value: 'BS Information Systems',
    detail: 'System & Network Security',
    href: '#education',
  },
  {
    label: 'FOCUS AREAS',
    value: 'UI/UX · Full-Stack',
    detail: 'React, TypeScript & Security',
    href: '#toolkit-heading',
  },
  {
    label: 'AVAILABILITY',
    value: 'Open to Roles',
    detail: 'Internships & Junior SWE',
    href: '#contact',
  },
] as const;

export function HeroSection({ onExploreProjects }: HeroSectionProps) {
  const { playBlip } = useRetro();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 lg:gap-10 items-center">
        {/* Left Column: Stepped Portrait Frame (static, stays opacity: 1 for LCP) */}
        <div className="relative mx-auto w-[220px] sm:w-[240px]">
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
        </div>

        {/* Right Column: Eyebrow, Fluid H1, Role, Readable Bio, Action Row */}
        <div className="hero-stagger text-center md:text-left">
          <p
            className="hero-enter inline-flex items-center gap-2 border-2 border-dmg-ink bg-dmg-input px-2.5 py-1 font-pixel-body text-xs font-bold uppercase tracking-wide text-dmg-ink"
            style={{ '--stagger-index': 0 } as React.CSSProperties}
          >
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
            className="hero-enter mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center sm:justify-center md:justify-start gap-3"
            style={{ '--stagger-index': 4 } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={() => {
                playBlip('click');
                onExploreProjects();
              }}
              onMouseEnter={() => playBlip('hover')}
              className="pixel-btn pixel-btn--primary col-span-2 w-full sm:w-auto"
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
              className="pixel-btn w-full sm:w-auto"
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
              className="pixel-btn w-full sm:w-auto"
            >
              <PixelGitHubIcon />
              <span>GitHub</span>
              <PixelExternalIcon />
            </a>
          </div>

          <p
            className="hero-enter mt-3 font-pixel-body text-xs text-dmg-ink-secondary"
            style={{ '--stagger-index': 4 } as React.CSSProperties}
          >
            Tip: 3 hidden easter eggs are tucked inside — try the{' '}
            <kbd className="border border-dmg-ink/40 bg-dmg-input px-1 py-0.5 font-mono text-xs font-bold text-dmg-ink">
              &gt;_
            </kbd>{' '}
            terminal in the footer.
          </p>
        </div>
      </div>

      {/* Actionable Quick-Facts Strip (each card jumps straight to its section) */}
      <nav
        aria-label="Quick profile facts"
        className="hero-enter pixel-box mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-dmg-ink/25"
        style={{ '--stagger-index': 5 } as React.CSSProperties}
      >
        {QUICK_FACTS.map((fact) => (
          <a
            key={fact.label}
            href={fact.href}
            onClick={(e) => {
              e.preventDefault();
              playBlip('click');
              document
                .getElementById(fact.href.slice(1))
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            onMouseEnter={() => playBlip('hover')}
            className="group block p-4 text-center sm:text-left transition-colors hover:bg-dmg-surface-hover focus-visible:outline-offset-[-3px]"
          >
            <span className="flex items-center justify-center sm:justify-between font-pixel text-pixel-xs text-dmg-ink-secondary uppercase tracking-wide gap-2">
              <span>{fact.label}</span>
              <span
                aria-hidden="true"
                className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 text-dmg-accent"
              >
                ↓
              </span>
            </span>
            <span className="mt-1 block font-pixel-body text-body-base font-bold text-dmg-ink">
              {fact.value}
            </span>
            <span className="mt-0.5 block font-pixel-body text-sm text-dmg-ink-secondary">
              {fact.detail}
            </span>
          </a>
        ))}
      </nav>

      {/* Unified Compact Spec-Sheet (secondary elevation tier to keep focal hierarchy sharp) */}
      <div
        aria-labelledby="toolkit-heading"
        className="hero-enter pixel-card-flat mt-5 overflow-hidden"
        style={{ '--stagger-index': 6 } as React.CSSProperties}
      >
        <div className="flex items-center gap-3 px-4 pt-3.5 pb-2.5 sm:px-5 border-b-2 border-dmg-ink/20">
          <h2
            id="toolkit-heading"
            className="font-pixel text-pixel-xs sm:text-pixel-sm text-dmg-ink uppercase tracking-wide whitespace-nowrap"
          >
            TOOLKIT &amp; WORKFLOW
          </h2>
          <div className="h-[2px] flex-1 bg-dmg-ink/20" aria-hidden="true" />
          <span className="font-pixel text-xs text-dmg-ink-secondary tabular-nums whitespace-nowrap">
            {TECH_STACK_GROUPS.reduce((sum, g) => sum + g.items.length, 0) +
              IDE_TOOLS.length +
              AI_TOOLS.length}{' '}
            TOOLS
          </span>
        </div>

        <dl className="divide-y-2 divide-dmg-ink/15">
          {TECH_STACK_GROUPS.map((group) => (
            <div key={group.id} className="toolkit-row">
              <dt className="toolkit-label">{group.label}</dt>
              <dd className="min-w-0 flex-1">
                <ul
                  className="flex flex-wrap gap-1.5 sm:gap-2"
                  aria-label={group.label}
                >
                  {group.items.map((item) => (
                    <li key={item.name} className="toolkit-chip">
                      <TechLogo icon={item.icon} />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}

          {/* Bottom Split Row: IDEs | AI Tools */}
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] divide-y-2 md:divide-y-0 md:divide-x-2 divide-dmg-ink/15">
            <div className="toolkit-row">
              <dt className="toolkit-label toolkit-label--short">IDEs</dt>
              <dd className="min-w-0 flex-1">
                <ul
                  className="flex flex-wrap gap-1.5 sm:gap-2"
                  aria-label="IDEs and code editors"
                >
                  {IDE_TOOLS.map((ide) => (
                    <li
                      key={ide.id}
                      className="toolkit-chip"
                      title={`${ide.name} (${ide.provider})`}
                    >
                      <IdeLogo icon={ide.id} />
                      <span>{ide.name}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>

            <div className="toolkit-row">
              <dt className="toolkit-label toolkit-label--short">AI TOOLS</dt>
              <dd className="min-w-0 flex-1">
                <ul
                  className="flex flex-wrap gap-1.5 sm:gap-2"
                  aria-label="AI tools used in workflow"
                >
                  {AI_TOOLS.map((tool) => (
                    <li
                      key={tool.id}
                      className="toolkit-chip"
                      title={`${tool.name} (${tool.provider})`}
                    >
                      <AiToolLogo icon={tool.id} />
                      <span>{tool.name}</span>
                      <span className="hidden sm:inline font-pixel-body text-xs font-normal text-dmg-ink-secondary">
                        · {tool.provider}
                      </span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}
