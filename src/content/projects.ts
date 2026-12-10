import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'lenkn',
    name: 'Lenkn',
    domain: 'Vehicle transportation & logistics',
    icon: 'logistics',
    context:
      'A logistics platform with two very different users: operations staff working in an administration dashboard, and drivers using a progressive web app in the field.',
    roles: ['Full-stack engineering', 'Test architecture', 'Requirements'],
    highlights: [
      { value: 'Full-stack', label: 'backend & frontend engineering', detail: 'NestJS, React, PostgreSQL' },
      { value: '36', label: 'requirements gaps found', detail: 'across 100+ audited implementation tasks' },
    ],
    contributions: [
      'Backend and frontend engineering with NestJS, TypeScript, React and PostgreSQL.',
      'Designed and built reusable backend E2E testing infrastructure, authoring 270 of the framework’s first 311 testing and supporting files before broader team adoption.',
      'Built backend E2E coverage with Jest, Supertest and PostgreSQL Testcontainers.',
      'Investigated business rules, security, concurrency and financial consistency.',
      'Co-authored product requirements and logical data models.',
      'Audited more than 100 implementation tasks and identified 36 requirements gaps.',
      'Established automated testing, visual regression, OpenAPI contract verification, live smoke testing and CI/CD workflows.',
      'Investigated cross-browser and PWA behaviour.',
    ],
    challenges: [
      'Business rules, security, concurrency and financial consistency all had to hold together in one backend serving two very different clients.',
      'A driver-facing PWA has to behave consistently across browsers and devices.',
      'Requirements and implementation had to stay aligned across more than 100 implementation tasks.',
    ],
    outcomes: [
      'A reusable backend E2E foundation that the broader team adopted.',
      '36 requirements gaps surfaced from an audit of 100+ implementation tasks.',
      'Layered verification: E2E, visual regression, OpenAPI contracts, live smoke tests and CI/CD.',
    ],
    stack: ['NestJS', 'TypeScript', 'React', 'PostgreSQL', 'Jest', 'Supertest', 'Testcontainers', 'OpenAPI', 'PWA'],
    caseStudyId: 'case-e2e-foundation',
  },
  {
    id: 'adtradeclub',
    name: 'AdTradeClub',
    domain: 'Multi-tenant SaaS',
    icon: 'saas',
    context:
      'A multi-tenant SaaS platform with subscriptions, payments, financial operations and third-party integrations — where tenant isolation and money handling leave no room for guesswork.',
    roles: ['Test architecture', 'Quality engineering', 'Performance & concurrency'],
    highlights: [
      { value: 'From scratch', label: 'frontend E2E & regression infrastructure', detail: 'Playwright and TypeScript' },
      { value: 'Stryker · k6', label: 'mutation and performance testing', detail: 'plus Python-based concurrency tests' },
    ],
    contributions: [
      'Built frontend E2E and regression testing infrastructure from scratch.',
      'Automated the frontend with Playwright and TypeScript.',
      'Verified backend behaviour with Jest.',
      'Measured test effectiveness with Stryker mutation testing.',
      'Covered authentication, multi-tenancy, financial logic and wallet verification.',
      'Wrote Python-based concurrency tests.',
      'Ran performance tests with k6.',
      'Integrated QA checks into the Jenkins pipeline.',
    ],
    challenges: [
      'Multi-tenancy and authentication: every check has to respect tenant boundaries.',
      'Financial logic and wallet behaviour leave no room for approximate verification.',
      'Tests need to prove they catch faults, not just that they pass.',
    ],
    outcomes: [
      'A frontend E2E and regression suite established from scratch.',
      'Verification across UI (Playwright), backend (Jest), test quality (Stryker), concurrency (Python) and load (k6).',
      'QA checks running inside the Jenkins pipeline.',
    ],
    stack: ['Playwright', 'TypeScript', 'Jest', 'Stryker', 'Python', 'k6', 'Jenkins'],
  },
  {
    id: 'mytom',
    name: 'MyTom',
    domain: 'Cross-platform mobile & web',
    icon: 'mobile',
    context:
      'A cross-platform mobile and web application built with Flutter and Dart, targeting iOS, Android and the web.',
    roles: ['Mobile engineering', 'Release engineering'],
    highlights: [
      { value: 'Mobile + web', label: 'production feature development', detail: 'Flutter and Dart' },
      { value: 'Fastlane', label: 'iOS & Android release configuration', detail: 'with GitLab CI' },
    ],
    contributions: [
      'Developed production features for mobile and web.',
      'Built authenticated and guest contribution flows.',
      'Implemented localization.',
      'Implemented deep linking.',
      'Integrated Firebase push notifications.',
      'Worked on iOS and Android release configuration.',
      'Worked with Fastlane and GitLab CI.',
      'Debugged platform-specific behaviour.',
    ],
    challenges: [
      'Three platforms, each with its own behaviour and release process.',
      'Guest and authenticated users need coherent, separate contribution flows.',
      'Deep links and push notifications must route users correctly on every platform.',
    ],
    outcomes: [
      'Production features shipped across mobile and web.',
      'Localization, deep linking and push notifications in place.',
      'iOS and Android release configuration with Fastlane and GitLab CI.',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Fastlane', 'GitLab CI', 'iOS', 'Android'],
  },
];
