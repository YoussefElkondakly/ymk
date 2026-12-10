# Design system

All tokens live in [`src/styles/index.css`](../src/styles/index.css) inside Tailwind's `@theme` block, so every token is also a utility class (`bg-surface`, `text-ink-muted`, `border-line`, `text-accent`…).

## Concept

A dark, quiet, engineered surface where **one warm accent marks the human**. Amber is used for actions, focus, ownership and the "human-led" lane of the workflow diagram. AI and automation get their own cool lane colours. The brand colour is the colour of accountability.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#0a0b0d` | Page background |
| `surface` | `#111316` | Cards, panels |
| `surface-raised` | `#16191d` | Icon wells, raised elements |
| `line` / `line-strong` | `#22262c` / `#30353d` | Borders, dividers |
| `ink` | `#eceef1` | Primary text |
| `ink-muted` | `#a3aab4` | Body copy |
| `ink-subtle` | `#7d858f` | Metadata, labels (≥ 4.5:1 on canvas and surface) |
| `accent` / `human` | `#f2b45a` | CTAs, focus ring, human lane |
| `ai` | `#a3adff` | AI lane |
| `automation` | `#63d4b3` | Automation lane |

Gradients are limited to one very faint radial glow in the hero and the masked grid. No glassmorphism beyond a light blur on the sticky header.

## Typography

- **Geist** (variable, self-hosted via Fontsource) for everything; **Geist Mono** for eyebrows, metadata and numbers.
- Headings use tight tracking (`-0.02em` to `-0.045em`) and fluid sizes with `clamp()`.
- Eyebrow labels: mono, 12px, uppercase, `0.14em` tracking, `ink-subtle`.

## Layout and spacing

- Content width: `max-w-[1120px]` (`.container-page`) with 20px / 32px gutters.
- Sections: `py-24` → `py-32`, separated by a single `border-line` rule, numbered `01–07`.
- Radii: `sm 6` · `md 10` · `lg 16` · `xl 22`.
- Tailwind's 4px spacing scale throughout.

## Components

| Component | File | Notes |
| --- | --- | --- |
| `Section` | `components/ui/Section.tsx` | Numbered eyebrow, `h2`, intro, `aria-labelledby` |
| `ButtonLink` | `components/ui/Button.tsx` | `primary` / `secondary` / `ghost`; external links get `noopener` and an SR hint |
| `Tag` | `components/ui/Tag.tsx` | Mono pill, `neutral` / `accent` |
| `LogoMark` | `components/ui/LogoMark.tsx` | Y-shaped merge graph; same artwork as the favicon |
| `WorkflowDiagram` | `components/workflow/WorkflowDiagram.tsx` | Phases → stages with lane colours; legend filters by lane |

## Motion

- CSS only in V1. Scroll reveal (`opacity` + 14px `translateY`, 700ms ease-out) applies **only** to elements below the fold after hydration, so content never disappears without JavaScript.
- `prefers-reduced-motion: reduce` turns off scroll reveal, smooth scrolling and every transition and animation, site-wide.
- Print media always shows every section.
- Workflow lane filter: dimmed stages lose their border, background and lane dot, but the text stays at AA contrast. Opacity is never used to dim text.
- Motion (the library) is reserved for V2's animated agent communication, where sequencing justifies it.

## Accessibility rules

- Visible focus ring (`2px` accent, `3px` offset) on every interactive element.
- Skip link, landmark navigation, one `h1`, ordered heading levels.
- Project details use native `<details>/<summary>`. Lane filters are toggle buttons with `aria-pressed`.
- External links announce "(opens in a new tab)".
- Automated axe-core WCAG 2.1 A/AA audit in CI, with all details expanded and with each workflow lane highlighted.

## Profile photo (optional)

Set `profile.photo` in `src/content/profile.ts` (file in `public/`). The identity card swaps the monogram for the photo, and no layout change is needed.
