export type SectionId = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

export type ProjectCategory = 'Completed Project' | 'Future Plans';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  timeframe: string;
  organization?: string;
  certificateId?: string;
  hasCipherDemo?: boolean;
  createdAt: string;
}

export interface CreateProjectPayload {
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  timeframe: string;
  organization: string;
}
