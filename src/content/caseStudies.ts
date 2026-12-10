import type { CaseStudy } from './types';

export const caseStudies: CaseStudy[] = [
  {
    id: 'case-e2e-foundation',
    title: 'Designing a reusable backend E2E testing foundation',
    context: 'Lenkn · Test architecture · Backend',
    summary:
      'A logistics backend where admin operations, driver activity and money meet. I designed the reusable end-to-end testing foundation the team went on to build on.',
    metric: {
      value: '270 / 311',
      label: 'of the framework’s first testing & supporting files authored by me',
      detail: 'Files, not individual test cases — written before broader team adoption.',
    },
    tags: ['Jest', 'Supertest', 'PostgreSQL Testcontainers', 'NestJS'],
    projectId: 'lenkn',
    steps: [
      {
        key: 'problem',
        title: 'The problem',
        body: [
          'Lenkn’s backend serves both an administration dashboard and a driver-facing PWA. Its correctness depends on business rules, access control, concurrent operations and financial consistency holding up together.',
          'Those properties live in the interaction between the API, the business logic and the database — they cannot be confirmed by looking at any one of them in isolation.',
        ],
      },
      {
        key: 'why',
        title: 'Why it mattered',
        body: [
          'In a logistics product, mistakes in these areas reach operations staff, drivers and financial records directly. The team needed a way to verify that behaviour repeatedly, as the product grew — not once.',
        ],
      },
      {
        key: 'investigation',
        title: 'Investigation',
        body: [
          'I worked through the platform’s business rules, security boundaries, concurrency and financial flows to understand what had to be proven, and what a test would need to set up in order to prove it.',
        ],
      },
      {
        key: 'decisions',
        title: 'Engineering decisions',
        body: [
          'Test through HTTP with Supertest, so each test exercises the application the way a real client does.',
          'Run against a real PostgreSQL instance in disposable Testcontainers rather than mocks, so constraints, transactions and concurrent writes behave as they do in production.',
          'Make it reusable: shared supporting files so that writing the next test is cheaper than writing the first one.',
        ],
      },
      {
        key: 'implementation',
        title: 'Implementation',
        body: [
          'I built the foundation with Jest, Supertest and PostgreSQL Testcontainers, and wrote 270 of its first 311 testing and supporting files before the wider team adopted it.',
        ],
      },
      {
        key: 'verification',
        title: 'Verification',
        body: [
          'End-to-end tests were one layer. I also established visual regression, OpenAPI contract verification, live smoke testing and CI/CD workflows, so different kinds of regression are caught by the check best suited to them.',
        ],
      },
      {
        key: 'lessons',
        title: 'Lessons learned',
        body: [
          'Test infrastructure is a product for other engineers: it gets adopted when writing the next test is easier than skipping it.',
          'Writing tests is one of the fastest ways to learn a system’s business rules — and to find the questions nobody has asked yet.',
        ],
      },
    ],
  },
  {
    id: 'case-ci-orchestration',
    title: 'Reclaiming CI wait time with automation and AI',
    context: 'Personal engineering workflow · AI orchestration',
    summary:
      'Merging three pull requests could take nearly four hours of supervision. I split the work between automation, AI and myself — each doing what it is best at.',
    metric: {
      value: '~4h',
      label: 'to merge three pull requests by hand',
      detail: 'Rebase → resolve conflicts → push → wait for CI/CD → investigate failures → merge → repeat.',
    },
    tags: ['Claude Code', 'Playwright', 'Jenkins', 'Human-in-the-loop'],
    steps: [
      {
        key: 'problem',
        title: 'The problem',
        body: [
          'Merging three pull requests could take nearly four hours: rebase, resolve conflicts, push, wait for CI/CD, investigate failures, merge — and repeat for the next one.',
        ],
      },
      {
        key: 'why',
        title: 'Why it mattered',
        body: [
          'Most of that time was supervision rather than engineering. Watching pipelines and re-reading logs pulled attention away from work that actually needed it.',
        ],
      },
      {
        key: 'investigation',
        title: 'Investigation',
        body: [
          'I separated the loop into steps that are predictable — watching pipelines, collecting logs and artifacts, sending notifications — and steps that require reasoning: understanding conflicts and failed tests, and deciding on a fix.',
        ],
      },
      {
        key: 'decisions',
        title: 'Engineering decisions',
        body: [
          'Automation handles repetitive, predictable operations.',
          'AI handles investigation, reasoning and problem-solving.',
          'I retain control, make the critical decisions and remain accountable for the outcome.',
          'No continuous AI polling, and no changes to the existing Jenkins infrastructure.',
        ],
      },
      {
        key: 'implementation',
        title: 'Implementation',
        body: [
          'Playwright automation monitors Jenkins pipelines, sends completion notifications and retrieves failure logs and artifacts.',
          'Claude Code acts as the supervisor: it orchestrates the workflow, investigates conflicts and failed tests, recommends solutions and requests my approval remotely when needed.',
        ],
      },
      {
        key: 'verification',
        title: 'Verification',
        body: [
          'Changes still go through the same CI/CD pipeline, and decisions that matter come back to me for approval. The workflow removes supervision, not scrutiny.',
        ],
      },
      {
        key: 'lessons',
        title: 'Lessons learned',
        body: [
          'The goal isn’t to make CI/CD run faster. It’s to reclaim my time while it runs.',
          'Give each kind of work to whatever is best suited to it: scripts for the predictable, AI for investigation, people for decisions.',
        ],
      },
    ],
  },
];
