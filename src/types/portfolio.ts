export type SkillCategory =
  | 'All'
  | 'Data & BI'
  | 'Machine Learning'
  | 'GenAI & RAG'
  | 'Backend & Data Eng';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  summary: string;
  group: string;
}

export interface ExperienceItem {
  index: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  responsibilities: string[];
  tools: string[];
  tiltDeg: number;
  align: 'left' | 'right';
}

export type ProjectFilter = 'All' | 'Featured' | 'GenAI & ML' | 'Analytics & BI';

export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterGroups: Exclude<ProjectFilter, 'All'>[];
  featured: boolean;
  status: 'Completed' | 'In Development' | 'Case Study';
  artworkType:
    | 'cybersecurity'
    | 'vault'
    | 'automotive'
    | 'churn'
    | 'resume'
    | 'sales'
    | 'banking';
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  metrics?: ProjectMetric[];
  stack: string[];
  architectureNote?: string;
  githubUrl?: string;
  githubLabel?: string;
}

export interface ReelHighlight {
  id: number;
  label: string;
  text: string;
  startTime: number;
  endTime: number;
}
