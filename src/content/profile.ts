import type { Metric, Profile } from './types';

export const profile: Profile = {
  name: 'Youssef Elkondakly',
  initials: 'YE',
  title: 'Software Engineer',
  location: 'Egypt',
  headline:
    'Building reliable software, solving complex engineering problems, and turning business requirements into meaningful digital products.',
  summary:
    'I work across backend, frontend and mobile engineering, test architecture, CI/CD and requirements — and I use AI inside a structured, reviewed engineering workflow.',
  currentRole: {
    title: 'Software Engineer',
    organization: 'CalibtOS GmbH',
    since: 'Feb 2025',
  },
  education: {
    degree: 'Bachelor’s, Computers and Information Science',
    institution: 'Mansoura University',
    year: '2023',
  },
  experienceSummary: '~2 years, including a backend internship at Baianat',
  focusAreas: ['Backend', 'Frontend', 'Mobile', 'Test architecture', 'CI/CD', 'Requirements', 'AI-assisted engineering'],
  links: {
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/youssef-elkondakly-386640250/',
      handle: 'in/youssef-elkondakly-386640250',
    },
    github: {
      label: 'GitHub',
      href: 'https://github.com/YoussefElkondakly',
      handle: 'YoussefElkondakly',
    },
  },
  // photo: { src: 'images/youssef.jpg', alt: 'Portrait of Youssef Elkondakly' },
  // cv: { href: 'Youssef-Elkondakly-CV.pdf', label: 'Download CV' },
};

/** Proof points shown in the hero. Each one maps to a project contribution. */
export const heroMetrics: Metric[] = [
  {
    value: 'Full-stack',
    label: 'backend, frontend & mobile',
    detail: 'NestJS, React and PostgreSQL on a logistics platform; Flutter on iOS, Android and web',
  },
  {
    value: '36',
    label: 'requirements gaps found',
    detail: 'while auditing more than 100 implementation tasks',
  },
  {
    value: '270 / 311',
    label: 'test-framework files authored',
    detail: 'of a reusable backend E2E framework’s first 311 files, before broader team adoption',
  },
];
