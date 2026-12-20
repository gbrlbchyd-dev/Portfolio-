import type {
  AiToolEntry,
  CapabilityTier,
  CredentialEntry,
  CredentialFilter,
  DeveloperProfile,
  EducationEntry,
  HardwareTheme,
  LinkedInProfile,
  NavItem,
  Project,
  ProjectCategory,
  QuestEntry,
  SocialLinks,
  TechStackItem,
} from '../types/portfolio';

export const THEME_ORDER: HardwareTheme[] = [
  'blueprint',
  'pocket',
  'navy',
  'amber',
];

export const SECRET_THEME: HardwareTheme = 'dmg';

export const THEME_LABELS: Record<HardwareTheme, string> = {
  blueprint: 'ICE',
  pocket: 'POCKET',
  navy: 'NAVY',
  amber: 'AMBER',
  dmg: 'DMG',
};

export const THEME_CANVAS_COLORS: Record<HardwareTheme, string> = {
  blueprint: '#E4EDF4',
  pocket: '#D3D7D4',
  navy: '#0D1924',
  amber: '#141210',
  dmg: '#C8D3A4',
};

export const SECRET_IDS = ['konami', 'terminal', 'ctf'] as const;
export const TOTAL_SECRETS = SECRET_IDS.length;
export const CTF_FLAG = 'FLAG{dmg_0x47_42}';
export const SECRET_NOTE =
  'Always check the dotfiles. Thanks for exploring my portfolio!';
// Optional: drop your own .gif / .webp into public/assets/ and set '/assets/spinning-cat.gif'
export const CAT_MEME_SRC: string = '';

export const SECRET_LABELS: Record<(typeof SECRET_IDS)[number], string> = {
  konami: 'CLASSIC DMG PALETTE UNLOCKED',
  terminal: 'RETRO TERMINAL DISCOVERED',
  ctf: 'FINAL STAGE: SPINNING CAT UNLOCKED!',
};

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'frontend', label: 'FRONTEND' },
  { id: 'systems', label: 'SYSTEMS' },
  { id: 'webgl', label: 'WEBGL' },
];

export const CREDENTIAL_FILTERS: { id: CredentialFilter; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'certification', label: 'CERTIFICATION' },
  { id: 'training', label: 'TRAINING' },
];

// ============================================================================
// === EDIT YOUR PROFILE, LINKEDIN & CERTIFICATION DATA HERE ==================
// Gabriel Bichayda's LinkedIn URL & email are wired below; replace the
// remaining sample title, GitHub URL, experience & credential entries with
// your real details whenever ready.
// ============================================================================

export const PROFILE: DeveloperProfile = {
  name: 'GABRIEL BICHAYDA',
  handle: 'GABRIEL BICHAYDA',
  title: 'Aspiring Software Engineer',
  statusBadge: 'Open to work',
  location: 'Alaminos, Laguna',
  bio: "A Fourth-Year student who pursue Bachelor's degree in Information Systems specialized in System & Network Security. A hungry-learner and adaptable to fast-paced changes in technological landscape, utilizing my technical skills to cater software solutions to solve real-world problems. With a skills in UI/UX Designing, Software & Web Development, and Cybersecurity. Good Luck for finding 3 hidden easter eggs XD GLHF!",
  avatarSrc: '/assets/gabriel-avatar.png',
  avatarAlt:
    'Retro pixel-art portrait of Gabriel Bichayda smiling in a collared shirt, tie, and graduation stole',
};

export const SOCIAL_LINKS: SocialLinks = {
  email: 'gbrlbchyd.dev@gmail.com',
  githubUrl: 'https://github.com/gbrlbchyd-dev',
  linkedinUrl: 'https://www.linkedin.com/in/gabriel-bichayda-686878452',
  timezone: 'PHT (UTC+8)',
  responseNote: 'Replies within 24–48 hrs',
};

export const LINKEDIN_PROFILE: LinkedInProfile = {
  displayName: 'Gabriel Bichayda',
  headline: 'Aspiring Software Engineer · Information Systems (System & Network Security)',
  location: 'Alaminos, Laguna',
  education: 'Replace with your school & degree from LinkedIn',
  handle: 'in/gabriel-bichayda-686878452',
  url: SOCIAL_LINKS.linkedinUrl,
  availability: 'Open to full-time & contract roles',
  about:
    'Replace this summary with your LinkedIn "About" excerpt—highlight the products you ship, domains you enjoy, and how teams can reach you.',
  openTo: ['Frontend Engineering', 'Full-Stack', 'Design Systems'],
};

