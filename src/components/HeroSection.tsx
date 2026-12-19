import { LINKEDIN_PROFILE, PROFILE } from '../data/projects';
import { useRetro } from '../context/RetroContext';
import { LinkedInProfileCard } from './LinkedInProfileCard';
import { PixelExternalIcon } from './PixelArtwork';

interface HeroSectionProps {
  onExploreProjects: () => void;
}

export function HeroSection({ onExploreProjects }: HeroSectionProps) {
  const { playBlip } = useRetro();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-5xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12 sm:pb-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 items-center">
        {/* Left Column: Stepped Portrait Frame + Location Badge */}
        <div className="relative mx-auto w-[220px] sm:w-[240px] pb-3">
          <div className="pixel-box p-1.5">
            <div className="aspect-square w-full overflow-hidden border-2 border-dmg-ink bg-dmg-muted">
              <img
                src={PROFILE.avatarSrc}
                alt={PROFILE.avatarAlt}
                width={240}
                height={240}
                className={`pixel-idle-bob h-full w-full object-cover ${
                  PROFILE.avatarIsPhoto ? 'pixel-photo' : 'pixel-art-tinted'
                }`}
              />
            </div>
          </div>

          <span className="pixel-badge absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap z-10">
            {PROFILE.location}
          </span>
        </div>

        {/* Right Column: Identity, Role, Bio, Distinct Dual CTAs */}
        <div className="text-center md:text-left">
          <h1
            id="hero-heading"
            className="font-pixel text-[28px] sm:text-pixel-xl text-dmg-ink uppercase tracking-wide leading-[1.1]"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-2 font-pixel text-pixel-sm sm:text-pixel-base text-dmg-ink">
            {PROFILE.title}
          </p>

          <p className="mt-4 max-w-2xl font-pixel-body text-body-sm sm:text-body-base text-dmg-ink-secondary leading-[1.55] mx-auto md:mx-0">
            {PROFILE.bio}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4">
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
          </div>
        </div>
      </div>

      <LinkedInProfileCard />
    </section>
  );
}
