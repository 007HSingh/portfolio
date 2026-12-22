# HANDOFF.md — Operational Relay (Living Document)

> **Project:** Portfolio + blog
> **Last Updated:** 2026-12-21 (Session 9)
> **Governance:** pruned every session per AGENTS.md §8. Keep only the last 3 sessions in detail.

## 1. Current State

| Item | Status |
| :-- | :-- |
| Governance docs | Up to date |
| Scaffold | Merged into `dev` (PR #1) |
| Pages | `/` (cover intro, hero, ticker, pinned tour, stack, contact), `/404` (stalemate), `robots.txt`, sitemap |
| Tokens, fonts, layout | Tokens in `src/styles/tokens.css`; the layout loads Hedvig Letters Serif and Geist; Geist Mono and Newsreader are installed but not loaded (Newsreader waits for the blog) |
| Knight's Tour hero | Merged into `dev` (PR #3). Logic in `src/lib/knights-tour.ts` (17 tests); canvas island in `src/components/islands/KnightsTour.astro`; scroll-scrubbed tour in `src/components/home/Tour.astro` |
| Cover intro | Rug cover on `feat/rug-cover` (ADR-029), replacing the torn cover: `src/components/home/Cover.astro` and the tiled weave in `src/assets/rug-weave.webp`. Two panels that only move with `transform` |
| Blog, projects, about | Not started (nav list in `src/lib/site.ts` is empty until pages exist) |
| Deploy | Developer sets `SITE_URL` as a Workers Builds build variable (not a runtime variable; static-asset Workers have none) |

## 2. Blocked On Developer

Nothing blocks development. Decisions pending: OQ-9 (comments/analytics, default none), OQ-14 (command palette, default later).

## 3. NEXT STEP

1. Merge PR #4 (`feat/studio-redesign` into `dev`) once CI is green. Then open the PR for `feat/tear-intro` into `dev`, and run PageSpeed Insights on the preview deploy: the lab numbers in the session log came from a sandbox with no GPU.
2. If mobile performance is under 95 on real hardware, the two costs are the hero canvas board and the cover. Move the board to SVG plus the Web Animations API (compositor-driven, no per-frame JS). Option A from the animation review (ring moiré in the hero, plus a draw-once tour plate instead of the pinned scrub) is the larger fix and still awaits a decision.
3. Check on real devices: touch steering of the board, Lenis feel on a trackpad and a phone, the pinned Tour on short screens, and tapping to skip the cover.
4. Then `feat/projects`, `feat/blog`, `feat/about`. One real project write-up will do more for visitors than any visual change.

## 4. Session Log

### Session 9 — 2026-12-21
- Replaced the torn cover with a rug cover that opens from side to side (ADR-029) on `feat/rug-cover`: a tiled 16 KB wool weave, a chessboard border, a split knight medallion, a stitched seam and fringe, and a `?cover=plastic` vinyl variant.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test`, `build`; the opening at exact times on desktop and a 390px phone. In a GPU-less Lighthouse lab the rug cover is heavier than the torn one (mean TBT about 3.6 s against about 1.9 s; 1.2 s with no cover) and the plastic variant costs the same, so the cost is the two large layers and not the texture. Not verified: a real GPU, real touch.

### Session 8 — 2026-12-20
- Added the torn cover intro on `feat/tear-intro` (ADR-028), branched from `feat/studio-redesign`. First built with an animated `clip-path` hole, which looked right but repainted the screen every frame (lab TBT 6.9 s); rebuilt as six pre-cut pieces that only move with `transform`, each in its own tight box.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test` (27 pass), `build`; Hallmark sloplint clean; the tear at exact times on desktop and a 390px phone; once per session, click to skip, reduced motion and scripting off. Lighthouse mobile in a GPU-less lab: about 70 to 76 with the cover (TBT 1.2 to 2.6 s across runs) against 81 without it. Not verified: a real GPU, real touch.

### Session 7 — 2026-12-19
- Reviewed the site with unslop-anything (18/24), then redesigned it to the Hallmark Studio theme with GSAP, ScrollTrigger, SplitText and Lenis (ADR-023 to ADR-027).
- Rebuilt the hero board for the light plate: cached board layer, 25 fps, pixel density capped at 1.25, started after load.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test`, `build`; Hallmark sloplint (static and render tiers) clean; real Chromium screenshots at 375, 1440 and 1920, reduced motion, scripting off and the 404; Lighthouse accessibility, best practices and SEO 100. Performance in a GPU-less lab: mobile 81, desktop in the high 60s to 70s, JS 58.9 KB gzipped of the 90 KB budget. Not verified: real devices, real touch input, a screen reader.


## 5. Deviations & Notes

- Hover or tap restarts the tour from the chosen square instead of resuming mid-tour (ADR-022).
- The static fallback is hidden once the canvas starts (`data-ready`).
- Vanta.js was declined (ADR-024); the dot paper that swells near the pointer replaces it.
- Smooth scrolling and scroll effects wait for the first input or 4 s, to keep the page interactive early.
- The cover plays once per tab session, is skipped by any click, key, wheel or touch, and never shows with reduced motion or scripting off. `?cover` replays it and `?cover=plastic` shows the vinyl variant (ADR-029).
- Animating `clip-path` for the tear was tried and dropped: it repaints the screen every frame. Keep the pieces transform-only.
