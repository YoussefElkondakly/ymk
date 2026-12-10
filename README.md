# ymk — Youssef Elkondakly

Personal engineering portfolio of **Youssef Elkondakly**, software engineer.

**Live:** <https://youssefelkondakly.github.io/ymk/>

![Desktop screenshot of the portfolio hero section](docs/screenshots/desktop.png)

The site presents who I am as an engineer, what I have built, how I approach problems and decisions, and how I use AI inside a structured, accountable workflow. It is not a list of logos.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Lucide · Playwright + axe-core · GitHub Actions · GitHub Pages

The page is **pre-rendered at build time** and hydrated in the browser, so the full content is present as static HTML. There is no backend, database, tracking or cookies.

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:5173/ymk/
```

Requires Node 22+ (CI uses the version in `.nvmrc`) and pnpm 10.

| Command | What it does |
| --- | --- |
| `pnpm build` | Client build → SSR build → pre-render into `dist/index.html` |
| `pnpm preview` | Serve `dist/` at <http://localhost:4173/ymk/> |
| `pnpm typecheck` | TypeScript, app and tooling projects |
| `pnpm lint` | ESLint, including React Hooks and jsx-a11y rules |
| `pnpm test:e2e` | Playwright smoke + accessibility tests (desktop and mobile) against the production build |
| `pnpm verify` | All of the above, in CI order |
| `pnpm test:live` | The same Playwright suite against the deployed site |
| `pnpm assets` | Regenerate `og-image.png` and PNG icons from HTML |
| `pnpm screenshots` | Capture desktop and mobile screenshots of a running preview |

## Editing content

All professional content lives in typed modules in **`src/content/`**. Components never hard-code facts.

| File | Content |
| --- | --- |
| `profile.ts` | Name, role, links, hero metrics, optional `photo` and `cv` |
| `about.ts` | About text and principles, each with evidence |
| `experience.ts` | Timeline entries |
| `projects.ts` | Project cards and expandable details |
| `caseStudies.ts` | Seven-step case studies |
| `workflow.ts` | AI-assisted workflow: phases, stages, lanes |
| `capabilities.ts` | Skills grouped by capability |

To add a **CV** or **photo**, put the file in `public/` and set `profile.cv` / `profile.photo`. The download button and avatar appear automatically.

Every new claim should get a row in [`docs/CONTENT-VERIFICATION.md`](docs/CONTENT-VERIFICATION.md).

## Architecture

```
src/
  content/        typed portfolio data (single source of truth)
  components/
    layout/       Header (sticky nav, mobile menu, active section), Footer
    ui/           Section, ButtonLink, Tag, LogoMark, brand icons
    workflow/     WorkflowDiagram (data-driven; ready for V2 animation)
  sections/       Hero, About, Experience, Projects, CaseStudies, Workflow, Capabilities, Contact
  hooks/          useActiveSection, useRevealOnScroll
  styles/         Tailwind entry + design tokens (@theme)
  main.tsx        hydrate (prod) / render (dev)
  entry-server.tsx  build-time render used by scripts/prerender.mjs
tests/            Playwright smoke + axe accessibility specs
scripts/          prerender, asset generation, screenshots
docs/             vision, design system, decisions, roadmap, content verification
```

See [`docs/DECISIONS.md`](docs/DECISIONS.md) for the reasoning behind these choices.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main`:

1. **verify**: install → typecheck → lint → build (with pre-render) → Playwright smoke + accessibility tests → upload the Pages artifact.
2. **deploy**: publish to GitHub Pages, only if `verify` passed.
3. **smoke-live**: run the same Playwright suite against <https://youssefelkondakly.github.io/ymk/>. A green build alone doesn't count as a successful deployment.

Pull requests run `verify` only. Vite's `base` is `/ymk/`, and a test asserts that every local asset stays under it.

## Documentation

- [Project vision](docs/PROJECT-VISION.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Decisions](docs/DECISIONS.md)
- [Roadmap](docs/ROADMAP.md)
- [Content verification](docs/CONTENT-VERIFICATION.md)

## License

© Youssef Elkondakly. All rights reserved. No open-source license has been chosen yet.
