import projectsJson from '@/data/projects.json';

export const PROJECT_DOMAINS = [
  'Fintech',
  'Logistics',
  'DevTools',
  '3D / WebGL',
  'Commerce',
  'Platform',
] as const;

export type ProjectDomain = (typeof PROJECT_DOMAINS)[number];

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectWorkflowStep {
  step: string;
  detail: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  domain: ProjectDomain;
  tagline: string;
  description: string;
  role: string;
  metrics: ProjectMetric[];
  workflow: ProjectWorkflowStep[];
  features: string[];
  impact?: string;
  tags: string[];
  image: string;
  blurDataURL?: string;
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  highlight?: string;
}

export const PROJECTS: Project[] = projectsJson as Project[];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
