export type ProjectCategory = 'all' | 'ai' | 'desktop' | 'saas' | 'backend' | 'cli';

export interface CaseStudy {
  problem: string;
  solution: string;
  result: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  categoryLabel: string;
  iconLetter: string;
  iconGradient: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  gallery?: string[];
  appLogo?: string;
  webLink?: string | null;
  playStoreLink?: string | null;
  regionLinks?: { label: string; url: string }[];
  orderType: string;
  caseStudy?: CaseStudy;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  color: string;
  iconBg: string;
  description: string;
  capabilities: string[];
}

export interface LifecycleStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export interface TeamMemberRole {
  role: string;
  focus: string;
  description: string;
}

export interface EngagementPackage {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  appType?: string;
  scopes: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
