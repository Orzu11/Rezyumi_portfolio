export interface NavLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  num: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Project {
  num: string;
  year: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Language {
  name: string;
  level: string;
  percentage: number;
}

export interface ContactItem {
  icon: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}
