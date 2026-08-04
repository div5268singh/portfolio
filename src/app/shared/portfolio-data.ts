export interface SectionItem {
  title: string;
  subtitle?: string;
  period?: string;
  bullets?: string[];
  details?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PersonalInfo {
  name: string;
  headline: string;
  location: string;
  phoneParts: string[];
  emailParts: string[];
  summary: string;
  yearsExperience: string;
  focusTagline: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  skills: SkillGroup[];
  experience: SectionItem[];
  projects: SectionItem[];
  education: string[];
  certifications: string[];
  languages: string[];
}
