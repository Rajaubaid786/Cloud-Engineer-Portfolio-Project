export type DesignSystemId =
  | 'mongodb'
  | 'claude'
  | 'airbnb'
  | 'airtable'
  | 'pinterest'
  | 'linear';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'resume'
  | 'journey'
  | 'blog'
  | 'terminal'
  | 'infrastructure'
  | 'design-system'
  | 'contact';

export interface DesignSystemMeta {
  id: DesignSystemId;
  name: string;
  inspiredBy: string;
  mode: 'dark' | 'light';
  tagline: string;
  fonts: {
    display: string;
    body: string;
    mono: string;
  };
  swatches: {
    canvas: string;
    surface: string;
    accent: string;
    ink: string;
  };
  radiusLabel: string;
}

export interface ProfileData {
  fullName: string;
  brandWordmark: string;
  roleTitle: string;
  headline: string;
  heroTitle: string;
  heroSubtitle: string;
  location: string;
  availability: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  connectionsLabel: string;
  education: {
    institution: string;
    location: string;
    focus: string;
    status: string;
  };
  aboutParagraphs: string[];
  philosophy: string;
  heroImage: string;
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  startingPrice: string;
  visible: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
  visible: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: 'earned' | 'in-progress';
  issuedDate: string;
  credentialId: string;
  credentialUrl: string;
  description: string;
  skills: string[];
  visible: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  date: string;
  stack: string[];
  architecture: string;
  decisions: string[];
  outcome: string;
  codeSnippetTitle: string;
  codeSnippet: string;
  repoUrl: string;
  liveUrl: string;
  image: string;
  featured: boolean;
  isPlaceholder: boolean;
  visible: boolean;
}

export interface BlogSection {
  heading: string;
  body: string;
  code?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  series: string;
  date: string;
  readTime: string;
  summary: string;
  topics: string[];
  sections: BlogSection[];
  isPlaceholder: boolean;
  visible: boolean;
}

export interface JourneyEntry {
  id: string;
  date: string;
  version: string;
  category: 'Milestone' | 'Certification' | 'Architecture' | 'Release';
  title: string;
  summary: string;
  highlights: string[];
  isPlaceholder: boolean;
  visible: boolean;
}

export interface InfraLayer {
  id: string;
  tier: string;
  name: string;
  provider: string;
  purpose: string;
  specs: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company: string;
  roleType: string;
  budget?: string;
  timeline?: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PageVisibility {
  about: boolean;
  services: boolean;
  portfolio: boolean;
  resume: boolean;
  journey: boolean;
  blog: boolean;
  terminal: boolean;
  infrastructure: boolean;
  designSystem: boolean;
  contact: boolean;
}

export interface HomeSectionVisibility {
  hero: boolean;
  highlights: boolean;
  services: boolean;
  featuredProjects: boolean;
  skills: boolean;
  latestPosts: boolean;
  certifications: boolean;
  cta: boolean;
}

export interface SiteConfig {
  schemaVersion: number;
  activeTheme: DesignSystemId;
  adminPasswordHash: string;
  visibility: {
    pages: PageVisibility;
    homeSections: HomeSectionVisibility;
  };
  profile: ProfileData;
  services: ServiceItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  posts: BlogPost[];
  journey: JourneyEntry[];
  infrastructure: InfraLayer[];
  messages: ContactMessage[];
}
