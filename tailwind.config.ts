import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dmg: {
          canvas: 'var(--bg-canvas, #E4EDF4)',
          surface: 'var(--bg-surface, #F4F8FB)',
          'surface-hover': 'var(--bg-surface-hover, #E8F0F6)',
          muted: 'var(--bg-muted, #A8C0D4)',
          input: 'var(--bg-input, #DCE6F0)',
          accent: 'var(--accent-primary, #1D5FD1)',
          'accent-hover': 'var(--accent-primary-hover, #174EB0)',
          ink: 'var(--ink-primary, #0E1F2E)',
          'ink-secondary': 'var(--ink-secondary, #365066)',
          'btn-primary-ink': 'var(--btn-primary-ink, #F4F8FB)',
          border: 'var(--border-ink, #0E1F2E)',
          shadow: 'var(--shadow-ink, #0E1F2E)',
        },
      },
      fontFamily: {
        pixel: [
          '"Silkscreen"',
          '"Press Start 2P"',
          '"DMG Pixel Display"',
          'monospace',
        ],
        'pixel-body': [
          '"Pixelify Sans"',
          '"VT323"',
          '"DMG Pixel Body"',
          'monospace',
        ],
        mono: [
          '"Pixelify Sans"',
          '"VT323"',
          '"DMG Pixel Body"',
          'monospace',
        ],
      },
      fontSize: {
        'pixel-sm': ['14px', { lineHeight: '1.35', letterSpacing: '0.03em' }],
        'pixel-base': ['16px', { lineHeight: '1.3', letterSpacing: '0.03em' }],
        'pixel-lg': ['24px', { lineHeight: '1.2', letterSpacing: '0.04em' }],
        'pixel-xl': ['36px', { lineHeight: '1.1', letterSpacing: '0.04em' }],
        'body-sm': ['15px', { lineHeight: '1.55' }],
        'body-base': ['16px', { lineHeight: '1.55' }],
      },
      boxShadow: {
        pixel: '4px 4px 0px var(--shadow-ink, #0E1F2E)',
        'pixel-sm': '2px 2px 0px var(--shadow-ink, #0E1F2E)',
        'pixel-active': '2px 2px 0px var(--shadow-ink, #0E1F2E)',
      },
      animation: {
        'pixel-idle': 'pixel-idle-bob 1.8s steps(4, end) infinite',
      },
      keyframes: {
        'pixel-idle-bob': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
