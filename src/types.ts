/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TechnicalSection {
  title: string;
  points: string[];
}

export interface ProjectRecognition {
  headline: string;
  badgeText: string;
  subBadgeText: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  domainTag: string;
  highlightNote?: string;
  compactFeatured?: boolean;
  recognition?: ProjectRecognition;
  image: string;
  overview: string;
  problemStatement?: string;
  objective?: string;
  solutionDeveloped?: string;
  technicalImplementation?: TechnicalSection[];
  myContribution?: string;
  workflowSteps?: string[];
  keyFeatures?: string[];
  contributions: string[];
  tech: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  accentVariant: "analytics" | "vision-iot" | "nutrition";
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ResponsibilityGroup {
  id: string;
  title: string;
  points: string[];
}

export interface PlatformModule {
  code: string;
  title: string;
  description: string;
}

export interface TechStackGroup {
  label: string;
  items: string[];
}

export interface ExperienceEntry {
  organization: string;
  role: string;
  period?: string;
  productName?: string;
  description: string;
  aboutApplication?: string[];
  roleOverviewPoints?: string[];
  responsibilities: string[];
  responsibilityGroups?: ResponsibilityGroup[];
  modules?: PlatformModule[];
  techStack?: string[];
  techStackGroups?: TechStackGroup[];
  professionalLearning?: string[];
  category: "internship" | "leadership";
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  credentialUrl?: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
  retryQuery?: string;
}
