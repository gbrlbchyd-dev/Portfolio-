import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { RetroProvider } from './context/RetroContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { QuestLogSection } from './components/QuestLogSection';
import { EducationSection } from './components/EducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { UtilityDock } from './components/UtilityDock';
import { CrtOverlay } from './components/CrtOverlay';
import { PixelTouchPointer } from './components/PixelTouchPointer';
import { useScrollReveal } from './hooks/useScrollReveal';
import type { ModalState } from './components/ProjectDemoModal';
import { PROFILE, SOCIAL_LINKS } from './data/projects';
import type { NavSectionId, Project } from './types/portfolio';

const ProjectDemoModal = lazy(() => import('./components/ProjectDemoModal'));

function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [modal, setModal] = useState<ModalState>({ kind: 'closed' });

  useScrollReveal();

  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'home',
      'projects',
      'experience',
      'education',
      'certifications',
      'about',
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
    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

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

      <footer className="mx-auto max-w-6xl px-4 pt-2 pb-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dmg-ink pt-5 font-pixel-body text-sm text-dmg-ink-secondary">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-4">
            <a
              href={SOCIAL_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-link-inline"
            >
              LinkedIn
            </a>
            <a
              href={SOCIAL_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-link-inline"
            >
              GitHub
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="pixel-link-inline"
            >
              Email
            </a>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('home');
              }}
              className="pixel-link-inline"
            >
              Top ↑
            </a>
          </nav>
        </div>
      </footer>

      {modal.kind !== 'closed' && (
        <Suspense fallback={null}>
          <ProjectDemoModal modal={modal} onClose={handleCloseModal} />
        </Suspense>
      )}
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
