import type { WorkflowContent } from './types';

/**
 * The AI-assisted engineering workflow, modelled as data so that future
 * versions can animate the same phases, stages and lanes (see docs/ROADMAP.md).
 */
export const workflow: WorkflowContent = {
  heading: 'AI supports my engineering judgment. It doesn’t replace it.',
  intro:
    'I use Claude Code, Codex and Cursor inside a structured workflow. Every stage has a clear owner — and the decisions, and the correctness of what ships, stay with me.',
  tools: ['Claude Code', 'Codex', 'Cursor'],
  accountability: 'I remain responsible for technical decisions and the correctness of the final implementation.',
  lanes: {
    human: { label: 'Human-led', description: 'Judgment, decisions and accountability' },
    ai: { label: 'AI-led', description: 'Investigation, drafting and independent review' },
    automation: { label: 'Automated', description: 'Deterministic, repeatable checks' },
  },
  phases: [
    {
      id: 'understand',
      title: 'Understand',
      intent: 'Frame the problem before touching code.',
      stages: [
        {
          id: 'problem-definition',
          title: 'Problem definition',
          summary: 'What are we solving, for whom, and how will we know it worked?',
          lead: 'human',
          support: ['ai'],
        },
        {
          id: 'codebase-investigation',
          title: 'Codebase investigation',
          summary: 'Agents map the relevant code, conventions and history before anything changes.',
          lead: 'ai',
          support: ['human'],
        },
        {
          id: 'research',
          title: 'Research',
          summary: 'Documentation, prior art and constraints — sourced, not assumed.',
          lead: 'ai',
          support: ['human'],
        },
        {
          id: 'requirements-clarification',
          title: 'Requirements clarification',
          summary: 'Gaps and ambiguities go back to people instead of becoming assumptions.',
          lead: 'human',
          support: ['ai'],
        },
      ],
    },
    {
      id: 'decide',
      title: 'Decide',
      intent: 'Choose deliberately, and write down why.',
      stages: [
        {
          id: 'architectural-reasoning',
          title: 'Architectural reasoning',
          summary: 'Find the layer that owns the problem; prefer the simplest design that holds.',
          lead: 'human',
          support: ['ai'],
        },
        {
          id: 'decision-evaluation',
          title: 'Decision evaluation',
          summary: 'Compare options and trade-offs explicitly before committing to one.',
          lead: 'human',
          support: ['ai'],
        },
      ],
    },
    {
      id: 'build',
      title: 'Build',
      intent: 'Small, reviewable steps.',
      stages: [
        {
          id: 'implementation',
          title: 'Implementation',
          summary: 'Focused changes that follow the existing conventions of the codebase.',
          lead: 'ai',
          support: ['human'],
        },
      ],
    },
    {
      id: 'challenge',
      title: 'Challenge',
      intent: 'Try to prove it wrong.',
      stages: [
        {
          id: 'independent-review',
          title: 'Independent AI review',
          summary: 'A separate agent reviews the change without inheriting the author’s reasoning.',
          lead: 'ai',
        },
        {
          id: 'adversarial-questioning',
          title: 'Adversarial questioning',
          summary: 'What would break this? The AI is asked to argue against its own answer.',
          lead: 'human',
          support: ['ai'],
        },
        {
          id: 'automated-verification',
          title: 'Automated verification',
          summary: 'Type checks, linting, tests and builds decide — not confidence.',
          lead: 'automation',
        },
      ],
    },
    {
      id: 'own',
      title: 'Own',
      intent: 'Decide, ship, improve.',
      stages: [
        {
          id: 'human-approval',
          title: 'Human approval',
          summary: 'Nothing is accepted without my review. I own the decision and the outcome.',
          lead: 'human',
        },
        {
          id: 'continuous-improvement',
          title: 'Continuous improvement',
          summary: 'Mistakes become rules, prompts and checks for the next iteration.',
          lead: 'human',
          support: ['ai'],
        },
      ],
    },
  ],
  loopNote: 'Continuous improvement feeds the next problem definition.',
  fieldNote: {
    title: 'Field note: reclaiming CI wait time',
    body: 'Playwright watches the pipelines, Claude Code investigates conflicts and failures and recommends fixes, and I approve what matters. The goal isn’t faster CI — it’s reclaiming my time while it runs.',
    caseStudyId: 'case-ci-orchestration',
  },
};
