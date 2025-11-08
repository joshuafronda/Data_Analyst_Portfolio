
import React from 'react';

export interface NavLink {
  href: string;
  label: string;
}

export interface QuickFact {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  text: string;
}

export interface Skill {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  image: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  date: string;
  description: string[];
  logo: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface Stat {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  value: number;
  label: string;
  suffix?: string;
}
