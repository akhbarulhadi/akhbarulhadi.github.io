import rawCv from './cv.json';

export interface Profile {
  name: string;
  role: string;
  summary: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  category: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  installCommand?: string;
  image?: string;
  frameUrl?: string;
  links: ProjectLink[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface EducationInfo {
  institution: string;
  degree: string;
  period: string;
  honor: string;
  finalProject: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  url: string;
}

export interface PortfolioData {
  profile: Profile;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationInfo;
  certifications: CertificationItem[];
}

export type ClientProjectItem = Omit<ProjectItem, 'subtitle' | 'image' | 'frameUrl'>;

export interface ClientPortfolioPayload {
  profile: Pick<Profile, 'name' | 'role' | 'email' | 'linkedinUrl' | 'githubUrl'>;
  projects: ClientProjectItem[];
  skills: SkillGroup[];
  whoamiLocation: string;
  primaryInstallCommand?: string;
}

export const portfolio: PortfolioData = rawCv;

export const primaryOssProject = portfolio.projects.find((p) => Boolean(p.installCommand));

export const pypiUrl = primaryOssProject?.links.find((l) => l.label === 'PyPI')?.url;

export function getClientPayload(): ClientPortfolioPayload {
  const { name, role, email, linkedinUrl, githubUrl, location } = portfolio.profile;
  return {
    profile: { name, role, email, linkedinUrl, githubUrl },
    projects: portfolio.projects.map(({ subtitle: _s, image: _i, frameUrl: _f, ...rest }) => rest),
    skills: portfolio.skills,
    whoamiLocation: `${location} · ${portfolio.education.institution}`,
    primaryInstallCommand: primaryOssProject?.installCommand,
  };
}
