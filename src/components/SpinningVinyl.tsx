import { useEffect, useState } from 'react';
import { useRetro } from '../context/RetroContext';

/**
 * Retro 24x24 pixel-art spinning vinyl record anchored bottom-right.
 * Visible only while Littleroot Town BGM is enabled; clicking pauses playback.
 */
export function SpinningVinyl() {
  const { bgmEnabled, toggleBgm } = useRetro();
  const [paused, setPaused] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false,
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  if (!bgmEnabled) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={toggleBgm}
      aria-label="Pause Littleroot Town theme music"
      title="Now playing: Littleroot Town — click to pause"
      className="vinyl-widget"
      data-paused={paused ? 'true' : undefined}
    >
      <span className="vinyl-note" aria-hidden="true">
        ♪
      </span>
      <span className="vinyl-disc-wrap" aria-hidden="true">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 24 24"
          shapeRendering="crispEdges"
          aria-hidden="true"
          focusable="false"
          className="pixel-svg vinyl-disc-svg"
        >
          <path
            d="M8 1h8v1h-8Z M6 2h3v1h-3Z M15 2h3v1h-3Z M5 3h2v1h-2Z M17 3h2v1h-2Z M4 4h1v1h-1Z M19 4h1v1h-1Z M3 5h1v1h-1Z M20 5h1v1h-1Z M2 6h2v1h-2Z M20 6h2v1h-2Z M2 7h1v1h-1Z M21 7h1v1h-1Z M1 8h2v1h-2Z M21 8h2v1h-2Z M1 9h1v1h-1Z M22 9h1v1h-1Z M1 10h1v1h-1Z M22 10h1v1h-1Z M1 11h1v1h-1Z M22 11h1v1h-1Z M1 12h1v1h-1Z M22 12h1v1h-1Z M1 13h1v1h-1Z M22 13h1v1h-1Z M1 14h1v1h-1Z M22 14h1v1h-1Z M1 15h2v1h-2Z M21 15h2v1h-2Z M2 16h1v1h-1Z M21 16h1v1h-1Z M2 17h2v1h-2Z M20 17h2v1h-2Z M3 18h1v1h-1Z M20 18h1v1h-1Z M4 19h1v1h-1Z M19 19h1v1h-1Z M5 20h2v1h-2Z M17 20h2v1h-2Z M6 21h3v1h-3Z M15 21h3v1h-3Z M8 22h8v1h-8Z"
            fill="var(--ink-primary)"
          />
          <path
            d="M9 2h6v1h-6Z M7 3h1v1h-1Z M9 3h1v1h-1Z M14 3h3v1h-3Z M5 4h1v1h-1Z M10 4h4v1h-4Z M16 4h3v1h-3Z M4 5h1v1h-1Z M9 5h2v1h-2Z M13 5h3v1h-3Z M18 5h2v1h-2Z M10 6h4v1h-4Z M16 6h2v1h-2Z M19 6h1v1h-1Z M3 7h1v1h-1Z M9 7h7v1h-7Z M17 7h1v1h-1Z M19 7h2v1h-2Z M3 8h1v1h-1Z M8 8h1v1h-1Z M15 8h2v1h-2Z M18 8h1v1h-1Z M20 8h1v1h-1Z M2 9h2v1h-2Z M5 9h1v1h-1Z M7 9h1v1h-1Z M16 9h1v1h-1Z M18 9h1v1h-1Z M20 9h2v1h-2Z M2 10h1v1h-1Z M4 10h4v1h-4Z M16 10h4v1h-4Z M21 10h1v1h-1Z M2 11h1v1h-1Z M4 11h1v1h-1Z M6 11h2v1h-2Z M16 11h2v1h-2Z M19 11h1v1h-1Z M21 11h1v1h-1Z M2 12h1v1h-1Z M4 12h1v1h-1Z M6 12h2v1h-2Z M16 12h2v1h-2Z M19 12h1v1h-1Z M21 12h1v1h-1Z M2 13h1v1h-1Z M4 13h4v1h-4Z M16 13h4v1h-4Z M21 13h1v1h-1Z M2 14h2v1h-2Z M5 14h1v1h-1Z M7 14h1v1h-1Z M16 14h1v1h-1Z M18 14h1v1h-1Z M20 14h2v1h-2Z M3 15h1v1h-1Z M5 15h1v1h-1Z M7 15h2v1h-2Z M15 15h1v1h-1Z M20 15h1v1h-1Z M3 16h2v1h-2Z M6 16h1v1h-1Z M8 16h7v1h-7Z M20 16h1v1h-1Z M4 17h1v1h-1Z M6 17h2v1h-2Z M10 17h4v1h-4Z M4 18h2v1h-2Z M8 18h3v1h-3Z M13 18h2v1h-2Z M19 18h1v1h-1Z M5 19h3v1h-3Z M10 19h4v1h-4Z M18 19h1v1h-1Z M7 20h3v1h-3Z M14 20h1v1h-1Z M16 20h1v1h-1Z M9 21h6v1h-6Z"
            fill="#14171F"
          />
          <path
            d="M10 3h4v1h-4Z M9 4h1v1h-1Z M14 4h2v1h-2Z M11 5h2v1h-2Z M16 5h2v1h-2Z M14 6h2v1h-2Z M18 6h1v1h-1Z M16 7h1v1h-1Z M18 7h1v1h-1Z M17 8h1v1h-1Z M19 8h1v1h-1Z M4 9h1v1h-1Z M6 9h1v1h-1Z M17 9h1v1h-1Z M19 9h1v1h-1Z M3 10h1v1h-1Z M20 10h1v1h-1Z M3 11h1v1h-1Z M5 11h1v1h-1Z M18 11h1v1h-1Z M20 11h1v1h-1Z M3 12h1v1h-1Z M5 12h1v1h-1Z M18 12h1v1h-1Z M20 12h1v1h-1Z M3 13h1v1h-1Z M20 13h1v1h-1Z M4 14h1v1h-1Z M6 14h1v1h-1Z M17 14h1v1h-1Z M19 14h1v1h-1Z M4 15h1v1h-1Z M6 15h1v1h-1Z M5 16h1v1h-1Z M7 16h1v1h-1Z M5 17h1v1h-1Z M8 17h2v1h-2Z M6 18h2v1h-2Z M11 18h2v1h-2Z M8 19h2v1h-2Z M14 19h1v1h-1Z M10 20h4v1h-4Z"
            fill="#252A36"
          />
          <path
            d="M8 3h1v1h-1Z M6 4h3v1h-3Z M5 5h1v1h-1Z M7 5h2v1h-2Z M4 6h1v1h-1Z M8 6h2v1h-2Z M4 7h2v1h-2Z M8 7h1v1h-1Z M4 8h4v1h-4Z M16 15h4v1h-4Z M15 16h1v1h-1Z M18 16h2v1h-2Z M14 17h2v1h-2Z M19 17h1v1h-1Z M15 18h2v1h-2Z M18 18h1v1h-1Z M15 19h3v1h-3Z M15 20h1v1h-1Z"
            fill="#475266"
          />
          <path
            d="M6 5h1v1h-1Z M5 6h3v1h-3Z M6 7h2v1h-2Z M16 16h2v1h-2Z M16 17h3v1h-3Z M17 18h1v1h-1Z"
            fill="#8EA0BD"
          />
          <path
            d="M9 8h2v1h-2Z M13 8h2v1h-2Z M8 9h1v1h-1Z M15 9h1v1h-1Z M8 10h1v1h-1Z M15 10h1v1h-1Z M8 13h1v1h-1Z M15 13h1v1h-1Z M8 14h1v1h-1Z M15 14h1v1h-1Z M9 15h2v1h-2Z M13 15h2v1h-2Z"
            fill="#0B0E14"
          />
          <path
            d="M11 8h2v1h-2Z M9 9h1v1h-1Z M12 9h3v1h-3Z M9 10h6v1h-6Z M8 11h3v1h-3Z M13 11h3v1h-3Z M8 12h3v1h-3Z M13 12h3v1h-3Z M9 13h6v1h-6Z M9 14h6v1h-6Z M11 15h2v1h-2Z"
            fill="var(--accent-primary)"
          />
          <path d="M10 9h2v1h-2Z" fill="var(--bg-surface)" />
          <path d="M11 11h2v1h-2Z M11 12h2v1h-2Z" fill="var(--bg-canvas)" />
        </svg>
      </span>
    </button>
  );
}
