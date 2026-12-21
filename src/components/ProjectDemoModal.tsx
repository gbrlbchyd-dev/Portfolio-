import { useEffect, useRef, useState } from 'react';
import {
  BADGES,
  CERTIFICATIONS,
  EDUCATION,
  formatResumeText,
  getResumeFilename,
  LINKEDIN_PROFILE,
  PROFILE,
  QUEST_LOG,
} from '../data/projects';
import { useRetro } from '../context/RetroContext';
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

const SYNTH_NOTES = [
  { label: 'C4', freq: 261.63 },
  { label: 'D4', freq: 293.66 },
  { label: 'E4', freq: 329.63 },
  { label: 'G4', freq: 392.0 },
  { label: 'A4', freq: 440.0 },
  { label: 'C5', freq: 523.25 },
  { label: 'D5', freq: 587.33 },
  { label: 'E5', freq: 659.25 },
] as const;

function supportsTopLayerExit(): boolean {
  if (typeof window === 'undefined' || !window.CSS?.supports) return false;
  return (
    window.CSS.supports('overlay', 'auto') &&
    window.CSS.supports('transition-behavior', 'allow-discrete')
  );
}

export function ProjectDemoModal({ modal, onClose }: ProjectDemoModalProps) {
  const { playBlip } = useRetro();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closingRef = useRef(false);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [cartQty, setCartQty] = useState<number>(1);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );
  const [gridCells, setGridCells] = useState<boolean[]>(() => [
    false, false, true, false,
    false, true, true, false,
    true, false, false, false,
    false, false, false, true,
  ]);

  useEffect(() => {
    setCopyState('idle');
    closingRef.current = false;
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modal.kind === 'closed') {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    dialog.removeAttribute('data-closing');
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [modal.kind]);

  const requestClose = () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }
    if (closingRef.current) return;
    playBlip('click');

    if (supportsTopLayerExit()) {
      dialog.close();
      return;
    }

    closingRef.current = true;
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length === 0) {
      dialog.removeAttribute('data-closing');
      closingRef.current = false;
      dialog.close();
      return;
    }
    void Promise.race([
      Promise.allSettled(animations.map((a) => a.finished)),
      new Promise((resolve) => window.setTimeout(resolve, 400)),
    ]).then(() => {
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
      closingRef.current = false;
      if (dialog.open) {
        dialog.close();
      }
    });
  };

  const handleNativeCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      requestClose();
    }
  };

  const handleNativeClose = () => {
    closingRef.current = false;
    if (dialogRef.current) {
      dialogRef.current.removeAttribute('data-closing');
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      requestClose();
    }
  };

  if (modal.kind === 'closed') {
    return null;
  }

  const playNotePad = (index: number, freq: number) => {
    setActivePad(index);
    const AudioCtx =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx) {
      try {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.19);
        window.setTimeout(() => void ctx.close(), 250);
      } catch {
        // Ignore audio errors cleanly
      }
    }
    window.setTimeout(() => setActivePad(null), 180);
  };

  const handleCopyLink = async (project: Project) => {
    const ok = await copyTextToClipboard(project.codeUrl);
    playBlip(ok ? 'success' : 'click');
    setCopyState(ok ? 'copied' : 'failed');
    window.setTimeout(() => setCopyState('idle'), 2200);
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
          <div>
            <p className="font-pixel-body text-xs font-bold uppercase text-dmg-ink-secondary">
              {modal.kind === 'resume'
                ? 'Resume Summary & Export'
                : `Case Study ${modal.project.number} · ${modal.project.year}`}
            </p>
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
            className="pixel-btn px-3"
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
              <p className="font-pixel text-xs uppercase">Experience</p>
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
                {BADGES.length === 1 ? 'Badge' : 'Badges'}) &amp; LinkedIn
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

            {modal.project.id === 'bitquest-synth' && (
              <div className="border-2 border-dmg-ink bg-dmg-input p-3">
                <p className="mb-2 font-pixel text-xs text-dmg-ink">
                  Interactive Synth Pads
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {SYNTH_NOTES.map((note, idx) => (
                    <button
                      key={note.label}
                      type="button"
                      onClick={() => playNotePad(idx, note.freq)}
                      className={`pixel-btn text-xs ${
                        activePad === idx ? 'pixel-btn--primary' : ''
                      }`}
                    >
                      {note.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {modal.project.id === 'chipshop-cart' && (
              <div className="border-2 border-dmg-ink bg-dmg-input p-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-pixel text-xs text-dmg-ink">
                      Sample Cart State
                    </p>
                    <p className="font-pixel-body text-sm text-dmg-ink-secondary">
                      Total: ${cartQty * 24}.00 ({cartQty} item
                      {cartQty > 1 ? 's' : ''})
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playBlip('click');
                        setCartQty((q) => Math.max(1, q - 1));
                      }}
                      className="pixel-btn px-3"
                      aria-label="Decrease cart quantity"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playBlip('success');
                        setCartQty((q) => Math.min(9, q + 1));
                      }}
                      className="pixel-btn pixel-btn--primary px-3"
                      aria-label="Increase cart quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}

            {modal.project.id === 'pixelgrid-engine' && (
              <div className="border-2 border-dmg-ink bg-dmg-input p-3">
                <p className="mb-2 font-pixel text-xs text-dmg-ink">
                  Tile Elevation Preview
                </p>
                <div className="mx-auto grid w-44 grid-cols-4 gap-1">
                  {gridCells.map((raised, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-pressed={raised}
                      aria-label={`Tile ${idx + 1}`}
                      onClick={() => {
                        playBlip('click');
                        setGridCells((prev) =>
                          prev.map((val, i) => (i === idx ? !val : val)),
                        );
                      }}
                      className={`h-9 border-2 border-dmg-ink font-pixel-body text-sm font-bold ${
                        raised
                          ? 'bg-dmg-accent text-dmg-btn-primary-ink'
                          : 'bg-dmg-surface text-dmg-ink'
                      }`}
                    >
                      {raised ? '■' : '·'}
                    </button>
                  ))}
                </div>
              </div>
            )}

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
                    : 'Copy Link'}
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
              {modal.project.liveUrl &&
                /^https?:\/\//i.test(modal.project.liveUrl) && (
                  <a
                    href={modal.project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playBlip('click')}
                    className="pixel-btn pixel-btn--primary"
                  >
                    <span>Live Site</span>
                    <PixelExternalIcon />
                  </a>
                )}
              <button
                type="button"
                onClick={requestClose}
                className={`pixel-btn ${
                  modal.project.liveUrl &&
                  /^https?:\/\//i.test(modal.project.liveUrl)
                    ? ''
                    : 'pixel-btn--primary'
                }`}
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
