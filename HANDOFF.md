# HANDOFF.md — Operational Relay (Living Document)

> **Project:** Portfolio + blog
> **Last Updated:** 2026-12-19 (Session 7)
> **Governance:** pruned every session per AGENTS.md §8. Keep only the last 3 sessions in detail.

## 1. Current State

| Item | Status |
| :-- | :-- |
| Governance docs | Up to date |
| Scaffold | Merged into `dev` (PR #1) |
| Pages | `/` (hero, ticker, pinned tour, stack, contact), `/404` (stalemate), `robots.txt`, sitemap |
| Tokens, fonts, layout | Tokens in `global.css`; Geist and Geist Mono loaded; Newsreader installed but unused until the blog |
| Knight's Tour hero | Built on `feat/knights-tour`, awaiting PR into `dev`. Logic in `src/lib/knights-tour.ts` (17 tests); island in `src/components/islands/KnightsTour.astro` (about 3.0 KB gzipped) |
| Blog, projects, about | Not started (nav list in `src/lib/site.ts` is empty until pages exist) |
| Deploy | Developer sets `SITE_URL` as a Workers Builds build variable (not a runtime variable; static-asset Workers have none) |

## 2. Blocked On Developer

Nothing blocks development. Decisions pending: OQ-9 (comments/analytics, default none), OQ-14 (command palette, default later).

## 3. NEXT STEP

1. Open the PR for `feat/studio-redesign` into `dev`. It builds on `feat/knights-tour`, so merge that first or open one PR for both. Then run PageSpeed Insights on the preview deploy: the lab numbers below came from a sandbox with no GPU.
2. If mobile performance is under 95 on real hardware, move the hero board from canvas to SVG plus the Web Animations API (compositor-driven, no per-frame JS).
3. Check on real devices: touch steering of the board, Lenis feel on a trackpad and a phone, the pinned Tour on short screens.
4. Then `feat/projects`, `feat/blog`, `feat/about`. One real project write-up will do more for visitors than any visual change.

## 4. Session Log

### Session 7 — 2026-12-19
- Reviewed the site with unslop-anything (18/24), then redesigned it to the Hallmark Studio theme with GSAP, ScrollTrigger, SplitText and Lenis (ADR-023 to ADR-027).
- Rebuilt the hero board for the light plate: cached board layer, 25 fps, pixel density capped at 1.25, started after load.
- Verified in the sandbox: `check`, `lint`, `format:check`, `test`, `build`; Hallmark sloplint (static and render tiers) clean; real Chromium screenshots at 375, 1440 and 1920, reduced motion, scripting off and the 404; Lighthouse accessibility, best practices and SEO 100. Performance in a GPU-less lab: mobile 81, desktop in the high 60s to 70s, JS 58.9 KB gzipped of the 90 KB budget. Not verified: real devices, real touch input, a screen reader.

### Session 6 — 2026-12-19
- Built the Knight's Tour hero on `feat/knights-tour`: tested pure logic first, then the canvas island, scrim and no-JS/reduced-motion handling.
- Chose a center-distance tie-break because lowest-index strands the knight from three start squares (ADR-022).
- Verified in the sandbox: `check`, `lint`, `format:check`, `test`, `build`; island run end to end in jsdom with a fake clock (full tour, restart, hover steering, reduced motion) and rendered frames with a native canvas. Not verified: a real browser, real touch input, Lighthouse.

### Session 5 — 2026-12-19
- Built the Astro 7 scaffold on `feat/scaffold`: config, strict TypeScript, Tailwind 4 tokens, fonts, base layout, header, footer, home, 404, robots, sitemap, ESLint, Prettier, Vitest.
- Held TypeScript at 6.x (ADR-020) because Volar and typescript-eslint reject 7.x. Pinned `packageManager` to pnpm 12.30.1; nixpkgs may ship an older pnpm, which then switches versions itself (needs network).
- Suraksha Mitra question closed: the developer built the whole Android app (FEATURES.md).
- Cloudflare build failed on `wrangler preview` (no `previews` block, and the dashboard build command was empty); added `"previews": {}` and documented the dashboard settings in the README.
- Not verified: visual rendering in a browser (no browser in the sandbox) and the Nix flake.

## 5. Deviations & Notes

- Board squares are drawn as dark squares at about 60% `surface-raised` (light squares empty), not the literal 4% in `DESIGN.md` section 5, which would be close to invisible on the canvas.
- Hover or tap restarts the tour from the chosen square instead of resuming mid-tour (ADR-022).
- Hover steering is ignored over the hero copy (`data-hero-copy`) so reading never moves the knight.
- The static fallback is hidden once the canvas starts (`data-ready`).
- Vanta.js was declined (ADR-024); the dot paper that swells near the pointer replaces it.
- Smooth scrolling and scroll effects wait for the first input or 4 s, to keep the page interactive early.
