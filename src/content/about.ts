import type { AboutContent } from './types';

export const about: AboutContent = {
  heading: 'I like to understand why something needs to be built before deciding how to build it.',
  paragraphs: [
    'Most of my work happens where product, code and quality meet. I build backend and frontend features, work on mobile releases, co-author requirements and data models, and design the test infrastructure that keeps all of it honest.',
    'When I join a project, I care about whether it succeeds — not only whether my ticket is closed. In practice that means asking questions early, reading requirements as carefully as code, and taking on the foundational work other engineers end up depending on.',
  ],
  ambition:
    'Where I’m heading: I want to stay deeply technical while contributing more to technology consulting, product decisions and engineering leadership. Structured, accountable use of AI is a big part of how I intend to get there.',
  principles: [
    {
      title: 'Why before how',
      description:
        'Requirements are a design input, not a formality. Questions asked early are the cheapest fixes a project gets.',
      evidence: [
        { text: 'Co-authored product requirements and logical data models for Lenkn', href: '#project-lenkn' },
        { text: 'Audited 100+ implementation tasks and identified 36 requirements gaps', href: '#project-lenkn' },
      ],
    },
    {
      title: 'Evidence over assumptions',
      description:
        'A system is as correct as what has actually been checked. I prefer real dependencies, measured behaviour and tests that are themselves tested.',
      evidence: [
        { text: 'Backend E2E tests against real PostgreSQL via Testcontainers', href: '#case-e2e-foundation' },
        { text: 'Mutation testing with Stryker; Python concurrency tests for financial logic', href: '#project-adtradeclub' },
      ],
    },
    {
      title: 'Reliability is part of the user experience',
      description:
        'Users don’t separate “works” from “feels good”. Cross-browser quirks, platform differences and edge cases are product problems.',
      evidence: [
        { text: 'Investigated cross-browser and PWA behaviour for a driver-facing app', href: '#project-lenkn' },
        { text: 'Platform-specific debugging across iOS, Android and web', href: '#project-mytom' },
      ],
    },
    {
      title: 'Ownership beyond the assignment',
      description:
        'If something would make the whole team more effective, I would rather build it than wait for it to be assigned.',
      evidence: [
        { text: 'Wrote 270 of the first 311 files of a shared E2E framework before team adoption', href: '#case-e2e-foundation' },
        { text: 'Automated my own CI supervision loop with Playwright and Claude Code', href: '#case-ci-orchestration' },
      ],
    },
  ],
};
