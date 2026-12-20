import { useEffect, useState } from 'react';

type BeatleMember = 'george' | 'paul' | 'ringo' | 'john';

interface BeatlePalette {
  suit: string;
  suitEdge: string;
  hair: string;
  skin: string;
  shirt: string;
  shoe: string;
  accent?: string;
}

const MEMBER_PALETTES: Record<BeatleMember, BeatlePalette> = {
  // Trailing left: George Harrison (denim jacket & trousers)
  george: {
    suit: 'var(--accent-primary)',
    suitEdge: 'var(--ink-primary)',
    hair: 'var(--ink-primary)',
    skin: 'var(--bg-surface)',
    shirt: 'var(--bg-muted)',
    shoe: 'var(--ink-primary)',
    accent: 'var(--ink-primary)',
  },
  // 3rd: Paul McCartney (dark grey suit, barefoot & out-of-step!)
  paul: {
    suit: 'var(--ink-secondary)',
    suitEdge: 'var(--ink-primary)',
    hair: 'var(--ink-primary)',
    skin: 'var(--bg-surface)',
    shirt: 'var(--bg-surface)',
    shoe: 'var(--bg-surface)',
  },
  // 2nd: Ringo Starr (classic black suit)
  ringo: {
    suit: 'var(--ink-primary)',
    suitEdge: 'var(--bg-surface)',
    hair: 'var(--ink-primary)',
    skin: 'var(--bg-surface)',
    shirt: 'var(--bg-surface)',
    shoe: 'var(--ink-primary)',
  },
  // Leading right: John Lennon (iconic white suit, round glasses, long hair & beard)
  john: {
    suit: 'var(--bg-surface)',
    suitEdge: 'var(--ink-primary)',
    hair: 'var(--ink-primary)',
    skin: 'var(--bg-canvas)',
    shirt: 'var(--bg-surface)',
    shoe: 'var(--bg-surface)',
  },
};