// Drop real certificate images (.png / .jpg / .webp) into public/assets/certs/
// and set `imageSrc: '/assets/certs/your-file.png'` + descriptive `imageAlt`.
export const CERTIFICATIONS: CredentialEntry[] = [
  {
    id: 'meta-front-end-cert',
    kind: 'certification',
    title: 'Sample Certification — Replace With Your LinkedIn Title',
    issuer: 'Issuing Organization (e.g., AWS / Meta / Google)',
    issued: 'Jan 2025',
    expires: 'No expiration',
    credentialId: 'CRED-ID-0001',
    credentialUrl: '',
    skills: ['React', 'TypeScript', 'Web Accessibility'],
    imageSrc: '',
    imageAlt: '',
  },
  {
    id: 'cloud-practitioner-cert',
    kind: 'certification',
    title: 'Sample Cloud Certification — Replace With Yours',
    issuer: 'Cloud Provider (e.g., AWS / Azure / GCP)',
    issued: 'Sep 2024',
    expires: 'Sep 2027',
    credentialId: 'CRED-ID-0002',
    credentialUrl: '',
    skills: ['Cloud Fundamentals', 'CI/CD', 'Security'],
    imageSrc: '',
    imageAlt: '',
  },
  {
    id: 'web-a11y-training',
    kind: 'training',
    title: 'Sample Training — Web Accessibility & WCAG Workshop',
    issuer: 'Training Provider / LinkedIn Learning',
    issued: 'Jun 2024',
    duration: '12 hrs',
    credentialId: 'TRAIN-ID-0001',
    credentialUrl: '',
    skills: ['WCAG 2.2 AA', 'ARIA', 'Keyboard UX'],
    imageSrc: '',
    imageAlt: '',
  },
  {
    id: 'node-api-training',
    kind: 'training',
    title: 'Sample Training — Scalable Node.js & PostgreSQL APIs',
    issuer: 'Training Provider / Bootcamp',
    issued: 'Feb 2024',
    duration: '20 hrs',
    skills: ['Node.js', 'PostgreSQL', 'REST APIs'],
    imageSrc: '',
    imageAlt: '',
  },
];

// ============================================================================
// === NAVIGATION, PROJECTS, EXPERIENCE & CAPABILITIES ========================
// ============================================================================

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'certifications', label: 'Certs', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 'bitquest-synth',
    number: '01',
    title: 'BITQUEST SYNTH',
    category: 'frontend',
    year: '2026',
    description: 'Browser-based square-wave synthesizer with an 8-step sequencer.',
    tags: ['React', 'WebAudio'],
    thumbnail: '/assets/project-bitquest-synth.png',
    thumbnailAlt:
      'Pixel-art desktop synthesizer with an oscilloscope waveform screen, rotary knobs, sliders, and keyboard',
    demoSummary:
      'A dependency-free chiptune sequencer built on the Web Audio API with keyboard step controls and clean envelope shaping.',
    metrics: [
      { label: 'AUDIO JITTER', value: '<2 ms' },
      { label: 'BUNDLE', value: '18 KB' },
      { label: 'DEPS', value: '0 audio' },
    ],
    architectureHighlights: [
      'Lookahead Web Audio scheduler prevents main-thread timer drift.',
      'Four-voice oscillator graph with smooth gain ramps to avoid clicks.',
      'Full keyboard pad control and reduced-motion friendly visuals.',
    ],
    codeUrl: 'https://github.com/gbrlbchyd-dev?tab=repositories',
  },
  {
    id: 'chipshop-cart',
    number: '02',
    title: 'CHIPSHOP CART',
    category: 'systems',
    year: '2025',
    description: 'Accessible storefront demo paired with a retro component kit.',
    tags: ['Node.js', 'Tailwind'],
    thumbnail: '/assets/project-chipshop-cart.png',
    thumbnailAlt:
      'Pixel-art retro storefront featuring a striped awning, glass front door, and display window',
    demoSummary:
      'Sample storefront engine showing optimistic cart updates, keyboard-friendly checkout steps, and high-contrast theming.',
    metrics: [
      { label: 'CART TTFB', value: '38 ms' },
      { label: 'CONTRAST', value: 'WCAG AA' },
      { label: 'FLOW', value: '3 steps' },
    ],
    architectureHighlights: [
      'Optimistic cart state synced with idempotent Node.js REST endpoints.',
      '9-slice stepped pixel borders preserve native focus-visible outlines.',
      'Server-side inventory checks guard against stale checkout quantities.',
    ],
    codeUrl: 'https://github.com/gbrlbchyd-dev?tab=repositories',
  },
  {
    id: 'pixelgrid-engine',
    number: '03',
    title: 'PIXELGRID ENGINE',
    category: 'webgl',
    year: '2025',
    description: '2D isometric tile map editor built for lightweight web games.',
    tags: ['WebGL', 'TypeScript'],
    thumbnail: '/assets/project-pixelgrid-engine.png',
    thumbnailAlt:
      'Pixel-art 2D isometric tile grid with patterned terrain tiles and a raised isometric cube block',
    demoSummary:
      'Isometric level editor supporting layered autotiling, JSON export, and collision mask toggling right in the browser.',
    metrics: [
      { label: 'TARGET', value: '60 FPS' },
      { label: 'BATCHING', value: 'Instanced' },
      { label: 'EXPORT', value: 'JSON' },
    ],
    architectureHighlights: [
      'Instanced WebGL sprite batching renders dense tile maps in one draw call.',
      '4-bit neighbor bitmask autotiler resolves edge transitions in O(1) time.',
      'Command-based undo/redo stack serializes compact diff snapshots.',
    ],
    codeUrl: 'https://github.com/gbrlbchyd-dev?tab=repositories',
  },
];

