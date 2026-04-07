export type ProjectCategory = string;
export type LinkKind = "github" | "demo" | "pdf" | "download" | "external";

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface PrimaryAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  download?: boolean;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroPanel {
  label: string;
  value: string;
}

export interface EducationSummary {
  school: string;
  degree: string;
  timeline: string;
  note: string;
}

export interface SocialLink {
  label: string;
  value: string;
  href?: string;
}

export interface SiteContent {
  siteUrl?: string;
  initials: string;
  name: string;
  role: string;
  tagline: string;
  summary: string;
  location?: string;
  availability?: string;
  email: string;
  phone?: string;
  resumeHref?: string;
  navigation: NavItem[];
  heroActions: PrimaryAction[];
  heroStats: HeroStat[];
  heroPanels: HeroPanel[];
  focusAreas: string[];
  aboutParagraphs: string[];
  designPrinciples: string[];
  education: EducationSummary;
  quickFacts: HeroPanel[];
  socialLinks: SocialLink[];
  contactTitle: string;
  contactBody: string;
  contactFocus: string[];
  footerNote: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: LinkKind;
  download?: boolean;
}

export interface Project {
  title: string;
  category?: ProjectCategory;
  year?: string;
  summary?: string;
  highlights?: string[];
  stack?: string[];
  mediaHref?: string;
  mediaType?: "image" | "pdf";
  mediaAlt?: string;
  links?: ProjectLink[];
}

export interface DocumentItem {
  title: string;
  description: string;
  typeLabel: string;
  updated: string;
  href: string;
  kind: Extract<LinkKind, "pdf" | "download">;
  download?: boolean;
}
