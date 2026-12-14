export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  isPlaceholderLink: boolean;
}

export interface ContactConfig {
  discordUsername: string;
  discordUserId: string;
  githubUrl: string;
  githubLabel: string;
  email: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    organization: string;
    mainExpertise: string;
    professions: string[];
    heroTagline: string;
    aboutText: string;
  };
  experience: {
    position: string;
    organization: string;
    period: string;
    description: string;
    focusAreas: string[];
  };
  expertise: ExpertiseItem[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  contact: ContactConfig;
}