function BeatleSprite({
  member,
  outOfStep = false,
}: {
  member: BeatleMember;
  outOfStep?: boolean;
}) {
  const c = MEMBER_PALETTES[member];
  const isBarefoot = member === 'paul';
  const isJohn = member === 'john';
  const isRingo = member === 'ringo';
  const isGeorge = member === 'george';

  // Iconic subtle height offsets (Ringo slightly shorter, John slightly taller)
  const spriteHeight = isRingo ? 29 : isJohn ? 31 : 30;
  const spriteWidth = Math.round((spriteHeight * 20) / 24);

  return (
    <svg
      width={spriteWidth}
      height={spriteHeight}
      viewBox="0 0 20 24"
      aria-hidden="true"
      focusable="false"
      className={`pixel-svg beatle-sprite ${outOfStep ? 'beatle-out-of-step' : ''}`}
    >
      {/* Head & Hair (side profile facing right) */}
      <rect x="7" y="1" width="6" height="2" fill={c.hair} />
      <rect x="6" y="2" width="8" height="2" fill={c.hair} />
      <rect x="5" y="3" width="4" height="4" fill={c.hair} />
      {isJohn && <rect x="4" y="4" width="2" height="4" fill={c.hair} />}
      {isGeorge && <rect x="5" y="6" width="3" height="2" fill={c.hair} />}

      {/* Face */}
      <rect x="9" y="3" width="5" height="4" fill={c.skin} />
      <rect x="14" y="4" width="1" height="2" fill={c.skin} />
      {/* Eye or John's round glasses */}
      {isJohn ? (
        <>
          <rect x="12" y="4" width="2" height="2" fill={c.hair} />
          <rect x="13" y="4" width="1" height="1" fill={c.suit} />
          {/* Beard / chin silhouette */}
          <rect x="9" y="6" width="5" height="1" fill={c.hair} />
        </>
      ) : (
        <rect x="12" y="4" width="1" height="1" fill={c.hair} />
      )}
      {isRingo && <rect x="12" y="5" width="2" height="1" fill={c.hair} />}

      {/* Collar & Jacket Outline */}
      <rect x="7" y="7" width="5" height="1" fill={c.shirt} />
      <rect x="6" y="8" width="7" height="8" fill={c.suitEdge} />
      <rect x="7" y="8" width="5" height="7" fill={c.suit} />
      {/* Crisp shirt/tie front strip */}
      <rect x="11" y="8" width="1" height="4" fill={c.shirt} />
      {isGeorge && (
        <rect x="7" y="14" width="5" height="1" fill={c.accent} />
      )}

      {/* Frame A: Wide iconic Abbey Road V-stride */}
      <g className="beatle-frame-a">
        {/* Swinging arms */}
        <rect x="4" y="10" width="2" height="4" fill={c.suit} />
        <rect x="4" y="14" width="2" height="1" fill={c.skin} />
        <rect x="13" y="9" width="2" height="4" fill={c.suit} />
        <rect x="14" y="13" width="2" height="1" fill={c.skin} />

        {/* Back leg angling left */}
        <rect x="6" y="15" width="3" height="3" fill={c.suitEdge} />
        <rect x="7" y="15" width="1" height="3" fill={c.suit} />
        <rect x="4" y="18" width="3" height="4" fill={c.suitEdge} />
        <rect x="5" y="18" width="1" height="4" fill={c.suit} />
        {isBarefoot ? (
          <>
            <rect x="3" y="22" width="3" height="1" fill={c.skin} />
            <rect x="3" y="23" width="3" height="1" fill={c.suitEdge} />
          </>
        ) : (
          <rect x="3" y="22" width="4" height="2" fill={c.shoe} />
        )}
        {!isBarefoot && (
          <rect x="3" y="23" width="4" height="1" fill={c.suitEdge} />
        )}

        {/* Front leg angling right */}
        <rect x="10" y="15" width="3" height="3" fill={c.suitEdge} />
        <rect x="11" y="15" width="1" height="3" fill={c.suit} />
        <rect x="12" y="18" width="3" height="4" fill={c.suitEdge} />
        <rect x="13" y="18" width="1" height="4" fill={c.suit} />
        {isBarefoot ? (
          <>
            <rect x="13" y="22" width="3" height="1" fill={c.skin} />
            <rect x="13" y="23" width="3" height="1" fill={c.suitEdge} />
          </>
        ) : (
          <>
            <rect x="13" y="22" width="4" height="2" fill={c.shoe} />
            <rect x="13" y="23" width="4" height="1" fill={c.suitEdge} />
          </>
        )}
      </g>

      {/* Frame B: Mid-pass stride */}
      <g className="beatle-frame-b">
        {/* Arms near torso */}
        <rect x="6" y="10" width="2" height="4" fill={c.suit} />
        <rect x="11" y="10" width="2" height="4" fill={c.suit} />
        <rect x="11" y="14" width="2" height="1" fill={c.skin} />

        {/* Back leg centered */}
        <rect x="7" y="15" width="3" height="7" fill={c.suitEdge} />
        <rect x="8" y="15" width="1" height="7" fill={c.suit} />
        {isBarefoot ? (
          <>
            <rect x="7" y="22" width="3" height="1" fill={c.skin} />
            <rect x="7" y="23" width="3" height="1" fill={c.suitEdge} />
          </>
        ) : (
          <>
            <rect x="7" y="22" width="4" height="2" fill={c.shoe} />
            <rect x="7" y="23" width="4" height="1" fill={c.suitEdge} />
          </>
        )}

        {/* Front leg stepped slightly forward */}
        <rect x="10" y="15" width="3" height="7" fill={c.suitEdge} />
        <rect x="11" y="15" width="1" height="7" fill={c.suit} />
        {isBarefoot ? (
          <>
            <rect x="11" y="22" width="3" height="1" fill={c.skin} />
            <rect x="11" y="23" width="3" height="1" fill={c.suitEdge} />
          </>
        ) : (
          <>
            <rect x="11" y="22" width="4" height="2" fill={c.shoe} />
            <rect x="11" y="23" width="4" height="1" fill={c.suitEdge} />
          </>
        )}
      </g>
    </svg>
  );
}

/**
 * Purely decorative, GPU-composited Abbey Road pedestrian crossing pinned to
 * the bottom edge of the viewport. Theme-adaptive, pointer-events: none,
 * auto-pauses when tab is hidden, and renders a calm static pose under
 * prefers-reduced-motion: reduce.
 */
export function AbbeyRoadCrossing() {
  const [paused, setPaused] = useState<boolean>(
    () => typeof document !== 'undefined' && document.hidden,
  );

  useEffect(() => {
    const onVisibilityChange = () => {
      setPaused(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  return (
    <div
      className="abbey-road-lane"
      aria-hidden="true"
      data-paused={paused ? 'true' : undefined}
    >
      <div className="abbey-road-surface" />
      <div className="abbey-road-track">
        <div className="abbey-road-walkers">
          <BeatleSprite member="george" />
          <BeatleSprite member="paul" outOfStep />
          <BeatleSprite member="ringo" />
          <BeatleSprite member="john" />
        </div>
      </div>
    </div>
  );
}
