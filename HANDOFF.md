# HANDOFF.md — Operational Relay (Living Document)

> **Project:** Portfolio + blog
> **Last Updated:** 2026-12-28 (Session 12)
> **Governance:** pruned every session per AGENTS.md §8. Keep only the last 3 sessions in detail.

## 1. Current State

| Item | Status |
| :-- | :-- |
| Governance docs | Up to date |
| Scaffold | Merged into `dev` (PR #1) |
| Pages | `/`, `/projects` and two case studies, `/about`, `/blog` (placeholder), `/404`, `robots.txt`, sitemap |
| Tokens, fonts, layout | Tokens in `src/styles/tokens.css`; the layout loads Hedvig Letters Serif and Geist; Geist Mono and Newsreader are installed but not loaded (Newsreader waits for the blog) |
| Knight | Live hero board (`src/components/islands/KnightsTour.astro`) whose knight jumps out to follow the scroll (`src/lib/companion.ts`, 7 tests; `src/scripts/companion.ts`; hand-over in `src/lib/live-knight.ts`) (ADR-030) |
| Theme | Light and dark, following the device (ADR-032). The intro cover was removed (ADR-033) |
| SEO | Default social image `public/og.png`, `Person` data on the home page |
| Blog | Placeholder until there is a first post |
| About | Introduction, what I am looking for, contact links, tools |
| Deploy | Developer sets `SITE_URL` as a Workers Builds build variable (not a runtime variable; static-asset Workers have none) |

## 2. Blocked On Developer

Nothing blocks development. Decisions pending: OQ-9 (comments/analytics, default none), OQ-14 (command palette, default later).

## 3. NEXT STEP

1. Merge `feat/seo-and-about`, release to `main`, then check the link preview and run PageSpeed Insights.
2. Check on real devices: the board backdrop, the knight's jump and follow on a trackpad and a phone, and both themes on a phone.
3. Update the HoldMeToIt page once duels merges upstream. Write a first blog post, then build the blog.

## 4. Session Log

### Session 13 — 2026-12-29
- External and email links open in a new tab.
- Added the social image, `Person` data and the About contact section on `feat/seo-and-about`; brought ROADMAP, FEATURES and this file up to date.
- axe-core 4.10.3 in headless Chromium: no violations on every page at 360px and 1350px in both themes, with reduced motion.

### Session 12 — 2026-12-28
- Added the device-driven dark theme (ADR-032) and removed the rug cover (ADR-033) on `feat/dark-theme`.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test`, `build`; every page screenshotted in dark mode with a contrast probe; a live light-to-dark switch repaints the board. Not verified: a real device.
- Headless Chromium at 360px and 1350px, both themes, on `/`, `/projects`, the HoldMeToIt case study, `/about` and `/blog`: tabbing showed a focus indicator, no focused control or header link ran off screen, and no page errors. With reduced motion, short focus-outline and `transform` transitions still run. Real-device checks remain outstanding.

### Session 11 — 2026-12-25
- Redesigned the Stack as a grouped sheet; the knight and focus effect follow only the group rows.
- Added `/about` and grouped the home Stack on `feat/about`; `toolkit` in `src/lib/site.ts` mirrors the GitHub profile README.
- Raised the project name underline on `fix/title-underline`.
- Added a `/blog` placeholder and added a hover underline to project names on `feat/blog`.
- Added `/projects`, both case-study pages and the home list on `feat/projects`.
- Fixed a desktop layout shift on `fix/stack-layout-shift`: the `js` class is now set in the head, so the ticker never paints wrapped.
- Added the 3D chessboard backdrop (ADR-031) on `feat/board-backdrop`: `src/components/home/BoardBackdrop.astro`, CSS only.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test`, `build`; desktop and 390px screenshots, motion running, no sideways overflow. Lighthouse mobile in a GPU-less lab went from 71-74 to 66-69. Not verified: a real GPU.

### Session 10 — 2026-12-23
- Removed the pinned Tour and added the companion knight, which jumps out of the live hero board (ADR-030), on `feat/tour-replacement`, branched from `dev`.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test` (29 pass), `build`; a full scroll down and back on desktop and a 390px phone, plus reduced motion and scripting off. Lab performance was measured before the live board was restored and needs re-measuring on a real device. Not verified: a real GPU, real touch.

## 5. Deviations & Notes

- The companion knight needs motion: with reduced motion or scripting off the board is a still frame and no companion appears (ADR-030).
- The Stack rows keep a gutter for the knight (`has-companion`) so it never covers a name.
- Vanta.js was declined (ADR-024); the dot paper that swells near the pointer replaces it.
- Smooth scrolling and scroll effects wait for the first input or 4 s, to keep the page interactive early.
