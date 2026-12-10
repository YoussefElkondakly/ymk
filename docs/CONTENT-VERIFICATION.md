# Content verification

Every factual claim on the site, where it appears, and its source.

**Sources:** **B** = Youssef's master brief (2026-12-10). **P** = Youssef's own public LinkedIn post on CI orchestration (approved for use on 2026-12-10). **D** = owner decision recorded in DECISIONS.md (D8).

**Status:** ✅ stated in the source · 🟡 drafted framing derived from the source; Youssef to confirm or rewrite in his own words.

## Identity

| Claim | Location | Source | Status |
| --- | --- | --- | --- |
| Youssef Elkondakly, Software Engineer, Egypt | Hero, meta, JSON-LD | B | ✅ |
| BSc Computers and Information Science, Mansoura University, 2023 | Hero card, Experience | B | ✅ |
| ~2 years of experience, including the Baianat internship | Hero card, Experience title | B | ✅ |
| Software Engineer at CalibtOS GmbH since Feb 2025; German software development and consulting company | Hero, Experience | B, D | ✅ |
| LinkedIn and GitHub URLs | Hero, Contact, meta | B | ✅ (LinkedIn blocks automated checks, so verify manually) |
| No email shown | Contact | D | ✅ |
| Ambition: technical depth plus consulting, product decisions, engineering leadership | About | B | ✅ |

## Metrics

| Claim | Source | Status |
| --- | --- | --- |
| 270 of the first 311 **files** (testing + supporting, not test cases), before broader team adoption | B | ✅ |
| 100+ implementation tasks audited, 36 requirements gaps identified | B | ✅ |
| 3 product platforms (Lenkn, AdTradeClub, MyTom) | B | ✅ |
| "~4h" to merge three PRs manually | P ("nearly four hours") | ✅ |
| AdTradeClub "5 layers of verification" (UI, backend, mutation, concurrency, load) | Count of B's listed activities | 🟡 |
| MyTom "3 target platforms" (iOS, Android, web) and "2 contribution flows" | B | ✅ |

## Projects

All contribution bullets in `src/content/projects.ts` restate the brief. Items to confirm:

| Item | Status |
| --- | --- |
| All three projects listed under the CalibtOS role in the Experience timeline (the brief implies but doesn't state that MyTom was at CalibtOS) | 🟡 |
| "The hard parts" (challenges) wording for each project: derived from the listed investigation areas | 🟡 |
| CalibtOS summary includes "delivery coordination" (from the positioning list) | 🟡 |

## Case studies

| Case study | Status |
| --- | --- |
| Reusable backend E2E foundation: problem, investigation, implementation and verification restate B | ✅ |
| Same: rationale for Supertest-over-HTTP and Testcontainers-over-mocks (general engineering reasoning for the chosen tools) | 🟡 |
| Same: both "Lessons learned" lines are drafted | 🟡 |
| CI orchestration: problem, decisions, implementation and the "reclaim my time" lesson restate P | ✅ |
| Same: "Why it mattered", "Verification" and the second lesson are drafted | 🟡 |

## AI workflow

| Item | Status |
| --- | --- |
| The 12 stages and the Claude Code / Codex / Cursor tool list | ✅ B |
| Accountability statement | ✅ B |
| Lane assignment per stage (human-led / AI-led / automated) and one-line stage summaries | 🟡 |

## Principles (About section)

Principle titles and descriptions are drafted from B's values list. Every evidence bullet links to a ✅ fact above.

## Not on the site, on purpose

No CV download (no approved public CV yet) · no photo · no email · no testimonials · no client logos · no internal agent configuration, prompts or company workflow details.
