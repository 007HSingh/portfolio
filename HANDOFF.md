# HANDOFF.md — Operational Relay (Living Document)

> **Project:** Portfolio + blog
> **Last Updated:** 2026-12-25 (Session 11)
> **Governance:** pruned every session per AGENTS.md §8. Keep only the last 3 sessions in detail.

## 1. Current State

| Item | Status |
| :-- | :-- |
| Governance docs | Up to date |
| Scaffold | Merged into `dev` (PR #1) |
| Pages | `/` (cover intro, hero, ticker, stack with companion knight, contact), `/404` (stalemate), `robots.txt`, sitemap |
| Tokens, fonts, layout | Tokens in `src/styles/tokens.css`; the layout loads Hedvig Letters Serif and Geist; Geist Mono and Newsreader are installed but not loaded (Newsreader waits for the blog) |
| Knight | Live hero board (`src/components/islands/KnightsTour.astro`) whose knight jumps out to follow the scroll (`src/lib/companion.ts`, 7 tests; `src/scripts/companion.ts`; hand-over in `src/lib/live-knight.ts`), on `feat/tour-replacement` (ADR-030) |
| Cover intro | Rug cover on `feat/tear-intro`, PR #5 (ADR-029), replacing the torn cover: `src/components/home/Cover.astro` and the tiled weave in `src/assets/rug-weave.webp`. Two panels that only move with `transform` |
| Projects | `/projects` and two case studies on `feat/projects` |
| Blog | Placeholder page at `/blog` |
| About | `/about` and the grouped home Stack on `feat/about`, in review |
| Deploy | Developer sets `SITE_URL` as a Workers Builds build variable (not a runtime variable; static-asset Workers have none) |

## 2. Blocked On Developer

Nothing blocks development. Decisions pending: OQ-9 (comments/analytics, default none), OQ-14 (command palette, default later).

## 3. NEXT STEP

1. Merge `fix/stack-layout-shift`, then re-run PageSpeed Insights on desktop. Last production run (2026-12-25): mobile 100, desktop 94 with CLS 0.144, which this fix addresses.
2. Check on real devices: the board backdrop's animation smoothness and horizon fade, the knight's jump and follow on a trackpad and a phone, and tapping to skip the cover.
3. Review the `feat/projects` wording; update the HoldMeToIt page once duels merges upstream. Then merge `feat/about`. `/blog` is a placeholder until there is a first post. One real project write-up will do more for visitors than any visual change.

## 4. Session Log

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

### Session 9 — 2026-12-21
- Replaced the torn cover with a rug cover that opens from side to side (ADR-029) on `feat/tear-intro`: a tiled 16 KB wool weave, a chessboard border, a split knight medallion, a stitched seam and fringe.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test`, `build`; the opening at exact times on desktop and a 390px phone. In a GPU-less Lighthouse lab the rug cover is heavier than the torn one (mean TBT about 3.6 s against about 1.9 s; 1.2 s with no cover), so the cost is the two large layers and not the texture. Not verified: a real GPU, real touch.

## 5. Deviations & Notes

- The companion knight needs motion: with reduced motion or scripting off the board is a still frame and no companion appears (ADR-030).
- The Stack rows keep a gutter for the knight (`has-companion`) so it never covers a name.
- Vanta.js was declined (ADR-024); the dot paper that swells near the pointer replaces it.
- Smooth scrolling and scroll effects wait for the first input or 4 s, to keep the page interactive early.
- The cover plays once per tab session, is skipped by any click, key, wheel or touch, and never shows with reduced motion or scripting off. `?cover` replays it (ADR-029).
- Animating `clip-path` for the tear was tried and dropped: it repaints the screen every frame. Keep the pieces transform-only.
