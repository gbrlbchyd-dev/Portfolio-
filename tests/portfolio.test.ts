import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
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
  SOCIAL_LINKS,
} from '../src/data/projects';
import { getDotWindow, MAX_VISIBLE_DOTS } from '../src/utils/carouselWindow';
import { getScrollBehavior } from '../src/utils/scroll';

const ROOT_DIR = resolve(import.meta.dir, '..');
const PUBLIC_DIR = join(ROOT_DIR, 'public');
const PIXEL_CSS_PATH = join(ROOT_DIR, 'src/styles/pixel.css');

function parseHexColor(hex: string): [number, number, number] {
  const clean = hex.trim().replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHexColor(hex).map((channel) => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function extractThemeTokens(): Record<string, Record<string, string>> {
  const css = readFileSync(PIXEL_CSS_PATH, 'utf8');
  const themes: Record<string, Record<string, string>> = {};
  const blockRegex = /\[data-theme="([^"]+)"\]\s*\{([^}]+)\}/g;
  let match: RegExpExecArray | null;
  while ((match = blockRegex.exec(css)) !== null) {
    const [, themeName, body] = match;
    const vars: Record<string, string> = {};
    const varRegex = /(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/g;
    let varMatch: RegExpExecArray | null;
    while ((varMatch = varRegex.exec(body)) !== null) {
      vars[varMatch[1]] = varMatch[2];
    }
    themes[themeName] = vars;
  }
  return themes;
}

describe('scroll utilities', () => {
  test('respects prefers-reduced-motion', () => {
    expect(getScrollBehavior(true)).toBe('auto');
    expect(getScrollBehavior(false)).toBe('smooth');
  });
});

describe('carouselWindow pagination', () => {
  test('handles empty and small lists without overflow pips', () => {
    expect(getDotWindow(0, 0)).toEqual({
      start: 0,
      end: 0,
      hasMoreLeft: false,
      hasMoreRight: false,
    });
    expect(getDotWindow(0, 1)).toEqual({
      start: 0,
      end: 0,
      hasMoreLeft: false,
      hasMoreRight: false,
    });
    expect(getDotWindow(2, 5)).toEqual({
      start: 0,
      end: 4,
      hasMoreLeft: false,
      hasMoreRight: false,
    });
  });

  test('keeps active index inside bounded window for 14 slides', () => {
    for (let idx = 0; idx < 14; idx += 1) {
      const win = getDotWindow(idx, 14);
      const count = win.end - win.start + 1;
      expect(count).toBe(MAX_VISIBLE_DOTS);
      expect(idx).toBeGreaterThanOrEqual(win.start);
      expect(idx).toBeLessThanOrEqual(win.end);
      expect(win.hasMoreLeft).toBe(win.start > 0);
      expect(win.hasMoreRight).toBe(win.end < 13);
    }
  });

  test('clamps out-of-range active indices', () => {
    expect(getDotWindow(-5, 14).start).toBe(0);
    expect(getDotWindow(99, 14).end).toBe(13);
  });
});

describe('portfolio data & asset integrity', () => {
  test('all local asset paths exist under public/', () => {
    const assetPaths = [
      PROFILE.avatarSrc,
      ...PROJECTS.map((p) => p.thumbnail),
      ...CERTIFICATIONS.map((c) => c.imageSrc).filter((v): v is string => Boolean(v)),
      ...BADGES.map((b) => b.imageSrc).filter((v): v is string => Boolean(v)),
    ];

    for (const rel of assetPaths) {
      if (rel.startsWith('/')) {
        const diskPath = join(PUBLIC_DIR, rel.slice(1));
        expect(existsSync(diskPath), `Missing public asset: ${rel}`).toBe(true);
      }
    }
  });

  test('all IDs are unique and external URLs use https', () => {
    const checkUnique = (ids: string[]) => {
      expect(new Set(ids).size).toBe(ids.length);
    };
    checkUnique(PROJECTS.map((p) => p.id));
    checkUnique(CERTIFICATIONS.map((c) => c.id));
    checkUnique(BADGES.map((b) => b.id));
    checkUnique(EDUCATION.map((e) => e.id));
    checkUnique(QUEST_LOG.map((q) => q.id));

    const urls = [
      SOCIAL_LINKS.githubUrl,
      SOCIAL_LINKS.linkedinUrl,
      LINKEDIN_PROFILE.url,
      ...PROJECTS.flatMap((p) => [p.codeUrl, ...(p.liveUrl ? [p.liveUrl] : [])]),
      ...CERTIFICATIONS.map((c) => c.credentialUrl).filter((v): v is string => Boolean(v)),
      ...BADGES.map((b) => b.credentialUrl).filter((v): v is string => Boolean(v)),
    ];
    for (const url of urls) {
      expect(url.startsWith('https://'), `Expected https URL, got: ${url}`).toBe(true);
    }
  });

  test('formatResumeText includes live projects, credentials, and bio', () => {
    const resume = formatResumeText();
    expect(resume).toContain(PROFILE.name);
    expect(resume).toContain(PROFILE.bio);
    expect(resume).toContain(EDUCATION[0].school);
    expect(resume).toContain(QUEST_LOG[0].role);
    for (const project of PROJECTS) {
      expect(resume).toContain(project.title);
      expect(resume).toContain(project.codeUrl);
      if (project.liveUrl) {
        expect(resume).toContain(project.liveUrl);
      }
    }
    for (const cert of CERTIFICATIONS) {
      expect(resume).toContain(cert.title);
    }
    for (const badge of BADGES) {
      expect(resume).toContain(badge.title);
    }
    expect(getResumeFilename()).toMatch(/\.txt$/);
  });
});

describe('8-theme WCAG AA contrast', () => {
  test('all palettes meet >= 4.5:1 on primary, secondary, and primary-button ink', () => {
    const themes = extractThemeTokens();
    const themeNames = Object.keys(themes);
    expect(themeNames.length).toBeGreaterThanOrEqual(8);

    for (const name of themeNames) {
      const t = themes[name];
      expect(
        contrastRatio(t['--ink-primary'], t['--bg-canvas']),
        `${name} ink-primary on bg-canvas`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(t['--ink-primary'], t['--bg-surface']),
        `${name} ink-primary on bg-surface`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(t['--ink-secondary'], t['--bg-canvas']),
        `${name} ink-secondary on bg-canvas`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(t['--ink-secondary'], t['--bg-surface']),
        `${name} ink-secondary on bg-surface`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(t['--btn-primary-ink'], t['--accent-primary']),
        `${name} btn-primary-ink on accent-primary`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
