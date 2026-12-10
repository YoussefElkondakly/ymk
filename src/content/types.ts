/**
 * Content model for the portfolio.
 *
 * All professional content lives in src/content/*.ts and is typed here, so the
 * presentation components never hard-code facts. Every claim must be traceable
 * to docs/CONTENT-VERIFICATION.md.
 */

export interface ExternalProfile {
  label: string;
  href: string;
  handle: string;
}

export interface Profile {
  name: string;
  initials: string;
  title: string;
  location: string;
  headline: string;
  summary: string;
  currentRole: { title: string; organization: string; since: string };
  education: { degree: string; institution: string; year: string };
  experienceSummary: string;
  focusAreas: string[];
  links: { linkedin: ExternalProfile; github: ExternalProfile };
  /** Optional real profile photo. Leave undefined to use the monogram. Path is relative to /public. */
  photo?: { src: string; alt: string };
  /** Optional public CV. The download button only renders when this is set. Path is relative to /public. */
  cv?: { href: string; label: string };
}

export interface Metric {
  value: string;
  label: string;
  detail?: string;
}

export interface Principle {
  title: string;
  description: string;
  evidence: { text: string; href?: string }[];
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  ambition: string;
  principles: Principle[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  organizationNote?: string;
  role: string;
  period: string;
  current?: boolean;
  summary?: string;
  stack?: string[];
  projectIds?: string[];
  kind: 'work' | 'internship' | 'education';
}

export type ProjectIcon = 'logistics' | 'saas' | 'mobile';

export interface Project {
  id: string;
  name: string;
  domain: string;
  icon: ProjectIcon;
  context: string;
  roles: string[];
  highlights: Metric[];
  contributions: string[];
  challenges: string[];
  outcomes: string[];
  stack: string[];
  caseStudyId?: string;
}

export interface CaseStudyStep {
  key:
    | 'problem'
    | 'why'
    | 'investigation'
    | 'decisions'
    | 'implementation'
    | 'verification'
    | 'lessons';
  title: string;
  body: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  context: string;
  summary: string;
  metric?: Metric;
  tags: string[];
  projectId?: string;
  steps: CaseStudyStep[];
}

export type Lane = 'human' | 'ai' | 'automation';

export interface WorkflowStage {
  id: string;
  title: string;
  summary: string;
  lead: Lane;
  support?: Lane[];
}

export interface WorkflowPhase {
  id: string;
  title: string;
  intent: string;
  stages: WorkflowStage[];
}

export interface WorkflowContent {
  heading: string;
  intro: string;
  tools: string[];
  accountability: string;
  lanes: Record<Lane, { label: string; description: string }>;
  phases: WorkflowPhase[];
  loopNote: string;
  fieldNote: { title: string; body: string; caseStudyId: string };
}

export interface CapabilityGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
  evidence: string[];
}

export interface NavItem {
  id: string;
  label: string;
}