export const QUEST_LOG: QuestEntry[] = [
  {
    id: 'pixelforge-labs',
    period: '2023 – Present',
    role: 'Senior UI & Design Systems Engineer',
    organization: 'PixelForge Labs',
    location: 'Remote',
    summary:
      'Built and maintained a shared React + TypeScript component library used across product teams, reducing duplicated UI code and standardizing keyboard accessibility.',
    stack: ['TypeScript', 'React', 'Design Systems', 'A11y'],
    status: 'CURRENT',
  },
  {
    id: 'retrocloud-commerce',
    period: '2020 – 2023',
    role: 'Full-Stack Engineer',
    organization: 'RetroCloud Commerce',
    location: 'Manila, PH',
    summary:
      'Owned checkout API endpoints in Node.js and PostgreSQL alongside responsive storefront flows, improving reliability and mobile form usability.',
    stack: ['Node.js', 'PostgreSQL', 'Tailwind', 'REST'],
    status: 'PREV',
  },
  {
    id: 'indiebyte-studio',
    period: '2018 – 2020',
    role: 'Frontend Engineer',
    organization: 'IndieByte Studio',
    location: 'Manila, PH',
    summary:
      'Shipped browser-based creative tools using Canvas, WebGL, and Web Audio APIs with a focus on low bundle weight and smooth frame pacing.',
    stack: ['WebGL', 'WebAudio', 'Canvas', 'Vite'],
    status: 'PREV',
  },
];

// Replace with your exact school / degree / dates from LinkedIn Education
export const EDUCATION: EducationEntry[] = [
  {
    id: 'primary-school',
    school: 'Replace With Your School / University',
    degree: 'Replace With Your Degree / Program',
    fieldOfStudy: 'Field of Study',
    period: '20XX – 20XX',
    location: 'Philippines',
    honors: 'Replace with honors, Latin honors, or thesis topic (optional).',
    activities: 'Organizations, clubs, or leadership roles (optional).',
    highlights: ['Relevant Coursework', 'Capstone / Thesis'],
  },
];

export const CAPABILITY_TIERS: CapabilityTier[] = [
  {
    id: 'core',
    tier: 'CORE',
    domains: ['React & TypeScript', 'Accessible UI (WCAG)', 'Design Systems'],
  },
  {
    id: 'proficient',
    tier: 'PROFICIENT',
    domains: ['Node.js REST APIs', 'PostgreSQL', 'Tailwind CSS & Vite'],
  },
  {
    id: 'familiar',
    tier: 'FAMILIAR',
    domains: ['WebGL / Canvas', 'Web Audio API', 'CI/CD & Cloud'],
  },
];

