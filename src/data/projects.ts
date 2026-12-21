import type {
  AiToolEntry,
  CredentialEntry,
  CredentialTab,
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
  'cyanotype',
  'pocket',
  'navy',
  'amber',
];

export const SECRET_THEME: HardwareTheme = 'dmg';

export const THEME_LABELS: Record<HardwareTheme, string> = {
  blueprint: 'ICE',
  cyanotype: 'CYANO',
  pocket: 'POCKET',
  navy: 'NAVY',
  amber: 'AMBER',
  dmg: 'DMG',
};

export const THEME_CANVAS_COLORS: Record<HardwareTheme, string> = {
  blueprint: '#E4EDF4',
  cyanotype: '#0A366C',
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
// Optional: drop a licensed / royalty-free .mp3 / .ogg / .wav into public/assets/audio/
// and set '/assets/audio/your-track.mp3' to override the built-in cozy chiptune loop.
export const BGM_SRC: string = '/assets/audio/littleroot-town.mp3';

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

export const CREDENTIAL_TABS: { id: CredentialTab; label: string }[] = [
  { id: 'certificates', label: 'CERTIFICATES' },
  { id: 'badges', label: 'BADGES' },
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
  bio: "Hello, I'm Gabriel! A Fourth-Year student who pursue Bachelor's degree in Information Systems specialized in System & Network Security. A hungry-learner and adaptable to fast-paced changes in technological landscape, utilizing my technical skills to cater software solutions to solve real-world problems. Focusing on UI/UX Designing, Software & Web Development, Cybersecurity and CI/CD Workflows. Good Luck for finding 3 hidden easter eggs XD GLHF!",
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
  education:
    'Dalubhasaan ng Lungsod ng San Pablo · BS Information Systems (Major in System and Network Security)',
  handle: 'in/gabriel-bichayda-686878452',
  url: SOCIAL_LINKS.linkedinUrl,
  availability: 'Open to full-time & contract roles',
  about:
    "Fourth-year BS Information Systems student majoring in System & Network Security, focused on UI/UX design, software & web development, cybersecurity, and CI/CD workflows.",
  openTo: ['Frontend Engineering', 'Full-Stack', 'Design Systems'],
};

// Real certifications & trainings stored in public/assets/certs/
export const CERTIFICATIONS: CredentialEntry[] = [
  {
    id: 'skillfront-iso-27001',
    kind: 'certification',
    title: 'ISO/IEC 27001:2022 Information Security Associate™',
    issuer: 'SkillFront',
    issued: 'Dec 2026',
    credentialId: '78313292461447',
    credentialUrl: 'https://www.skillfront.com/Badges/78313292461447',
    skills: ['ISO 27001', 'Information Security', 'ISMS'],
    imageSrc: '/assets/certs/skillfront-iso-27001.jpg',
    imageAlt:
      'SkillFront ISO/IEC 27001:2022 Information Security Associate certificate awarded to Gabriel Bichayda on 09 December 2026',
  },
  {
    id: 'skillfront-iso-20000',
    kind: 'certification',
    title: 'ISO/IEC 20000 IT Service Management Associate™',
    issuer: 'SkillFront',
    issued: 'Dec 2026',
    credentialId: '06828426086663',
    credentialUrl: 'https://www.skillfront.com/Badges/06828426086663',
    skills: ['ISO 20000', 'ITSM', 'Service Management'],
    imageSrc: '/assets/certs/skillfront-iso-20000.jpg',
    imageAlt:
      'SkillFront ISO/IEC 20000 IT Service Management Associate certificate awarded to Gabriel Bichayda on 09 December 2026',
  },
  {
    id: 'apollo-graphql-associate',
    kind: 'certification',
    title: 'Graph Developer - Associate',
    issuer: 'Apollo GraphQL',
    issued: 'Dec 2026',
    expires: 'No expiration',
    credentialId: '1f2d715a-1af0-4292-a86d-b79316b03395',
    credentialUrl:
      'https://www.apollographql.com/tutorials/certifications/1f2d715a-1af0-4292-a86d-b79316b03395',
    skills: ['GraphQL', 'Apollo Server', 'Apollo Client'],
    imageSrc: '/assets/certs/apollo-graphql-associate.jpg',
    imageAlt:
      'Apollo Certified Graph Developer - Associate landscape certificate and badge awarded to Gabriel Bichayda on 12/9/2026',
  },
  {
    id: 'neo4j-graph-data-science',
    kind: 'certification',
    title: 'Neo4j Graph Data Science Certification',
    issuer: 'Neo4j GraphAcademy',
    issued: 'Dec 2026',
    credentialId: 'd693a102-a6ef-4553-9f3a-7412b962dcfd',
    credentialUrl:
      'https://graphacademy.neo4j.com/c/d693a102-a6ef-4553-9f3a-7412b962dcfd',
    skills: ['Neo4j', 'Graph Databases', 'Data Science'],
    imageSrc: '/assets/certs/neo4j-graph-data-science.jpg',
    imageAlt:
      'Neo4j GraphAcademy Graph Data Science Certification awarded to Gabriel Bichayda on December 9, 2026',
  },
  {
    id: 'neo4j-generative-ai',
    kind: 'certification',
    title: 'Neo4j & Generative AI Certification',
    issuer: 'Neo4j GraphAcademy',
    issued: 'Dec 2026',
    credentialId: 'f66af2b9-ff9a-4b00-900e-91597ee210d9',
    credentialUrl:
      'https://graphacademy.neo4j.com/c/f66af2b9-ff9a-4b00-900e-91597ee210d9',
    skills: ['Neo4j', 'Generative AI', 'GraphRAG'],
    imageSrc: '/assets/certs/neo4j-generative-ai.jpg',
    imageAlt:
      'Neo4j GraphAcademy Neo4j & Generative AI Certification awarded to Gabriel Bichayda on December 9, 2026',
  },
  {
    id: 'apisec-owasp-api-top-10',
    kind: 'certification',
    title: 'OWASP API Security Top 10',
    issuer: 'APIsec University',
    issued: 'Dec 2026',
    duration: '2 hrs',
    credentialId: '5f2b4d32-6b0d-4ee9-a4a7-b3b743b4d257',
    credentialUrl:
      'https://www.credly.com/badges/5f2b4d32-6b0d-4ee9-a4a7-b3b743b4d257',
    skills: ['API Security', 'OWASP Top 10', 'AppSec'],
    imageSrc: '/assets/certs/apisec-owasp-api-top-10.jpg',
    imageAlt:
      'APIsec University OWASP API Security Top 10 certificate of completion awarded to Gabriel Bichayda on Dec 09, 2026',
  },
  {
    id: 'dict-ai-scalable-startups',
    kind: 'training',
    title: 'Frontier Tech Trends: AI for Scalable Startups Webinar',
    issuer: 'DICT',
    issued: '17 Dec 2026',
    credentialUrl: '',
    skills: ['AI Trends', 'Startups', 'ICT'],
    imageSrc: '/assets/certs/dict-ai-scalable-startups.jpg',
    imageAlt:
      'DICT Certificate of Attendance for Frontier Tech Trends: AI for Scalable Startups Webinar awarded to Gabriel V. Bichayda on 17 December 2026',
  },
  {
    id: 'dict-ai-it-bpm',
    kind: 'training',
    title: 'Frontier Tech Trends: AI for IT-BPM Webinar',
    issuer: 'DICT',
    issued: '11 Dec 2026',
    credentialUrl: '',
    skills: ['AI Trends', 'IT-BPM', 'Digital Transformation'],
    imageSrc: '/assets/certs/dict-ai-it-bpm.jpg',
    imageAlt:
      'DICT Certificate of Attendance for Frontier Tech Trends: AI for IT-BPM Webinar awarded to Gabriel V. Bichayda on 11 December 2026',
  },
  {
    id: 'qualys-vmdr',
    kind: 'training',
    title: 'Vulnerability Management Detection and Response',
    issuer: 'Qualys',
    issued: 'Dec 2026',
    duration: '5 hrs',
    credentialUrl: '',
    skills: ['VMDR', 'Vulnerability Management', 'Cybersecurity'],
    imageSrc: '/assets/certs/qualys-vmdr.jpg',
    imageAlt:
      'Qualys Certificate of Completion for Vulnerability Management Detection and Response awarded to Gabriel Bichayda on 12/9/2026',
  },
  {
    id: 'splunk-cybersecurity-awareness',
    kind: 'training',
    title: 'Introduction to Cybersecurity Awareness (eLearning)',
    issuer: 'Splunk',
    issued: 'Dec 2026',
    duration: '1 hr',
    credentialUrl: '',
    skills: ['Cybersecurity Awareness', 'InfoSec', 'Security Basics'],
    imageSrc: '/assets/certs/splunk-cybersecurity-awareness.jpg',
    imageAlt:
      'Splunk Certificate of Completion for Introduction to Cybersecurity Awareness eLearning awarded to Gabriel Bichayda on 09-DEC-2026',
  },
  {
    id: 'udemy-mastering-c-cpp',
    kind: 'training',
    title: 'Mastering C & C++ Programming: From Fundamentals to Advanced',
    issuer: 'Udemy',
    issued: 'Oct 2024',
    duration: '4 hrs',
    credentialId: 'UC-291231e2-6f53-41e6-b4d4-b476dff5b367',
    credentialUrl:
      'https://www.udemy.com/certificate/UC-291231e2-6f53-41e6-b4d4-b476dff5b367/',
    skills: ['C', 'C++', 'Programming Fundamentals'],
    imageSrc: '/assets/certs/udemy-mastering-c-cpp.jpg',
    imageAlt:
      'Udemy Certificate of Completion for Mastering C & C++ Programming: From Fundamentals to Advanced issued Oct 23, 2024 (4 total hours)',
  },
  {
    id: 'dlsp-beyond-coding-systems-mindset',
    kind: 'training',
    title:
      'Beyond Coding: Developing the Systems Mindset of a Global IT Professional',
    issuer: 'Dalubhasaan ng Lungsod ng San Pablo (CILA)',
    issued: '23 Sep 2026',
    credentialUrl: '',
    skills: ['Systems Mindset', 'IT Professionalism', 'Webinar'],
    imageSrc: '/assets/certs/dlsp-beyond-coding-systems-mindset.jpg',
    imageAlt:
      'Dalubhasaan ng Lungsod ng San Pablo CILA Certificate of Participation awarded to Gabriel V. Bichayda for Beyond Coding: Developing the Systems Mindset of a Global IT Professional on 23 September 2026',
  },
  {
    id: 'plsp-ethical-hacking-data-security',
    kind: 'training',
    title: 'Ethical Hacking and Data Security',
    issuer: 'Information Systems Club · PLSP',
    issued: '17 Apr 2026',
    credentialUrl: '',
    skills: ['Ethical Hacking', 'Data Security', 'Cybersecurity'],
    imageSrc: '/assets/certs/plsp-ethical-hacking-data-security.jpg',
    imageAlt:
      'Information Systems Club PLSP Certificate of Appreciation awarded to Gabriel V. Bichayda for Ethical Hacking and Data Security seminar on 17 April 2026',
  },
  {
    id: 'plsp-data-analytics-accounting',
    kind: 'training',
    title: 'Data Analytics for Accounting and Business Decision Making',
    issuer: 'Information Systems Club · PLSP',
    issued: '20 Feb 2026',
    credentialUrl: '',
    skills: ['Data Analytics', 'Business Intelligence', 'Decision Making'],
    imageSrc: '/assets/certs/plsp-data-analytics-accounting.jpg',
    imageAlt:
      'Information Systems Club PLSP Certificate of Appreciation awarded to Gabriel V. Bichayda for Data Analytics for Accounting and Business Decision Making seminar on 20 February 2026',
  },
];

// Digital badges stored in public/assets/badges/ (1:1 PNG/WebP emblems).
// To add a new badge: save its image to public/assets/badges/<name>.png (or .webp)
// and append an object below. The grid, tab count, lightbox, terminal, and resume update automatically.
export const BADGES: CredentialEntry[] = [
  {
    id: 'google-cloud-gen-ai',
    kind: 'badge',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud',
    platform: 'Google Cloud Skills Boost',
    issued: 'Dec 2026',
    credentialId: '30260584',
    credentialUrl:
      'https://www.skills.google/public_profiles/382b30f1-a403-4e4c-9634-2f5e02f2f180/badges/30260584',
    skills: ['Generative AI', 'LLMs', 'Google Cloud'],
    imageSrc: '/assets/badges/google-cloud-gen-ai.png',
    imageAlt:
      'Google Cloud completion badge for Introduction to Generative AI',
  },
  {
    id: 'claude-ai-fluency',
    kind: 'badge',
    title: 'AI Fluency: Framework and foundations',
    issuer: 'Claude Academy',
    platform: 'Anthropic',
    issued: '13 Dec 2026',
    credentialId: '5055623db03775f6b065358f7c8fdb36',
    credentialUrl:
      'https://academy.claude.com/verify/5055623db03775f6b065358f7c8fdb36',
    skills: ['AI Fluency', 'Prompting', 'Responsible AI'],
    imageSrc: '/assets/badges/claude-ai-fluency.jpg',
    imageAlt:
      'Claude Academy course completion badge for AI Fluency: Framework and foundations presented to Gabriel Bichayda on December 13, 2026',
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
    id: 'plsp-project-manager',
    period: 'Nov 2025 – Present',
    role: 'Project Manager',
    organization: 'Dalubhasaan ng Lungsod ng San Pablo',
    location: 'Philippines',
    summary:
      'Capstone Project: Standalone Student Violation Monitoring System Using Two-Factor Authentication Algorithm With Descriptive Analytics For Marcelino Fule Memorial College',
    stack: [
      'Project Management',
      '2FA',
      'RBAC',
      'Descriptive Analytics',
      'P2P / LAN',
    ],
    status: 'CURRENT',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'plsp-bsis',
    school: 'Dalubhasaan ng Lungsod ng San Pablo',
    degree: 'BS Information Systems',
    fieldOfStudy: 'Major in System and Network Security',
    period: 'Sep 2023 – Present',
    location: 'San Pablo City, Laguna',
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

  const badgeLines = BADGES.map((b) => {
    const meta = [
      'Badge',
      b.platform && b.platform !== b.issuer ? b.platform : null,
      `Issued ${b.issued}`,
      b.expires ? `Expires ${b.expires}` : null,
      b.credentialId ? `ID: ${b.credentialId}` : null,
    ]
      .filter(Boolean)
      .join(' | ');
    const linkLine = b.credentialUrl ? `\n  Verify: ${b.credentialUrl}` : '';
    return `- ${b.title} — ${b.issuer} (${meta})${linkLine}`;
  }).join('\n');

  const projectLines = PROJECTS.map(
    (p) =>
      `${p.number} / ${p.title} (${p.year}) — ${p.description}\n  Repo: ${p.codeUrl}`,
  ).join('\n\n');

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
    ...(BADGES.length > 0 ? ['', 'DIGITAL BADGES', badgeLines] : []),
    '',
    'SELECTED PROJECTS',
    projectLines,
    '',
    'TOOLKIT',
    EQUIPPED_TECH.join(', '),
    '',
    'AI TOOLS',
    aiToolLines,
  ].join('\n');
}
