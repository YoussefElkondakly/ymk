# Content verification

Every factual claim on the site, where it appears, and its source. Rule: **no claim without a source.**

**Sources:** **Brief**: the owner's written professional background (2026-12-10). **Post**: the owner's public LinkedIn post on CI orchestration. **Decision**: an owner decision recorded in [DECISIONS.md](DECISIONS.md).

**Status:** ✅ stated in the source · ✏️ framing or wording written for the site from the source, with no new facts added. It is open to refinement.

## Identity

| Claim | Where | Source | Status |
| --- | --- | --- | --- |
| Youssef Elkondakly · Software Engineer · Egypt | Hero, meta, JSON-LD | Brief | ✅ |
| Hero line "Building reliable software, solving complex engineering problems, and turning business requirements into meaningful digital products." | Hero, meta, social image | Brief (suggested hero direction) | ✅ |
| Bachelor's, Computers and Information Science, Mansoura University, 2023 | Hero card, Experience | Brief | ✅ |
| ~2 years of experience, including the Baianat internship | Hero card | Brief | ✅ |
| Software Engineer at CalibtOS GmbH since Feb 2025, a German software development and consulting company | Hero, Experience | Brief, Decision | ✅ |
| LinkedIn `in/youssef-elkondakly-386640250` and GitHub `YoussefElkondakly` | Hero, Contact | Brief | ✅ |
| Contact through LinkedIn and GitHub only (no email) | Contact | Decision | ✅ |
| Ambition: deep technical work plus consulting, product decisions, engineering leadership | About | Brief | ✅ |
| Cares about the success of projects he joins; contributes beyond assigned responsibilities | About | Brief | ✅ |

## Numbers

Only numbers that appear in the sources are shown as numbers.

| Claim | Source | Status |
| --- | --- | --- |
| 270 of the first 311 **files** (testing + supporting, not test cases), before broader team adoption | Brief | ✅ |
| 100+ implementation tasks audited, 36 requirements gaps identified | Brief | ✅ |
| "~4h" to merge three pull requests manually | Post ("nearly four hours") | ✅ |

Other highlight tiles ("Full-stack", "From scratch", "Stryker · k6", "Mobile + web", "Fastlane") are short labels for contributions listed in the brief, not metrics.

## Projects

All contribution bullets in `src/content/projects.ts` restate the brief.

| Item | Status |
| --- | --- |
| Lenkn, AdTradeClub and MyTom listed under the CalibtOS role (the brief lists them as current-employment projects) | ✅ |
| "The hard parts": one line per area the brief says was investigated or verified | ✏️ |

## Case studies

| Section | Status |
| --- | --- |
| E2E foundation: problem, investigation, implementation, verification | ✅ Brief |
| E2E foundation: rationale for HTTP-level tests (Supertest) and real PostgreSQL (Testcontainers) | ✏️ the reasoning behind the tools the brief names |
| E2E foundation: lessons learned | ✏️ |
| CI orchestration: problem, decisions, implementation, first lesson | ✅ Post |
| CI orchestration: why it mattered, verification, second lesson | ✏️ derived from the post |

## AI workflow

| Item | Status |
| --- | --- |
| The 12 stages, tools (Claude Code, Codex, Cursor), accountability statement | ✅ Brief |
| Grouping into five phases; lane per stage (human-led / AI-led / automated); stage one-liners | ✏️ |

## Principles (About)

Titles and descriptions restate values from the brief. Every evidence bullet links to a ✅ fact above.

## Deliberately absent

No CV download (no approved public CV yet) · no photo · no email · no testimonials · no client logos · no internal agent configurations, prompts or company workflow details.
