import { useEffect, useRef, useState } from 'react';
import {
  BADGES,
  CERTIFICATIONS,
  EDUCATION,
  formatResumeText,
  getResumeFilename,
  LINKEDIN_PROFILE,
  PROFILE,
  PROJECTS,
  QUEST_LOG,
} from '../data/projects';
import { useRetro } from '../context/RetroContext';
import { usePixelDialog } from '../hooks/usePixelDialog';
import type { Project } from '../types/portfolio';
import { copyTextToClipboard } from '../utils/clipboard';
import { PixelExternalIcon } from './PixelArtwork';

export type ModalState =
  | { kind: 'closed' }
  | { kind: 'project'; project: Project }
  | { kind: 'resume' };

interface ProjectDemoModalProps {
  modal: ModalState;
  onClose: () => void;
}

function isHttpUrl(url?: string): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

export function ProjectDemoModal({ modal, onClose }: ProjectDemoModalProps) {
  const { playBlip } = useRetro();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );
  const copyTimerRef = useRef<number | null>(null);

  const isOpen = modal.kind !== 'closed';
  const {
    dialogRef,
    requestClose,
    handleNativeCancel,
    handleNativeClose,
    handleDialogClick,
  } = usePixelDialog({
    open: isOpen,
    onClose,
    playBlip,
  });

  useEffect(() => {
    setCopyState('idle');
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [modal.kind]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, []);

  if (modal.kind === 'closed') {
    return null;
  }

  const handleCopyLink = async (project: Project) => {
    const targetUrl = isHttpUrl(project.liveUrl)
      ? project.liveUrl
      : project.codeUrl;
    const ok = await copyTextToClipboard(targetUrl);
    playBlip(ok ? 'success' : 'click');
    setCopyState(ok ? 'copied' : 'failed');
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      copyTimerRef.current = null;
    }, 2200);
  };

  const handleDownloadResume = () => {
    playBlip('success');
    const blob = new Blob([formatResumeText()], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = getResumeFilename();
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const hasLiveUrl =
    modal.kind === 'project' && isHttpUrl(modal.project.liveUrl);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onCancel={handleNativeCancel}
      onClose={handleNativeClose}
      onClick={handleDialogClick}
      className="pixel-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="pixel-box w-full p-5">
        <div className="flex items-start justify-between gap-4 border-b-2 border-dmg-ink pb-3">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 font-pixel-body text-xs font-bold uppercase text-dmg-ink-secondary">
                <li>
                  <button
                    type="button"
                    onClick={requestClose}
                    className="underline decoration-1 underline-offset-2 hover:text-dmg-ink"
                  >
                    Portfolio
                  </button>
                </li>
                <li aria-hidden="true">/</li>
                {modal.kind === 'resume' ? (
                  <li aria-current="page" className="text-dmg-ink">
                    Resume
                  </li>
                ) : (
                  <>
                    <li>
                      <button
                        type="button"
                        onClick={requestClose}
                        className="underline decoration-1 underline-offset-2 hover:text-dmg-ink"
                      >
                        Projects
                      </button>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page" className="text-dmg-ink">
                      {modal.project.number} · {modal.project.year}
                    </li>
                  </>
                )}
              </ol>
            </nav>
            <h2
              id="modal-title"
              className="mt-1 font-pixel text-pixel-base sm:text-pixel-lg text-dmg-ink heading-balance"
            >
              {modal.kind === 'resume' ? PROFILE.name : modal.project.title}
            </h2>
          </div>

          <button
            type="button"
            autoFocus
            onClick={requestClose}
            className="pixel-btn shrink-0 px-3"
            aria-label="Close modal"
          >
            X
          </button>
        </div>

        {modal.kind === 'resume' ? (
          <div className="mt-4 space-y-4 font-pixel-body text-body-sm text-dmg-ink-secondary">
            <p className="font-bold text-dmg-ink">{PROFILE.title}</p>
            <p>{PROFILE.bio}</p>

            <div className="border-2 border-dmg-ink bg-dmg-input p-3 text-sm text-dmg-ink space-y-2">
              {PROJECTS.length > 0 && (
                <>
                  <p className="font-pixel text-xs uppercase">
                    Selected Projects
                  </p>
                  <ul className="space-y-1.5">
                    {PROJECTS.map((project) => (
                      <li key={project.id}>
                        • {project.title} ({project.year})
                        {isHttpUrl(project.liveUrl) ? (
                          <>
                            {' — '}
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pixel-link-inline"
                            >
                              Live App
                            </a>
                          </>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className={`${PROJECTS.length > 0 ? 'pt-2 ' : ''}font-pixel text-xs uppercase`}>
                Experience
              </p>
              <ul className="space-y-1.5">
                {QUEST_LOG.map((entry) => (
                  <li key={entry.id}>
                    • {entry.role} @ {entry.organization} ({entry.period})
                  </li>
                ))}
              </ul>
              <p className="pt-2 font-pixel text-xs uppercase">Education</p>
              <ul className="space-y-1.5">
                {EDUCATION.map((edu) => (
                  <li key={edu.id}>
                    • {edu.school} — {edu.degree} ({edu.period})
                  </li>
                ))}
              </ul>
              <p className="pt-2 font-pixel text-xs uppercase">
                Credentials ({CERTIFICATIONS.length} Certs · {BADGES.length}{' '}
                {BADGES.length === 1 ? 'Badge' : 'Badges'})
              </p>
              <p className="text-xs text-dmg-ink-secondary break-all">
                {LINKEDIN_PROFILE.url}
              </p>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadResume}
                className="pixel-btn"
              >
                Download .txt
              </button>
              <button
                type="button"
                onClick={() => {
                  playBlip('success');
                  window.print();
                }}
                className="pixel-btn pixel-btn--primary"
              >
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={requestClose}
                className="pixel-btn"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <p className="font-pixel-body text-body-sm text-dmg-ink-secondary">
              {modal.project.demoSummary}
            </p>

            <div className="grid grid-cols-3 gap-2">
              {modal.project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="border-2 border-dmg-ink bg-dmg-input p-2 text-center"
                >
                  <p className="font-pixel-body text-xs font-bold uppercase text-dmg-ink-secondary">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 font-pixel text-sm text-dmg-ink">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-2 border-dmg-ink bg-dmg-input p-3">
              <p className="font-pixel text-xs text-dmg-ink uppercase">
                Architecture Notes
              </p>
              <ul className="mt-2 space-y-1 font-pixel-body text-sm text-dmg-ink">
                {modal.project.architectureHighlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => void handleCopyLink(modal.project)}
                className="pixel-btn"
              >
                {copyState === 'copied'
                  ? 'Copied!'
                  : copyState === 'failed'
                    ? 'Copy Failed'
                    : hasLiveUrl
                      ? 'Copy Live Link'
                      : 'Copy Repo Link'}
              </button>
              <a
                href={modal.project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip('click')}
                className="pixel-btn"
              >
                Open Repo
              </a>
              {hasLiveUrl && (
                <a
                  href={modal.project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playBlip('click')}
                  className="pixel-btn pixel-btn--primary"
                >
                  <span>Live App</span>
                  <PixelExternalIcon />
                </a>
              )}
              <button
                type="button"
                onClick={requestClose}
                className={`pixel-btn ${hasLiveUrl ? '' : 'pixel-btn--primary'}`}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default ProjectDemoModal;
