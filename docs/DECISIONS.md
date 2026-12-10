# Decisions

Lightweight decision log. Newest last. Each entry: context → decision → consequence.

### D1 — Static single-page site, no backend
The portfolio has no dynamic data, accounts or forms. **Decision:** static React SPA on GitHub Pages. **Consequence:** zero hosting cost and no attack surface. Revisit only if a real requirement (e.g. articles CMS) appears.

### D2 — Pre-render at build time
Client-only rendering would ship an empty `<div id="root">` to crawlers, link-preview bots and anyone without JavaScript. **Decision:** after `vite build`, render `App` with `react-dom/server` and inject the HTML (`scripts/prerender.mjs`); the client hydrates. **Consequence:** full content in view-source, faster first paint. Render must stay deterministic (e.g. the footer year is a build-time constant).

### D3 — Content separated from presentation
**Decision:** all facts live in typed modules in `src/content/`; components only render. **Consequence:** updating experience, projects, skills or case studies is a data edit, and the types catch missing fields.

### D4 — In-page anchors instead of a router
**Decision:** one page with hash anchors (`#projects`…), and project details as accessible disclosures. **Consequence:** works under the `/ymk/` base path with no 404 fallback tricks. A router can be added when dedicated case-study pages arrive (see ROADMAP).

### D5 — CSS-only motion in V1; Motion deferred
**Decision:** no animation library in V1. Restrained CSS transitions and an IntersectionObserver reveal cover the need. **Consequence:** smaller bundle. Motion is planned for V2's animated agent communication, where orchestrated sequences justify it.

### D6 — TypeScript 6.0 and ESLint 9 (not 7 / 10)
`typescript-eslint` supports TypeScript `< 6.1` and `eslint-plugin-jsx-a11y` supports ESLint `≤ 9` at the time of writing. **Decision:** pin TypeScript 6.0.x and ESLint 9.x. **Consequence:** type-aware linting and a11y linting both work; upgrade when the plugins catch up.

### D7 — Self-hosted fonts
**Decision:** Geist / Geist Mono via Fontsource, bundled by Vite. **Consequence:** no third-party font requests (privacy, no layout shift from late CDN loads); `unicode-range` means only the Latin subset downloads.

### D8 — Real client names, named employer, no email
Reviewed with Youssef on 2026-12-10: product names (Lenkn, AdTradeClub, MyTom) and employer (CalibtOS GmbH) are shown; contact is LinkedIn and GitHub only; the CI-orchestration LinkedIn post may be used as a case study.

### D9 — Commit identity
**Decision:** this repository uses the GitHub no-reply address for commits (repo-local git config), never a work email.

### D10 — Verification gates deployment
**Decision:** one workflow, two jobs. `verify` (typecheck → lint → build → Playwright smoke + axe) must pass before `deploy` publishes to Pages. Pull requests run `verify` only.

### D11 — Dark theme only in V1
**Decision:** ship a polished dark theme rather than two half-finished themes. A light theme is on the roadmap.
