export type SocialKind = 'github' | 'linkedin' | 'email';

export interface Profile {
  readonly name: string;
  readonly role: string;
  readonly location: string;
  readonly email: string;
  readonly introduction: string;
  readonly resumeUrl: string;
  readonly profileImageUrl: string;
}

export interface SocialLink {
  readonly label: string;
  readonly url: string;
  readonly kind: SocialKind;
}

export interface TimelineItem {
  readonly label: string;
  readonly title: string;
  // readonly description: string;
}

export interface SkillCategory {
  readonly title: string;
  readonly summary: string;
  readonly skills: readonly string[];
}

export interface Experience {
  readonly company: string;
  readonly position: string;
  readonly duration: string;
  readonly responsibilities: readonly string[];
  readonly technologies: readonly string[];
}

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly screenshotUrl: string;
  readonly githubUrl: string;
  readonly liveUrl: string;
  readonly techStack: readonly string[];
  readonly architectureHighlights: readonly string[];
  readonly overview: string;
  readonly problem: string;
  readonly solution: string;
  readonly features: readonly string[];
  readonly challenges: readonly string[];
  readonly lessons: readonly string[];
  readonly apiNotes: readonly string[];
  readonly databaseNotes: readonly string[];
  readonly gallery: readonly string[];
}

export interface Certification {
  readonly title: string;
  readonly Issuer: string;
  readonly year: string;
  readonly credentialUrl: string;
}
export interface SkillCategory {
  readonly title: string;
  readonly summary: string;
  readonly skills: readonly string[];
  readonly featured?: boolean;
}
