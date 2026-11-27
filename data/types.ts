export type ProjectStatus = "Planned" | "In progress" | "Completed";

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  cover: string;
  screenshots: string[];
  stack: string[];
  github: string | null;
  live: string | null;
  status: ProjectStatus;
  year: string;
  features: string[];
  challenges: ProjectChallenge[];
  role: string;
  featured: boolean;
  isPlaceholder?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verificationUrl: string;
  image: string;
  category: string;
  type: "Certificate" | "Award" | "Achievement";
  description: string;
  isSample?: boolean;
}

export interface SkillItem {
  name: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  icon: "frontend" | "backend" | "programming" | "tools";
  skills: SkillItem[];
}

export interface EducationRecord {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export interface ResearchInterest {
  title: string;
  description: string;
}

export interface ResearchProject {
  title: string;
  description: string;
  status: "Ongoing" | "Planned" | "Completed";
  tags: string[];
}

export interface Publication {
  title: string;
  venue: string;
  year: string;
  status: "Published" | "Preprint" | "Forthcoming";
  url?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  createdAt: string;
}
