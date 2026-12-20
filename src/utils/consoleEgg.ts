import { CTF_FLAG_B64, LINKEDIN_PROFILE, PROFILE, SOCIAL_LINKS } from '../data/projects';

let loggedOnce = false;

/**
 * Prints a single styled Game Boy DMG greeting and mini-CTF clue to DevTools Console.
 */
export function logConsoleEasterEgg(): void {
  if (loggedOnce || typeof window === 'undefined' || !window.console) return;
  loggedOnce = true;

  try {
    console.log(
      `%c ${PROFILE.name} // DMG OS %c ${PROFILE.title} `,
      'background:#1B2613;color:#C8D3A4;font-family:monospace;font-weight:bold;font-size:13px;padding:4px 8px;border:2px solid #4A5D3F;',
      'background:#4A5D3F;color:#E2E8CE;font-family:monospace;font-size:12px;padding:4px 8px;',
    );
    console.log(
      '%cHello, curious engineer! Secrets hidden on this page:\n' +
        '  1. Classic Palette  -> Try ↑↑↓↓←→←→BA (or tap the navbar sprite 7×)\n' +
        '  2. Retro Terminal   -> Press ` or Ctrl/Cmd + K (or click >_ in footer)\n' +
        `  3. Mini-CTF Clue    -> Decode "${CTF_FLAG_B64}" and run: ctf <flag>\n\n` +
        `LinkedIn: ${LINKEDIN_PROFILE.url}\n` +
        `GitHub:   ${SOCIAL_LINKS.githubUrl}`,
      'color:#1D5FD1;font-family:monospace;font-size:12px;line-height:1.5;',
    );
  } catch {
    // Ignore restricted console environments cleanly
  }
}
