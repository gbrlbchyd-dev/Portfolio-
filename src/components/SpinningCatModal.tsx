import { useEffect, useRef, useState } from 'react';
import { ASCII_CAT_FRAMES } from '../data/catAsciiFrames';
import { CAT_MEME_SRC, SECRET_NOTE } from '../data/projects';
import { useRetro } from '../context/RetroContext';

interface SpinningCatModalProps {
  open: boolean;
  onClose: () => void;
  onBackToTerminal: () => void;
}

const OIIA_NOTES = [523.25, 659.25, 587.33, 783.99] as const;
const OIIA_SYLLABLES = ['O', 'I', 'I', 'A'] as const;

function supportsTopLayerExit(): boolean {
  if (typeof window === 'undefined' || !window.CSS?.supports) return false;
  return (
    window.CSS.supports('overlay', 'auto') &&
    window.CSS.supports('transition-behavior', 'allow-discrete')
  );
}

export function SpinningCatModal({
  open,
  onClose,
  onBackToTerminal,
}: SpinningCatModalProps) {
  const { prefersReducedMotion, playBlip } = useRetro();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closingRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stepRef = useRef(0);

  const [spinning, setSpinning] = useState(true);
  const [turbo, setTurbo] = useState(false);
  const [meowLoop, setMeowLoop] = useState(false);
  const [frameIdx, setFrameIdx] = useState(0);

  const isAnimating = open && spinning && !prefersReducedMotion;
  const syllableIdx = frameIdx % OIIA_SYLLABLES.length;

  useEffect(() => {
    closingRef.current = false;
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!open) {
      setMeowLoop(false);
      if (dialog.open) dialog.close();
      return;
    }

    setSpinning(true);
    setFrameIdx(0);
    dialog.removeAttribute('data-closing');
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [open]);

  // Cycle 8 fixed-width 360° ASCII spinning cat frames (zero layout shift)
  useEffect(() => {
    if (!isAnimating) return;
    const intervalMs = turbo ? 55 : 150;
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % ASCII_CAT_FRAMES.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isAnimating, turbo]);

  // Optional user-toggled 8-bit chiptune loop (always OFF by default)
  useEffect(() => {
    if (!open || !meowLoop || prefersReducedMotion) {
      return;
    }

    const AudioCtx =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const intervalMs = turbo ? 145 : 320;
    const id = window.setInterval(() => {
      try {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const freq = OIIA_NOTES[stepRef.current % OIIA_NOTES.length];
        stepRef.current += 1;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      } catch {
        // Ignore Web Audio hardware/autoplay errors cleanly
      }
    }, intervalMs);

    return () => {
      window.clearInterval(id);
    };
  }, [open, meowLoop, turbo, prefersReducedMotion]);

  // Ensure AudioContext closes cleanly on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const requestClose = () => {
    setMeowLoop(false);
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
      if (dialog.open) dialog.close();
    });
  };

  const handleNativeCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      requestClose();
    }
  };

  const handleNativeClose = () => {
    setMeowLoop(false);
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

  if (!open) {
    return null;
  }

  const hasCustomGif = CAT_MEME_SRC.trim().length > 0;
  const activeFrame = prefersReducedMotion
    ? ASCII_CAT_FRAMES[0]
    : ASCII_CAT_FRAMES[frameIdx];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cat-meme-title"
      onCancel={handleNativeCancel}
      onClose={handleNativeClose}
      onClick={handleDialogClick}
      className="pixel-dialog cat-meme-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="pixel-box w-full p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-dmg-ink pb-3">
          <div>
            <p className="font-pixel-body text-xs font-bold uppercase text-dmg-ink-secondary">
              Final Stage · Secret 3/3
            </p>
            <h2
              id="cat-meme-title"
              className="mt-1 font-pixel text-pixel-sm sm:text-pixel-base text-dmg-ink heading-balance"
            >
              OIIA // ASCII CAT
            </h2>
          </div>

          <button
            type="button"
            autoFocus
            onClick={requestClose}
            aria-label="Close spinning cat finale"
            className="pixel-btn shrink-0 px-3"
          >
            X
          </button>
        </div>

        {/* ASCII Phosphor Stage */}
        <div className="mt-4 border-2 border-dmg-ink bg-dmg-input p-4 sm:p-5 text-center">
          {hasCustomGif ? (
            <img
              src={CAT_MEME_SRC}
              alt="Spinning cat meme finale"
              className="pixel-photo mx-auto block max-h-[48dvh] w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center">
              <pre
                role="img"
                aria-label="Animated ASCII spinning cat meme"
                className="cat-ascii-stage"
              >
                {activeFrame}
              </pre>
              <p className="mt-3 font-pixel text-pixel-sm text-dmg-accent tracking-[0.22em]">
                {prefersReducedMotion
                  ? 'MOTION PAUSED'
                  : isAnimating
                    ? OIIA_SYLLABLES.map((char, idx) =>
                        idx === syllableIdx ? `[${char}]` : char,
                      ).join(' ')
                    : 'PAUSED'}
              </p>
            </div>
          )}

          <p className="mt-2 font-pixel-body text-sm text-dmg-ink-secondary">
            {SECRET_NOTE}
          </p>
        </div>

        {/* Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {!hasCustomGif && (
              <>
                <button
                  type="button"
                  aria-pressed={spinning && !prefersReducedMotion}
                  disabled={prefersReducedMotion}
                  onClick={() => {
                    playBlip('click');
                    setSpinning((prev) => !prev);
                  }}
                  className="pixel-toggle"
                >
                  {spinning && !prefersReducedMotion ? 'PAUSE' : 'SPIN'}
                </button>
                <button
                  type="button"
                  aria-pressed={turbo}
                  disabled={prefersReducedMotion || !spinning}
                  onClick={() => {
                    playBlip('click');
                    setTurbo((prev) => !prev);
                  }}
                  className="pixel-toggle"
                >
                  TURBO: {turbo ? 'ON' : 'OFF'}
                </button>
              </>
            )}

            <button
              type="button"
              aria-pressed={meowLoop}
              disabled={prefersReducedMotion}
              onClick={() => {
                setMeowLoop((prev) => !prev);
              }}
              className="pixel-toggle"
            >
              SOUND: {meowLoop ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMeowLoop(false);
                playBlip('click');
                onBackToTerminal();
              }}
              className="pixel-btn text-xs"
            >
              &gt;_ Terminal
            </button>
            <button
              type="button"
              onClick={requestClose}
              className="pixel-btn pixel-btn--primary text-xs"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default SpinningCatModal;
