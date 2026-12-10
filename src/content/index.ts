import type { NavItem } from './types';

export { about } from './about';
export { capabilities } from './capabilities';
export { caseStudies } from './caseStudies';
export { experience } from './experience';
export { heroMetrics, profile } from './profile';
export { projects } from './projects';
export { workflow } from './workflow';
export type * from './types';

/** Section ids double as in-page anchors and must match the rendered <section id>. */
export const navigation: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'case-studies', label: 'Case studies' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
];

export const site = {
  url: 'https://youssefelkondakly.github.io/ymk/',
  repository: 'https://github.com/YoussefElkondakly/ymk',
};
