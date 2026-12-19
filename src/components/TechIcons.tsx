import type { AiToolIconId, TechIconId } from '../types/portfolio';

interface IconProps {
  className?: string;
}

interface TechLogoProps extends IconProps {
  icon: TechIconId;
}

interface AiToolLogoProps extends IconProps {
  icon: AiToolIconId;
}

/**
 * Crisp, theme-aware brand emblems rendered inline (zero external CDN requests,
 * automatic adaptation across ICE, POCKET, NAVY, and AMBER palettes).
 * Always decorative alongside visible text labels (`aria-hidden="true"`).
 */
export function TechLogo({ icon, className = 'h-5 w-5' }: TechLogoProps) {
  const sharedProps = {
    viewBox: '0 0 24 24',
    width: 20,
    height: 20,
    'aria-hidden': true as const,
    focusable: false as const,
    className: `shrink-0 pointer-events-none ${className}`,
    fill: 'none',
  };

  switch (icon) {
    case 'typescript':
      return (
        <svg {...sharedProps}>
          <rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" />
          <path
            d="M7 11.5h5.2M9.6 11.5v6.5"
            stroke="var(--bg-surface)"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <path
            d="M17.2 12.6c-.5-.7-1.2-1-2.1-1-1.2 0-2 .6-2 1.5 0 1 .7 1.3 2 1.6 1.4.4 2.2.8 2.2 1.9 0 1.2-1 1.9-2.4 1.9-1.1 0-2-.4-2.6-1.2"
            stroke="var(--bg-surface)"
            strokeWidth="1.9"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.9"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.9"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.9"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...sharedProps}>
          <path
            d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z"
            fill="currentColor"
          />
          <path
            d="M9 14.8V9.2l4.2 5.6V9.2M15.8 9.2v4.6a1.4 1.4 0 0 1-1.4 1.4h-.8"
            stroke="var(--bg-surface)"
            strokeWidth="1.65"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...sharedProps}>
          <ellipse
            cx="12"
            cy="6"
            rx="8"
            ry="3.2"
            fill="currentColor"
          />
          <path
            d="M4 6v12c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V6"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M4 12c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <ellipse
            cx="12"
            cy="6"
            rx="5.2"
            ry="1.3"
            fill="var(--bg-surface)"
          />
        </svg>
      );

    case 'html':
      return (
        <svg {...sharedProps}>
          <path
            d="M3.5 3h17l-1.6 15.2L12 21l-6.9-2.8L3.5 3Z"
            fill="currentColor"
          />
          <path
            d="M16.2 7.2H8l.3 3.4h7.5l-.6 5.2-3.2 1.1-3.2-1.1-.2-2"
            stroke="var(--bg-surface)"
            strokeWidth="1.9"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      );

    case 'css':
      return (
        <svg {...sharedProps}>
          <path
            d="M3.5 3h17l-1.6 15.2L12 21l-6.9-2.8L3.5 3Z"
            fill="currentColor"
          />
          <path
            d="M8.1 7.2h7.9l-.5 3.6H9.8m5.7 0-.5 4.8-3 1.1-3-1.1-.2-1.8"
            stroke="var(--bg-surface)"
            strokeWidth="1.9"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      );

    case 'git':
      return (
        <svg {...sharedProps}>
          <rect
            x="12"
            y="2.1"
            width="14"
            height="14"
            rx="1.8"
            transform="rotate(45 12 2.1)"
            fill="currentColor"
          />
          <path
            d="M9.6 7.5 12 9.9v6.2M12 9.9l3.2 2.6"
            stroke="var(--bg-surface)"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
          <circle cx="12" cy="9.9" r="1.6" fill="var(--bg-surface)" />
          <circle cx="12" cy="16.1" r="1.6" fill="var(--bg-surface)" />
          <circle cx="15.3" cy="12.5" r="1.6" fill="var(--bg-surface)" />
        </svg>
      );

    case 'electron':
      return (
        <svg {...sharedProps}>
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(45 12 12)"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(-45 12 12)"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <circle cx="18.7" cy="5.3" r="1.5" fill="currentColor" />
          <circle cx="5.3" cy="18.7" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export function AiToolLogo({ icon, className = 'h-6 w-6' }: AiToolLogoProps) {
  const sharedProps = {
    viewBox: '0 0 24 24',
    width: 24,
    height: 24,
    'aria-hidden': true as const,
    focusable: false as const,
    className: `shrink-0 pointer-events-none ${className}`,
    fill: 'none',
  };

  switch (icon) {
    case 'chatgpt':
      return (
        <svg {...sharedProps}>
          <path
            d="M12 3.2c1.6 0 3 .9 3.7 2.2 1.5-.3 3 .4 3.8 1.7.8 1.3.7 3-.2 4.2.9 1.2 1 2.9.2 4.2-.8 1.3-2.3 2-3.8 1.7-.7 1.3-2.1 2.2-3.7 2.2s-3-.9-3.7-2.2c-1.5.3-3-.4-3.8-1.7-.8-1.3-.7-3 .2-4.2-.9-1.2-1-2.9-.2-4.2.8-1.3 2.3-2 3.8-1.7.7-1.3 2.1-2.2 3.7-2.2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon
            points="12,8.4 15.1,10.2 15.1,13.8 12,15.6 8.9,13.8 8.9,10.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'claude':
      return (
        <svg {...sharedProps}>
          <path
            d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3 5.3 18.7"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        </svg>
      );

    case 'gemini':
      return (
        <svg {...sharedProps}>
          <path
            d="M12 2c.7 5.1 4.9 9.3 10 10-5.1.7-9.3 4.9-10 10-.7-5.1-4.9-9.3-10-10 5.1-.7 9.3-4.9 10-10Z"
            fill="currentColor"
          />
        </svg>
      );
  }
}
