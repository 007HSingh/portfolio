# HANDOFF.md — Operational Relay (Living Document)

> **Project:** Portfolio + blog
> **Last Updated:** 2026-12-23 (Session 10)
> **Governance:** pruned every session per AGENTS.md §8. Keep only the last 3 sessions in detail.

## 1. Current State

| Item | Status |
| :-- | :-- |
| Governance docs | Up to date |
| Scaffold | Merged into `dev` (PR #1) |
| Pages | `/` (cover intro, hero, ticker, stack with companion knight, contact), `/404` (stalemate), `robots.txt`, sitemap |
| Tokens, fonts, layout | Tokens in `src/styles/tokens.css`; the layout loads Hedvig Letters Serif and Geist; Geist Mono and Newsreader are installed but not loaded (Newsreader waits for the blog) |
| Knight | Static hero board (`src/components/home/Board.astro`) plus a companion that follows the scroll (`src/lib/companion.ts`, 7 tests; `src/scripts/companion.ts`), on `feat/tour-replacement` (ADR-030). Tour logic in `src/lib/knights-tour.ts` still draws the board; its path-finding helpers are now unused |
| Cover intro | Rug cover on `feat/tear-intro`, PR #5 (ADR-029), replacing the torn cover: `src/components/home/Cover.astro` and the tiled weave in `src/assets/rug-weave.webp`. Two panels that only move with `transform` |
| Blog, projects, about | Not started (nav list in `src/lib/site.ts` is empty until pages exist) |
| Deploy | Developer sets `SITE_URL` as a Workers Builds build variable (not a runtime variable; static-asset Workers have none) |

## 2. Blocked On Developer

Nothing blocks development. Decisions pending: OQ-9 (comments/analytics, default none), OQ-14 (command palette, default later).

## 3. NEXT STEP

1. Open the PR for `feat/tour-replacement` into `dev`, then run PageSpeed Insights on the preview deploy: the lab numbers below came from a sandbox with no GPU.
2. Check on real devices: the knight's jump and follow on a trackpad and a phone, and tapping to skip the cover.
3. Delete the unused path-finding helpers in `src/lib/knights-tour.ts` (`shortestKnightPath`, `squareFromScreenCell`) unless an interactive board is wanted later.
4. Then `feat/projects`, `feat/blog`, `feat/about`. One real project write-up will do more for visitors than any visual change.

## 4. Session Log

### Session 10 — 2026-12-23
- Removed the pinned Tour and the canvas hero board; added the companion knight (ADR-030) on `feat/tour-replacement`, branched from `dev`.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test` (29 pass), `build`; a full scroll down and back on desktop and a 390px phone, plus reduced motion and scripting off. Lighthouse mobile in a GPU-less lab: 70 to 71, TBT 2.2 to 3.1 s; JS 57.2 KB gzipped. Not verified: a real GPU, real touch.

### Session 9 — 2026-12-21
- Replaced the torn cover with a rug cover that opens from side to side (ADR-029) on `feat/tear-intro`: a tiled 16 KB wool weave, a chessboard border, a split knight medallion, a stitched seam and fringe.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test`, `build`; the opening at exact times on desktop and a 390px phone. In a GPU-less Lighthouse lab the rug cover is heavier than the torn one (mean TBT about 3.6 s against about 1.9 s; 1.2 s with no cover), so the cost is the two large layers and not the texture. Not verified: a real GPU, real touch.

### Session 8 — 2026-12-20
- Added the torn cover intro on `feat/tear-intro` (ADR-028), branched from `feat/studio-redesign`. First built with an animated `clip-path` hole, which looked right but repainted the screen every frame (lab TBT 6.9 s); rebuilt as six pre-cut pieces that only move with `transform`, each in its own tight box.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test` (27 pass), `build`; Hallmark sloplint clean; the tear at exact times on desktop and a 390px phone; once per session, click to skip, reduced motion and scripting off. Lighthouse mobile in a GPU-less lab: about 70 to 76 with the cover (TBT 1.2 to 2.6 s across runs) against 81 without it. Not verified: a real GPU, real touch.

## 5. Deviations & Notes

- The companion knight needs motion: with reduced motion or scripting off it stays on the hero board (ADR-030).
- The Stack rows keep a gutter for the knight (`has-companion`) so it never covers a name.
- Vanta.js was declined (ADR-024); the dot paper that swells near the pointer replaces it.
- Smooth scrolling and scroll effects wait for the first input or 4 s, to keep the page interactive early.
- The cover plays once per tab session, is skipped by any click, key, wheel or touch, and never shows with reduced motion or scripting off. `?cover` replays it (ADR-029).
- Animating `clip-path` for the tear was tried and dropped: it repaints the screen every frame. Keep the pieces transform-only.