export const TECH_STACK: TechStackItem[] = [
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'HTML', icon: 'html' },
  { name: 'CSS', icon: 'css' },
  { name: 'Git', icon: 'git' },
  { name: 'Electron.js', icon: 'electron' },
];

export const EQUIPPED_TECH: string[] = TECH_STACK.map((item) => item.name);

export const AI_TOOLS: AiToolEntry[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    provider: 'OpenAI',
    role: 'IDEATION & DEBUG',
    description:
      'Used for brainstorming system architecture, tracing tricky edge cases, and drafting clear technical documentation.',
    workflows: ['Debugging', 'System Design', 'Docs'],
  },
  {
    id: 'claude',
    name: 'Claude',
    provider: 'Anthropic',
    role: 'CODE & REFACTOR',
    description:
      'Used for careful code reviews, TypeScript refactoring, accessibility audits, and reasoning through complex UI logic.',
    workflows: ['Refactoring', 'Code Review', 'TypeScript'],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    provider: 'Google',
    role: 'RESEARCH & UI',
    description:
      'Used for fast technical research, exploring UI/UX layout concepts, and validating security and web standards.',
    workflows: ['Research', 'UI/UX', 'Security Checks'],
  },
];

export function getResumeFilename(): string {
  const slug = PROFILE.name
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  return `${slug || 'Developer'}_Resume.txt`;
}

export function formatResumeText(): string {
  const experienceLines = QUEST_LOG.map(
    (entry) =>
      `${entry.role} @ ${entry.organization} (${entry.period})\n  ${entry.summary}\n  Stack: ${entry.stack.join(', ')}`,
  ).join('\n\n');

  const educationLines = EDUCATION.map((edu) => {
    const degreeLine = edu.fieldOfStudy
      ? `${edu.degree} · ${edu.fieldOfStudy}`
      : edu.degree;
    const extras = [
      edu.location ? `Location: ${edu.location}` : null,
      edu.honors ? `Honors: ${edu.honors}` : null,
      edu.activities ? `Activities: ${edu.activities}` : null,
    ]
      .filter(Boolean)
      .join(' | ');
    return `${edu.school} (${edu.period})\n  ${degreeLine}${extras ? `\n  ${extras}` : ''}`;
  }).join('\n\n');

  const certLines = CERTIFICATIONS.map((c) => {
    const meta = [
      c.kind === 'certification' ? 'Certification' : 'Training',
      `Issued ${c.issued}`,
      c.expires ? `Expires ${c.expires}` : null,
      c.duration ? c.duration : null,
      c.credentialId ? `ID: ${c.credentialId}` : null,
    ]
      .filter(Boolean)
      .join(' | ');
    const linkLine = c.credentialUrl ? `\n  Verify: ${c.credentialUrl}` : '';
    return `- ${c.title} — ${c.issuer} (${meta})${linkLine}`;
  }).join('\n');

  const projectLines = PROJECTS.map(
    (p) =>
      `${p.number} / ${p.title} (${p.year}) — ${p.description}\n  Repo: ${p.codeUrl}`,
  ).join('\n\n');

  const tierLines = CAPABILITY_TIERS.map(
    (t) => `- ${t.tier}: ${t.domains.join(', ')}`,
  ).join('\n');

  const aiToolLines = AI_TOOLS.map(
    (t) => `- ${t.name} (${t.provider}): ${t.role} — ${t.workflows.join(', ')}`,
  ).join('\n');

  return [
    `${PROFILE.name} — ${PROFILE.title}`,
    `${PROFILE.location} | ${SOCIAL_LINKS.email}`,
    `LinkedIn: ${LINKEDIN_PROFILE.url}`,
    `GitHub: ${SOCIAL_LINKS.githubUrl}`,
    '============================================================',
    '',
    'SUMMARY',
    PROFILE.bio,
    '',
    'EXPERIENCE',
    experienceLines,
    '',
    'EDUCATION',
    educationLines,
    '',
    'CERTIFICATIONS & TRAINING',
    certLines,
    '',
    'SELECTED PROJECTS',
    projectLines,
    '',
    'CAPABILITIES',
    tierLines,
    '',
    'TOOLKIT',
    EQUIPPED_TECH.join(', '),
    '',
    'AI TOOLS',
    aiToolLines,
  ].join('\n');
}
