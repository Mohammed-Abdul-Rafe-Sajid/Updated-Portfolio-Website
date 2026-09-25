// Content interfaces supporting editorial research portfolio structure

export interface Profile {
  name: string;
  identityLine: string;
  researchFocusLine: string;
  location: string;
  currentEducation: string;
  currentRole: string;
  email: string;
  cvFileUrl: string;
}

export interface PublicationLinks {
  paper: string | null;
  code?: string | null;
  doi?: string | null;
  pdf?: string | null;
  scholar?: string | null;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  status: 'Accepted' | 'Published';
  venueStatus: string;
  researchArea: string;
  statusFraming?: string;
  researchQuestion?: string;
  problemExplanation?: string;
  methodology?: string;
  keyResult?: string;
  interpretation?: string;
  limitations?: string[];
  contribution?: string;
  links: PublicationLinks;
  diagramType?: 'tracer' | 'alzheimers' | 'generic';
}

export interface ResearchThemeGraph {
  [theme: string]: string[];
}

export interface Experience {
  id: string;
  role: string;
  org: string;
  location: string;
  dates: string;
  description: string;
  image?: string;
  featuredOnHomepage?: boolean;
  link?: string;
}

export interface Education {
  id: string;
  institution: string;
  location?: string;
  program: string;
  dates: string;
  detail: string;
  gpa?: string;
  image?: string;
}

export interface ProjectLinks {
  demo: string | null;
  code: string | null;
  caseStudy?: string | null;
}

export interface Project {
  id: string;
  title: string;
  stack: string[];
  description: string;
  highlights?: string[];
  links: ProjectLinks;
  diagramType?: 'multi-agent' | 'generic';
}

export interface LeadershipEntry {
  id: string;
  role: string;
  org: string;
  dates: string;
  description: string;
  achievements?: string[];
  image?: string;
  link?: string;
}

export interface AwardEntry {
  id: string;
  title: string;
  category: 'academic' | 'mun';
  org: string;
  date: string;
  description: string;
  image?: string;
  isPlaceholder?: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  verifyUrl?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
  category?: 'academic' | 'code' | 'social';
}
