import { useState } from 'react';
import type {
  AiToolIconId,
  IdeIconId,
  TechIconId,
} from '../types/portfolio';

interface IconProps {
  className?: string;
}

interface TechLogoProps extends IconProps {
  icon: TechIconId;
}

interface IdeLogoProps extends IconProps {
  icon: IdeIconId;
}

interface AiToolLogoProps extends IconProps {
  icon: AiToolIconId;
}

interface BrandIconSpec {
  src: string;
  fallback?: string;
  themeClass?: string;
}

const DEVICON_BASE =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const SIMPLEICONS_BASE = 'https://cdn.simpleicons.org';
const LOBEHUB_BASE =
  'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons';
const DASHBOARD_BASE =
  'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg';

const TECH_ICON_SPECS: Record<Exclude<TechIconId, 'restapi'>, BrandIconSpec> = {
  typescript: {
    src: `${DEVICON_BASE}/typescript/typescript-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/typescript`,
  },
  javascript: {
    src: `${DEVICON_BASE}/javascript/javascript-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/javascript`,
  },
  react: {
    src: `${DEVICON_BASE}/react/react-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/react`,
    themeClass: 'icon-react-img',
  },
  html: {
    src: `${DEVICON_BASE}/html5/html5-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/html5`,
  },
  css: {
    src: `${DEVICON_BASE}/css3/css3-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/css`,
  },
  nodejs: {
    src: `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/nodedotjs`,
  },
  postgresql: {
    src: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/postgresql`,
    themeClass: 'icon-pg-img',
  },
  supabase: {
    src: `${DEVICON_BASE}/supabase/supabase-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/supabase`,
  },
  vercel: {
    src: `${DEVICON_BASE}/vercel/vercel-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/vercel`,
    themeClass: 'icon-invert-dark',
  },
  cloudflare: {
    src: `${DEVICON_BASE}/cloudflare/cloudflare-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/cloudflare`,
  },
  git: {
    src: `${DEVICON_BASE}/git/git-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/git`,
  },
  electron: {
    src: `${DEVICON_BASE}/electron/electron-original.svg`,
    fallback: `${SIMPLEICONS_BASE}/electron`,
    themeClass: 'icon-boost-dark',
  },
};

const IDE_ICON_SPECS: Record<IdeIconId, BrandIconSpec> = {
  antigravity: {
    src: `${DEVICON_BASE}/antigravity/antigravity-original.svg`,
    fallback: `${DASHBOARD_BASE}/google-antigravity.svg`,
  },
  vscode: {
    src: `${DEVICON_BASE}/vscode/vscode-original.svg`,
    fallback: `${DASHBOARD_BASE}/vscode.svg`,
  },
};

const AI_ICON_SPECS: Record<AiToolIconId, BrandIconSpec> = {
  chatgpt: {
    src: `${LOBEHUB_BASE}/openai.svg`,
    fallback: `${DASHBOARD_BASE}/openai.svg`,
    themeClass: 'icon-invert-dark',
  },
  claude: {
    src: `${DEVICON_BASE}/claude/claude-original.svg`,
    fallback: `${LOBEHUB_BASE}/claude-color.svg`,
  },
  gemini: {
    src: `${LOBEHUB_BASE}/gemini-color.svg`,
    fallback: `${DEVICON_BASE}/gemini/gemini-original.svg`,
  },
};

function OfficialBrandIcon({
  spec,
  className = 'h-[18px] w-[18px]',
}: {
  spec: BrandIconSpec;
  className?: string;
}) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'failed'>(
    'primary',
  );

  if (stage === 'failed') {
    return (
      <span
        aria-hidden="true"
        className={`inline-block shrink-0 rounded-[2px] border border-dmg-ink/40 bg-dmg-accent/20 ${className}`}
      />
    );
  }

  const src = stage === 'primary' ? spec.src : spec.fallback!;

  return (
    <img
      src={src}
      alt=""
      width={18}
      height={18}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'primary' && spec.fallback) {
          setStage('fallback');
        } else {
          setStage('failed');
        }
      }}
      className={`shrink-0 pointer-events-none object-contain ${spec.themeClass ?? ''} ${className}`}
    />
  );
}

/**
 * Renders unmodified official brand SVG marks from Devicon / LobeHub (with
 * automatic secondary CDN fallbacks and dark-theme contrast filters).
 * REST API uses a crisp semantic inline glyph because no brand logo exists.
 * Always decorative alongside visible text labels (`aria-hidden="true"` / `alt=""`).
 */
export function TechLogo({
  icon,
  className = 'h-[18px] w-[18px]',
}: TechLogoProps) {
  if (icon === 'restapi') {
    return (
      <svg
        viewBox="0 0 24 24"
        width={18}
        height={18}
        aria-hidden="true"
        focusable="false"
        fill="none"
        className={`shrink-0 pointer-events-none icon-ink ${className}`}
      >
        <path
          d="M8.5 5C6.8 5 6 5.9 6 7.5v2.3C6 11 5.3 11.7 4 12c1.3.3 2 1 2 2.2v2.3C6 18.1 6.8 19 8.5 19"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 5c1.7 0 2.5.9 2.5 2.5v2.3c0 1.2.7 1.9 2 2.2-1.3.3-2 1-2 2.2v2.3c0 1.6-.8 2.5-2.5 2.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.4 8.5 10.6 15.5"
          stroke="var(--accent-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return <OfficialBrandIcon spec={TECH_ICON_SPECS[icon]} className={className} />;
}

export function IdeLogo({
  icon,
  className = 'h-[18px] w-[18px]',
}: IdeLogoProps) {
  return <OfficialBrandIcon spec={IDE_ICON_SPECS[icon]} className={className} />;
}

export function AiToolLogo({
  icon,
  className = 'h-[18px] w-[18px]',
}: AiToolLogoProps) {
  return <OfficialBrandIcon spec={AI_ICON_SPECS[icon]} className={className} />;
}
