import { useId } from 'react';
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

/**
 * Authentic, zero-CDN inline brand SVG marks for all Tech Stack, IDE, and AI
 * entries. Uses official brand colors with theme-aware contrast overrides on
 * dark palettes (`CYANO`, `NAVY`, `AMBER`) via CSS classes (`icon-ink`,
 * `icon-react`, `icon-pg`, `icon-electron`). Always decorative next to visible
 * text labels (`aria-hidden="true"`).
 */
export function TechLogo({ icon, className = 'h-[18px] w-[18px]' }: TechLogoProps) {
  const sharedProps = {
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    'aria-hidden': true as const,
    focusable: false as const,
    className: `shrink-0 pointer-events-none ${className}`,
    fill: 'none',
  };

  switch (icon) {
    case 'typescript':
      return (
        <svg {...sharedProps}>
          <rect x="1.5" y="1.5" width="21" height="21" rx="2.5" fill="#3178C6" />
          <path
            d="M11.6 12.6H9.2v6.6H7.4v-6.6H5V11h6.6v1.6Zm5.9-.3c-.5-.5-1.1-.7-1.9-.7-.8 0-1.4.3-1.4.9 0 .6.5.8 1.5 1.1 1.4.4 2.5 1 2.5 2.5 0 1.7-1.3 2.7-3.2 2.7-1.3 0-2.4-.5-3-1.3l1.2-1.1c.5.5 1.1.9 1.9.9.8 0 1.4-.3 1.4-.9 0-.6-.4-.9-1.6-1.2-1.4-.4-2.4-1-2.4-2.4 0-1.6 1.3-2.5 3.1-2.5 1.1 0 2 .3 2.7 1l-1 1.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...sharedProps}>
          <rect x="1.5" y="1.5" width="21" height="21" rx="2.5" fill="#F7DF1E" />
          <path
            d="M11.2 10.9v5.4c0 1.9-1 2.8-2.8 2.8-1.1 0-1.9-.4-2.4-1.3l1.4-.9c.3.5.6.8 1.1.8.6 0 .9-.3.9-1.2v-5.6h1.8Zm6.2 1.3c-.4-.5-.9-.8-1.6-.8-.6 0-1.1.3-1.1.8 0 .5.4.8 1.3 1.1 1.4.5 2.5 1.1 2.5 2.6 0 1.6-1.2 2.6-3.1 2.6-1.3 0-2.3-.5-2.9-1.4l1.3-1c.4.6.9.9 1.7.9.7 0 1.2-.3 1.2-.9 0-.6-.4-.9-1.4-1.2-1.4-.4-2.4-1-2.4-2.4 0-1.5 1.2-2.5 2.9-2.5 1.1 0 2 .3 2.6 1l-1 1.2Z"
            fill="#111111"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...sharedProps} className={`${sharedProps.className} icon-react`}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.9"
            stroke="currentColor"
            strokeWidth="1.55"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.9"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.55"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.9"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.55"
          />
        </svg>
      );

    case 'html':
      return (
        <svg {...sharedProps}>
          <path d="M3 2h18l-1.6 17.5L12 22l-7.4-2.5L3 2Z" fill="#E34F26" />
          <path d="M12 3.6v16.7l6-2 1.3-14.7H12Z" fill="#EF652A" />
          <path
            d="M17.2 7H6.8l.6 6.6h6.9l-.2 2.5-2.1.7-2.1-.7-.2-1.6H7.5l.3 3.4 4.2 1.4 4.2-1.4.6-6.5H9.4l-.2-2.2h7.8L17.2 7Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      return (
        <svg {...sharedProps}>
          <path d="M3 2h18l-1.6 17.5L12 22l-7.4-2.5L3 2Z" fill="#1572B6" />
          <path d="M12 3.6v16.7l6-2 1.3-14.7H12Z" fill="#33A9DC" />
          <path
            d="M17.2 7H6.8l.2 2.2h7.8l-.2 2.1H9l.2 2.2h5.2l-.3 2.7-2.1.7-2.1-.7-.2-1.5H7.5l.3 3.2 4.2 1.4 4.2-1.4 1-10.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...sharedProps}>
          <path
            d="M12 1.6 21 6.8v10.4L12 22.4 3 17.2V6.8L12 1.6Z"
            fill="#5FA04E"
          />
          <path
            d="M10.7 7.6v6.7c0 1.4-.8 2.1-2.2 2.1-.8 0-1.5-.3-1.9-.9l1.1-.8c.2.4.5.6.8.6.5 0 .7-.3.7-.9V7.6h1.5Zm5.5 2.4c-.3-.4-.8-.6-1.4-.6-.5 0-.9.2-.9.7 0 .4.3.6 1.1.9 1.2.4 2.1.9 2.1 2.2 0 1.4-1.1 2.2-2.7 2.2-1.1 0-2-.4-2.5-1.2l1.1-.8c.3.4.8.7 1.4.7.6 0 1-.2 1-.7 0-.5-.3-.7-1.2-1-1.2-.4-2-.9-2-2.1 0-1.3 1-2.2 2.5-2.2 1 0 1.7.3 2.3.9l-.8 1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...sharedProps} className={`${sharedProps.className} icon-pg`}>
          <path
            d="M16.9 4.5c-1.1-.6-2.4-.8-3.8-.6-.8-1-2.1-1.5-3.6-1.5-3.1 0-5.8 2.5-6 6.2-.1 2.5.6 5.2 1.9 6.6.7.8 1.5 1.1 2.3 1 .2 2.1.5 4.4 1.3 5 .6.4 1.5.4 2.1-.1.5-.4.6-1.1.6-1.9 0-1.2.2-2.4.8-2.9.6-.5 1.5-.6 2.5-.5 2.4.2 4.1-1.2 4.6-3.7.4-2 .4-4.2-.2-5.6-.4-1.1-1.3-1.6-2.5-2Z"
            fill="currentColor"
          />
          <path
            d="M8.8 5.2c-2 .1-3.3 1.7-3.4 4.1-.1 1.7.4 3.6 1.2 4.5.3.3.7.5 1.1.4-.2-1.4-.1-3 .3-4.6.4-1.6 1.2-3.2 2.2-4.2-.4-.1-.9-.2-1.4-.2Z"
            fill="var(--bg-input)"
            opacity="0.32"
          />
          <path
            d="M15.4 6.5c1.5.3 2.4 1.5 2.4 3.2 0 1.9-.9 3.6-2.2 4.1"
            stroke="var(--bg-input)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M11.6 11.4v7.1c0 .8-.3 1.4-.8 1.5"
            stroke="var(--bg-input)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="13.8" cy="9.1" r="1" fill="var(--bg-input)" />
        </svg>
      );

    case 'supabase':
      return (
        <svg {...sharedProps}>
          <path
            d="M13.3 21.3c-.5.6-1.5.3-1.5-.5V12.8h7.5c1 0 1.6 1.1 1 1.9l-7 6.6Z"
            fill="#3ECF8E"
          />
          <path
            d="M10.7 2.7c.5-.6 1.5-.3 1.5.5v8H4.7c-1 0-1.6-1.1-1-1.9l7-6.6Z"
            fill="#249361"
          />
          <path
            d="M13.3 21.3c-.5.6-1.5.3-1.5-.5V12.8h7.5c1 0 1.6 1.1 1 1.9l-7 6.6Z"
            fill="#3ECF8E"
          />
        </svg>
      );

    case 'restapi':
      return (
        <svg {...sharedProps} className={`${sharedProps.className} icon-ink`}>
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

    case 'vercel':
      return (
        <svg {...sharedProps} className={`${sharedProps.className} icon-ink`}>
          <path d="M12 3.2 22 20.6H2L12 3.2Z" fill="currentColor" />
        </svg>
      );

    case 'cloudflare':
      return (
        <svg {...sharedProps}>
          <path
            d="M16.9 17.5H6.1a3.6 3.6 0 0 1-.4-7.2 4.8 4.8 0 0 1 9.2-1 3.7 3.7 0 0 1 2 6.8"
            fill="#F38020"
          />
          <path
            d="M16.9 17.5H15.5a3.3 3.3 0 0 0 2.8-5.2 2.6 2.6 0 0 1 3.4 2.5c0 1.5-1.2 2.7-2.7 2.7h-2.1Z"
            fill="#FAAD3F"
          />
          <rect x="6" y="15.2" width="13" height="2.3" fill="#F38020" />
          <path d="M16.6 15.2h2.4a2.3 2.3 0 0 1 0 2.3h-2.4v-2.3Z" fill="#FAAD3F" />
        </svg>
      );

    case 'git':
      return (
        <svg {...sharedProps}>
          <rect
            x="12"
            y="1.2"
            width="15.3"
            height="15.3"
            rx="2"
            transform="rotate(45 12 1.2)"
            fill="#F05032"
          />
          <path
            d="M9.1 7.1 12 10v6.6M12 10l3.2 3.2"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="12" cy="10" r="1.7" fill="#FFFFFF" />
          <circle cx="12" cy="16.6" r="1.7" fill="#FFFFFF" />
          <circle cx="15.2" cy="13.2" r="1.7" fill="#FFFFFF" />
        </svg>
      );

    case 'electron':
      return (
        <svg
          {...sharedProps}
          className={`${sharedProps.className} icon-electron`}
        >
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(45 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(-45 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <circle cx="18.7" cy="5.3" r="1.45" fill="currentColor" />
          <circle cx="5.3" cy="18.7" r="1.45" fill="currentColor" />
        </svg>
      );
  }
}

export function IdeLogo({ icon, className = 'h-[18px] w-[18px]' }: IdeLogoProps) {
  const gradId = useId();
  const sharedProps = {
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    'aria-hidden': true as const,
    focusable: false as const,
    className: `shrink-0 pointer-events-none ${className}`,
    fill: 'none',
  };

  switch (icon) {
    case 'antigravity':
      return (
        <svg {...sharedProps}>
          <defs>
            <linearGradient
              id={gradId}
              x1="4"
              y1="20"
              x2="20"
              y2="4"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#34C6E6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path
            d="M4.2 19.6 10.2 5.4c.7-1.6 2.9-1.6 3.6 0l6 14.2c.4.9-.5 1.8-1.4 1.3-2.5-1.5-4.3-4.6-6.4-4.6-2.1 0-3.9 3.1-6.4 4.6-.9.5-1.8-.4-1.4-1.3Z"
            fill={`url(#${gradId})`}
          />
          <circle cx="12" cy="9.4" r="1.8" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );

    case 'vscode':
      return (
        <svg {...sharedProps}>
          <path
            d="M17.5 2.4 8.2 10.9 4.1 7.8 2.2 9l4.1 3-4.1 3 1.9 1.2 4.1-3.1 9.3 8.5 4.3-2.1V4.5l-4.3-2.1Z"
            fill="#0065A9"
          />
          <path
            d="M21.8 4.5 17.5 2.4v19.2l4.3-2.1V4.5Z"
            fill="#1F9CF0"
          />
          <path
            d="M17.5 2.4 7.7 11.4 4.1 16.2l13.4-9.1V2.4Z"
            fill="#007ACC"
            opacity="0.92"
          />
          <path
            d="M17.5 16.8 8.3 12l9.2-4.8v9.6Z"
            fill="var(--bg-input)"
            opacity="0.25"
          />
        </svg>
      );
  }
}

export function AiToolLogo({
  icon,
  className = 'h-[18px] w-[18px]',
}: AiToolLogoProps) {
  const gradId = useId();
  const sharedProps = {
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    'aria-hidden': true as const,
    focusable: false as const,
    className: `shrink-0 pointer-events-none ${className}`,
    fill: 'none',
  };

  switch (icon) {
    case 'chatgpt':
      return (
        <svg {...sharedProps} className={`${sharedProps.className} icon-ink`}>
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 12 12)`}>
              <path
                d="M12 4.4c1.9 0 3.4 1.3 3.4 3.2 0 1.4-.9 2.5-2.2 2.9L10.3 11.8"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
          <polygon
            points="12,8.9 14.7,10.5 14.7,13.5 12,15.1 9.3,13.5 9.3,10.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'claude':
      return (
        <svg {...sharedProps}>
          <g
            stroke="#D97757"
            strokeWidth="1.85"
            strokeLinecap="round"
          >
            <line x1="12" y1="2.2" x2="12" y2="21.8" />
            <line x1="2.8" y1="10.2" x2="21.2" y2="13.8" />
            <line x1="3.4" y1="15.8" x2="20.6" y2="8.2" />
            <line x1="6.4" y1="3.8" x2="17.6" y2="20.2" />
            <line x1="18.2" y1="4.4" x2="5.8" y2="19.6" />
          </g>
          <circle cx="12" cy="12" r="2.6" fill="#D97757" />
        </svg>
      );

    case 'gemini':
      return (
        <svg {...sharedProps}>
          <defs>
            <linearGradient
              id={gradId}
              x1="2"
              y1="2"
              x2="22"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 1.5C12.4 7.7 16.3 11.6 22.5 12C16.3 12.4 12.4 16.3 12 22.5C11.6 16.3 7.7 12.4 1.5 12C7.7 11.6 11.6 7.7 12 1.5Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      );
  }
}
