import { useEffect, useRef, useState } from 'react';
import {
  AI_TOOLS,
  BADGES,
  CERTIFICATIONS,
  CTF_FLAG,
  EDUCATION,
  IDE_TOOLS,
  LINKEDIN_PROFILE,
  PROFILE,
  PROJECTS,
  QUEST_LOG,
  SECRET_IDS,
  SECRET_NOTE,
  SOCIAL_LINKS,
  TECH_STACK,
  THEME_LABELS,
  TOTAL_SECRETS,
} from '../data/projects';
import { useRetro } from '../context/RetroContext';
import type { HardwareTheme } from '../types/portfolio';

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out' | 'accent' | 'err';
  text: string;
}

interface RetroTerminalModalProps {
  open: boolean;
  onClose: () => void;
  onTriggerCatMeme?: () => void;
}

const COMMANDS = [
  'help',
  'whoami',
  'neofetch',
  'ls',
  'cat',
  'projects',
  'experience',
  'education',
  'certs',
  'skills',
  'contact',
  'theme',
  'secret',
  'flag',
  'oiia',
  'ctf',
  'secrets',
  'clear',
  'exit',
] as const;

const THEME_ALIASES: Record<string, HardwareTheme> = {
  ice: 'blueprint',
  blueprint: 'blueprint',
  cyano: 'cyanotype',
  cyanotype: 'cyanotype',
  draft: 'cyanotype',
  pocket: 'pocket',
  navy: 'navy',
  amber: 'amber',
  noir: 'noir',
  cedar: 'cedar',
  wada: 'cedar',
  pine: 'cedar',
  dmg: 'dmg',
};

const VIRTUAL_FILES: Record<string, () => string> = {
  'bio.txt': () => `${PROFILE.name} — ${PROFILE.title}\n${PROFILE.location}\n\n${PROFILE.bio}`,
  'projects.log': () =>
    PROJECTS.length > 0
      ? PROJECTS.map((p) => `[${p.number}] ${p.title} (${p.year}) — ${p.description}`).join('\n')
      : `[WIP] Real projects are currently in active development.\nCheck back soon or browse ${SOCIAL_LINKS.githubUrl}`,
  'certs.log': () =>
    [...CERTIFICATIONS, ...BADGES]
      .map(
        (c, i) =>
          `${String(i + 1).padStart(2, '0')}. [${c.kind.toUpperCase()}] ${c.title} — ${c.issuer} (${c.issued})`,
      )
      .join('\n'),
  'skills.json': () =>
    JSON.stringify(
      {
        techStack: TECH_STACK.map((t) => t.name),
        ides: IDE_TOOLS.map((i) => i.name),
        aiTools: AI_TOOLS.map((a) => `${a.name} (${a.provider})`),
      },
      null,
      2,
    ),
  'contact.txt': () =>
    `Email:    ${SOCIAL_LINKS.email}\nLinkedIn: ${LINKEDIN_PROFILE.url}\nGitHub:   ${SOCIAL_LINKS.githubUrl}`,
  '.secret': () =>
    `[HIDDEN NOTE]\n${SECRET_NOTE}\nNice find! You uncovered Secret #3.`,
};

function supportsTopLayerExit(): boolean {
  if (typeof window === 'undefined' || !window.CSS?.supports) return false;
  return (
    window.CSS.supports('overlay', 'auto') &&
    window.CSS.supports('transition-behavior', 'allow-discrete')
  );
}

const WELCOME_LINES: TerminalLine[] = [
  {
    id: 1,
    kind: 'accent',
    text: `${PROFILE.name} // DMG SECURITY SHELL v1.0`,
  },
  {
    id: 2,
    kind: 'out',
    text: 'Type "help" for available commands, "ls" for files, or "exit" to close.',
  },
];

