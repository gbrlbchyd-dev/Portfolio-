import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { RetroProvider, useRetro } from './context/RetroContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { QuestLogSection } from './components/QuestLogSection';
import { EducationSection } from './components/EducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { UtilityDock } from './components/UtilityDock';
import { CrtOverlay } from './components/CrtOverlay';
import { PixelTouchPointer } from './components/PixelTouchPointer';
import { SecretToast } from './components/SecretToast';
import { AbbeyRoadCrossing } from './components/AbbeyRoadCrossing';
import { SpinningVinyl } from './components/SpinningVinyl';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useKonamiCode } from './hooks/useKonamiCode';
import { logConsoleEasterEgg } from './utils/consoleEgg';
import { scrollToElement } from './utils/scroll';
import type { ModalState } from './components/ProjectDemoModal';
import { PROFILE, SOCIAL_LINKS } from './data/projects';
import type { NavSectionId, Project } from './types/portfolio';

const ProjectDemoModal = lazy(() => import('./components/ProjectDemoModal'));
const RetroTerminalModal = lazy(() => import('./components/RetroTerminalModal'));
const SpinningCatModal = lazy(() => import('./components/SpinningCatModal'));

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

function PortfolioShell() {
  const { unlockSecret, playBlip, prefersReducedMotion } = useRetro();
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [modal, setModal] = useState<ModalState>({ kind: 'closed' });
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [catMemeOpen, setCatMemeOpen] = useState(false);

  useScrollReveal();

  // Print one-shot styled DevTools console greeting & mini-CTF clue
  useEffect(() => {
    logConsoleEasterEgg();
  }, []);

  // Konami Code (↑↑↓↓←→←→BA) unlocks Classic Game Boy DMG Green palette
  const handleKonamiUnlock = useCallback(() => {
    unlockSecret('konami');
  }, [unlockSecret]);
  useKonamiCode(handleKonamiUnlock);

  const openTerminal = useCallback(() => {
    playBlip('click');
    setModal({ kind: 'closed' });
    setCatMemeOpen(false);
    setTerminalOpen(true);
    unlockSecret('terminal');
  }, [playBlip, unlockSecret]);

  // Global terminal shortcuts: ` (backtick outside inputs) or Ctrl/Cmd + K
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setTerminalOpen((prev) => {
          const next = !prev;
          if (next) {
            setModal({ kind: 'closed' });
            unlockSecret('terminal');
          }
          return next;
        });
        return;
      }

      if (
        event.key === '`' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableElement(event.target)
      ) {
        event.preventDefault();
        openTerminal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openTerminal, unlockSecret]);

  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'home',
      'projects',
      'experience',
      'education',
      'certifications',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveSection(id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));

    const handleBottomScroll = () => {
      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 32;
      if (reachedBottom) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleBottomScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleBottomScroll);
    };
  }, []);

  const navigateToSection = useCallback(
    (id: NavSectionId) => {
      setActiveSection(id);
      scrollToElement(id, prefersReducedMotion);
    },
    [prefersReducedMotion],
  );

  const handleOpenDemo = useCallback((project: Project) => {
    setModal({ kind: 'project', project });
  }, []);

  const handleOpenResume = useCallback(() => {
    setModal({ kind: 'resume' });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModal({ kind: 'closed' });
  }, []);

  return (
    <div className="min-h-screen bg-dmg-canvas text-dmg-ink font-pixel-body">
      <div className="scroll-progress-bar" aria-hidden="true" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 pixel-btn pixel-btn--primary"
      >
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenResume={handleOpenResume}
      />

      <main id="main-content">
        <HeroSection onExploreProjects={() => navigateToSection('projects')} />
        <ProjectsSection onOpenDemo={handleOpenDemo} />
        <QuestLogSection />
        <EducationSection />
        <CertificationsSection />
        <UtilityDock />
      </main>

      <footer className="mx-auto max-w-6xl px-4 pt-2 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dmg-ink pt-5 font-pixel-body text-sm text-dmg-ink-secondary">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-0.5 sm:gap-2.5">
            <a
              href={SOCIAL_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-link-inline inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 sm:px-2"
            >
              LinkedIn
            </a>
            <a
              href={SOCIAL_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-link-inline inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 sm:px-2"
            >
              GitHub
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="pixel-link-inline inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 sm:px-2"
            >
              Email
            </a>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('home');
              }}
              className="pixel-link-inline inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 sm:px-2"
            >
              Top ↑
            </a>
            <button
              type="button"
              onClick={openTerminal}
              aria-label="Open retro terminal"
              title="Open retro terminal (Ctrl+K or `)"
              className="footer-egg-btn"
            >
              &gt;_
            </button>
          </nav>
        </div>
      </footer>

      <AbbeyRoadCrossing />
      <SpinningVinyl />

      {modal.kind !== 'closed' && (
        <Suspense fallback={null}>
          <ProjectDemoModal modal={modal} onClose={handleCloseModal} />
        </Suspense>
      )}
      {terminalOpen && (
        <Suspense fallback={null}>
          <RetroTerminalModal
            open={terminalOpen}
            onClose={() => setTerminalOpen(false)}
            onTriggerCatMeme={() => {
              setTerminalOpen(false);
              setCatMemeOpen(true);
            }}
          />
        </Suspense>
      )}
      {catMemeOpen && (
        <Suspense fallback={null}>
          <SpinningCatModal
            open={catMemeOpen}
            onClose={() => setCatMemeOpen(false)}
            onBackToTerminal={() => {
              setCatMemeOpen(false);
              setTerminalOpen(true);
            }}
          />
        </Suspense>
      )}
      <SecretToast />
      <CrtOverlay />
      <PixelTouchPointer />
    </div>
  );
}

export function App() {
  return (
    <RetroProvider>
      <PortfolioShell />
    </RetroProvider>
  );
}

export default App;
