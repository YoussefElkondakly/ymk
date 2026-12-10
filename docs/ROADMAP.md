# Roadmap

V1 is deliberately small. Everything below is **documented, not implemented**.

## Near term (content)

- [ ] Public CV PDF → set `profile.cv`; the download button appears automatically.
- [ ] Optional profile photo → set `profile.photo`.
- [ ] Project screenshots or diagrams, where client approval allows.
- [ ] Youssef to confirm or rewrite the drafted case-study wording (see CONTENT-VERIFICATION.md).
- [ ] A third case study: requirements-gap analysis (100+ tasks → 36 gaps), once the process can be described in his own words.

## V2 — AI orchestration as the signature feature

The workflow is already modelled as data (`src/content/workflow.ts`: phases → stages → `lead` / `support` lanes), so these build on it rather than replacing it:

- **Animated agent communication**: messages flowing between stages and lanes (Motion, honouring reduced motion).
- **Agent responsibility visualisation**: expand a stage to see what the human, AI and automation each own.
- **Interactive engineering workflows**: step through a real task stage by stage.
- **Architectural decision simulations**: pick an option, see the trade-offs that were weighed.
- **Before / after demonstrations**: the same change with and without the review/verification stages.
- **"Where the AI was wrong"**: real, anonymised examples of incorrect AI output and how it was challenged.
- **Interactive technical case studies** with dedicated routes (adds a router + per-page pre-rendering).

## Later

- Technical articles (MDX, pre-rendered).
- Personal engineering experiments.
- Light theme toggle.
- Custom domain.
- Privacy-friendly, cookie-less analytics (only if there is a question it would answer).
- Additional professional branding features (talks, writing, open source).

## Guardrails

Never publish proprietary instructions, internal agent configurations, credentials or confidential client workflows. Every new claim gets a row in CONTENT-VERIFICATION.md.
