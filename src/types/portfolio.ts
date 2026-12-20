export type SoundEffectType = 'hover' | 'click' | 'success';

export type HardwareTheme =
  | 'blueprint'
  | 'cyanotype'
  | 'pocket'
  | 'navy'
  | 'amber'
  | 'dmg';

export type SecretId = 'konami' | 'terminal' | 'ctf';

export interface SecretToastState {
  id: SecretId;
  message: string;
  count: number;
  total: number;
}

export type ProjectCategory = 'all' | 'frontend' | 'systems' | 'webgl';

export type CredentialKind = 'certification' | 'training';

export type CredentialFilter = 'all' | CredentialKind;

export type NavSectionId =
  | 'home'
  | 'projects'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'about'
  | 'contact';

export type TechIconId =
  | 'typescript'
  | 'react'
  | 'nodejs'
  | 'postgresql'
  | 'html'
  | 'css'
  | 'git'
  | 'electron';

export type AiToolIconId = 'chatgpt' | 'claude' | 'gemini';

export interface TechStackItem {
  name: string;
  icon: TechIconId;
}

export interface AiToolEntry {
  id: AiToolIconId;
  name: string;
  provider: string;
  role: string;
  description: string;
  workflows: string[];
}

export interface RetroContextValue {
  soundEnabled: boolean;
  bgmEnabled: boolean;
  crtEnabled: boolean;
  theme: HardwareTheme;
  availableThemes: HardwareTheme[];
  dmgUnlocked: boolean;
  discoveredSecrets: SecretId[];
  secretToast: SecretToastState | null;
  prefersReducedMotion: boolean;
  toggleSound: () => void;
  toggleBgm: () => void;
  toggleCrt: () => void;
  cycleTheme: () => void;
  setTheme: (theme: HardwareTheme) => void;
  unlockSecret: (id: SecretId, customMessage?: string) => void;
  dismissSecretToast: () => void;
  playBlip: (type: SoundEffectType) => void;
}

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: `#${NavSectionId}`;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  description: string;
  tags: string[];
  thumbnail: string;
  thumbnailAlt: string;
  demoSummary: string;
  metrics: ProjectMetric[];
  architectureHighlights: string[];
  codeUrl: string;
  liveUrl?: string;
  thumbnailIsPhoto?: boolean;
}

export interface QuestEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location?: string;
  summary: string;
  stack: string[];
  status: 'CURRENT' | 'PREV';
}

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy?: string;
  period: string;
  location?: string;
  honors?: string;
  activities?: string;
  highlights?: string[];
}

export interface CredentialEntry {
  id: string;
  kind: CredentialKind;
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  credentialUrl?: string;
  duration?: string;
  skills: string[];
  imageSrc?: string;
  imageAlt?: string;
}

export interface CapabilityTier {
  id: string;
  tier: 'CORE' | 'PROFICIENT' | 'FAMILIAR';
  domains: string[];
}

export interface LinkedInProfile {
  displayName: string;
  headline: string;
  location: string;
  education?: string;
  handle: string;
  url: string;
  availability: string;
  about: string;
  openTo: string[];
}

export interface SocialLinks {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  timezone: string;
  responseNote: string;
}

export interface DeveloperProfile {
  name: string;
  handle: string;
  title: string;
  statusBadge: string;
  location: string;
  bio: string;
  avatarSrc: string;
  avatarAlt: string;
  avatarIsPhoto?: boolean;
}