export function RetroTerminalModal({
  open,
  onClose,
  onTriggerCatMeme,
}: RetroTerminalModalProps) {
  const {
    theme,
    dmgUnlocked,
    discoveredSecrets,
    setTheme,
    unlockSecret,
    playBlip,
  } = useRetro();

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(10);
  const closingRef = useRef(false);

  const [lines, setLines] = useState<TerminalLine[]>(WELCOME_LINES);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);

  useEffect(() => {
    closingRef.current = false;
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }

    dialog.removeAttribute('data-closing');
    if (!dialog.open) {
      dialog.showModal();
    }
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  useEffect(() => {
    if (screenRef.current) {
      screenRef.current.scrollTop = screenRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (items: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...items.map((item) => {
        const id = nextIdRef.current;
        nextIdRef.current += 1;
        return { ...item, id };
      }),
    ]);
  };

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

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    appendLines([{ kind: 'cmd', text: `visitor@dmg:~$ ${trimmed}` }]);

    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.filter((h) => h !== trimmed)].slice(0, 30));
    setHistoryIdx(-1);

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(' ').trim();

    switch (cmd) {
      case 'help':
        playBlip('click');
        appendLines([
          {
            kind: 'out',
            text:
              'Commands:\n' +
              '  whoami        Profile & specialization\n' +
              '  neofetch      System & portfolio summary\n' +
              '  ls            List virtual files\n' +
              '  cat <file>    Read a file (try .secret)\n' +
              '  projects      Featured projects list\n' +
              '  experience    Experience entries\n' +
              '  education     Education details\n' +
              '  certs         Certifications & training\n' +
              '  skills        Tech stack & AI tools\n' +
              '  contact       Email & social links\n' +
              '  theme <name>  ice | cyano | pocket | navy | amber | noir | cedar | dmg\n' +
              '  secret        Reveal Secret #3 (Spinning Cat)\n' +
              '  oiia          Replay spinning cat finale\n' +
              '  secrets       Check discovered secrets (X/3)\n' +
              '  clear         Clear screen\n' +
              '  exit          Close terminal',
          },
        ]);
        return;

      case 'whoami':
        playBlip('click');
        appendLines([
          {
            kind: 'out',
            text: `${PROFILE.name} — ${PROFILE.title}\nLocation: ${PROFILE.location}\nTrack:    BS Information Systems (System & Network Security)`,
          },
        ]);
        return;

      case 'neofetch':
        playBlip('click');
        appendLines([
          {
            kind: 'accent',
            text:
              '  ┌──────────┐   gabriel@dmg-portfolio\n' +
              '  │ ████████ │   ---------------------\n' +
              '  │ █ ▄  ▄ █ │   OS:      React 18 + Vite + TS\n' +
              '  │ ████████ │   Shell:   DMG Security Shell\n' +
              `  │  +  ::   │   Theme:   ${THEME_LABELS[theme]} (${theme})\n` +
              `  └──────────┘   Secrets: ${discoveredSecrets.length}/${TOTAL_SECRETS} found\n` +
              `                 Stack:   ${TECH_STACK.slice(0, 4).map((t) => t.name).join(', ')}`,
          },
        ]);
        return;

      case 'ls':
        playBlip('click');
        appendLines([
          {
            kind: 'out',
            text: Object.keys(VIRTUAL_FILES).join('  '),
          },
        ]);
        return;

      case 'cat': {
        if (!arg) {
          playBlip('click');
          appendLines([{ kind: 'err', text: 'Usage: cat <filename> (run "ls" first)' }]);
          return;
        }
        const reader = VIRTUAL_FILES[arg];
        if (!reader) {
          playBlip('click');
          appendLines([{ kind: 'err', text: `cat: ${arg}: No such file` }]);
          return;
        }
        if (arg === '.secret') {
          unlockSecret('ctf');
          appendLines([
            {
              kind: 'accent',
              text: `${reader()}\nSummoning spinning cat finale...`,
            },
          ]);
          onTriggerCatMeme?.();
          return;
        }
        playBlip('click');
        appendLines([{ kind: 'out', text: reader() }]);
        return;
      }

      case 'projects':
        playBlip('click');
        appendLines([{ kind: 'out', text: VIRTUAL_FILES['projects.log']() }]);
        return;

      case 'experience':
        playBlip('click');
        appendLines([
          {
            kind: 'out',
            text: QUEST_LOG.map(
              (q) => `[${q.period}] ${q.role} @ ${q.organization}`,
            ).join('\n'),
          },
        ]);
        return;

      case 'education':
        playBlip('click');
        appendLines([
          {
            kind: 'out',
            text: EDUCATION.map(
              (e) => `[${e.period}] ${e.school} — ${e.degree}`,
            ).join('\n'),
          },
        ]);
        return;

      case 'certs':
        playBlip('click');
        appendLines([{ kind: 'out', text: VIRTUAL_FILES['certs.log']() }]);
        return;

      case 'skills':
        playBlip('click');
        appendLines([{ kind: 'out', text: VIRTUAL_FILES['skills.json']() }]);
        return;

      case 'contact':
        playBlip('click');
        appendLines([{ kind: 'out', text: VIRTUAL_FILES['contact.txt']() }]);
        return;

      case 'theme': {
        const target = THEME_ALIASES[arg.toLowerCase()];
        if (!target) {
          playBlip('click');
          appendLines([
            {
              kind: 'err',
              text: 'Usage: theme <ice|cyano|pocket|navy|amber|noir|cedar|dmg>',
            },
          ]);
          return;
        }
        if (target === 'dmg' && !dmgUnlocked) {
          playBlip('click');
          appendLines([
            {
              kind: 'err',
              text: 'Palette "dmg" is LOCKED. Try ↑↑↓↓←→←→BA or tap the navbar sprite 7×!',
            },
          ]);
          return;
        }
        setTheme(target);
        appendLines([
          {
            kind: 'accent',
            text: `Theme switched to ${THEME_LABELS[target]}.`,
          },
        ]);
        return;
      }

      case 'secret':
      case 'flag':
      case 'oiia': {
        unlockSecret('ctf');
        appendLines([
          {
            kind: 'accent',
            text: `${VIRTUAL_FILES['.secret']()}\nSummoning spinning cat finale...`,
          },
        ]);
        onTriggerCatMeme?.();
        return;
      }

      case 'ctf': {
        if (!arg || arg.toLowerCase() === CTF_FLAG.toLowerCase()) {
          unlockSecret('ctf');
          appendLines([
            {
              kind: 'accent',
              text: `${VIRTUAL_FILES['.secret']()}\nSummoning spinning cat finale...`,
            },
          ]);
          onTriggerCatMeme?.();
          return;
        }
        playBlip('click');
        appendLines([
          {
            kind: 'out',
            text: 'No puzzle required anymore — try running "cat .secret" or "oiia".',
          },
        ]);
        return;
      }

      case 'secrets':
        playBlip('click');
        appendLines([
          {
            kind: 'accent',
            text:
              `Discovered: ${discoveredSecrets.length}/${TOTAL_SECRETS}\n` +
              SECRET_IDS.map(
                (id) =>
                  `  [${discoveredSecrets.includes(id) ? 'x' : ' '}] ${id.toUpperCase()}`,
              ).join('\n'),
          },
        ]);
        return;

      case 'clear':
        playBlip('click');
        setLines([]);
        return;

      case 'exit':
      case 'quit':
        requestClose();
        return;

      default:
        playBlip('click');
        appendLines([
          {
            kind: 'err',
            text: `Command not found: ${cmd}. Type "help" for options.`,
          },
        ]);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInputValue(history[next]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInputValue('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInputValue(history[next]);
      }
    } else if (event.key === 'Tab') {
      const prefix = inputValue.trim().toLowerCase();
      if (!prefix || prefix.includes(' ')) return;
      const match = COMMANDS.find((c) => c.startsWith(prefix));
      if (match) {
        event.preventDefault();
        setInputValue(match);
      }
    }
  };

  if (!open) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="retro-terminal-title"
      onCancel={handleNativeCancel}
      onClose={handleNativeClose}
      onClick={handleDialogClick}
      className="pixel-dialog retro-terminal-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="pixel-box w-full p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4 border-b-2 border-dmg-ink pb-3">
          <div>
            <p className="font-pixel-body text-xs font-bold uppercase text-dmg-ink-secondary">
              Hidden Shell · {discoveredSecrets.length}/{TOTAL_SECRETS} Secrets
            </p>
            <h2
              id="retro-terminal-title"
              className="mt-1 font-pixel text-pixel-sm sm:text-pixel-base text-dmg-ink"
            >
              DMG SECURITY TERMINAL
            </h2>
          </div>

          <button
            type="button"
            onClick={requestClose}
            aria-label="Close terminal"
            className="pixel-btn shrink-0 px-3"
          >
            X
          </button>
        </div>

        <div
          ref={screenRef}
          role="log"
          aria-live="polite"
          className="retro-terminal-screen mt-4"
        >
          {lines.map((line) => (
            <div
              key={line.id}
              className={
                line.kind === 'cmd'
                  ? 'retro-terminal-line-cmd mt-2 first:mt-0'
                  : line.kind === 'accent'
                    ? 'retro-terminal-line-accent mt-1'
                    : line.kind === 'err'
                      ? 'retro-terminal-line-err mt-1'
                      : 'mt-1'
              }
            >
              {line.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="retro-terminal-prompt">
          <span
            aria-hidden="true"
            className="font-pixel text-xs text-dmg-accent shrink-0"
          >
            &gt;_
          </span>
          <label htmlFor="retro-terminal-input" className="sr-only">
            Terminal command input
          </label>
          <input
            ref={inputRef}
            id="retro-terminal-input"
            type="text"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="help, neofetch, ls, cat .secret"
            className="retro-terminal-input"
          />
          <button
            type="submit"
            className="pixel-toggle shrink-0"
          >
            RUN
          </button>
        </form>
      </div>
    </dialog>
  );
}

export default RetroTerminalModal;
