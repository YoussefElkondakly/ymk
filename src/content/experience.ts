import type { ExperienceEntry } from './types';

export const experience: ExperienceEntry[] = [
  {
    id: 'calibtos',
    organization: 'CalibtOS GmbH',
    organizationNote: 'German software development and consulting company',
    role: 'Software Engineer',
    period: 'Feb 2025 — Present',
    current: true,
    kind: 'work',
    summary:
      'Product engineering across backend, frontend and mobile, together with test architecture, CI/CD, requirements engineering and delivery coordination.',
    projectIds: ['lenkn', 'adtradeclub', 'mytom'],
  },
  {
    id: 'baianat',
    organization: 'Baianat',
    organizationNote: 'Backend development internship',
    role: 'Backend Development Intern',
    period: 'May — Aug 2024',
    kind: 'internship',
    summary: 'Backend development internship working with Node.js, NestJS, TypeScript, PostgreSQL, REST APIs and GraphQL.',
    stack: ['Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'REST APIs', 'GraphQL'],
  },
  {
    id: 'mansoura',
    organization: 'Mansoura University',
    organizationNote: 'Egypt',
    role: 'BSc, Computers and Information Science',
    period: '2023',
    kind: 'education',
    summary: 'Bachelor’s degree in Computers and Information Science.',
  },
];
