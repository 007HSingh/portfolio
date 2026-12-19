# HANDOFF.md — Operational Relay (Living Document)

> **Project:** Portfolio + blog
> **Last Updated:** 2026-12-19 (Session 6)
> **Governance:** pruned every session per AGENTS.md §8. Keep only the last 3 sessions in detail.

## 1. Current State

| Item | Status |
| :-- | :-- |
| Governance docs | Up to date |
| Scaffold | Merged into `dev` (PR #1) |
| Pages | `/` (Knight's Tour hero + skills tiers), `/404` (stalemate), `robots.txt`, sitemap |
| Tokens, fonts, layout | Tokens in `global.css`; Geist and Geist Mono loaded; Newsreader installed but unused until the blog |
| Knight's Tour hero | Built on `feat/knights-tour`, awaiting PR into `dev`. Logic in `src/lib/knights-tour.ts` (17 tests); island in `src/components/islands/KnightsTour.astro` (about 3.0 KB gzipped) |
| Blog, projects, about | Not started (nav list in `src/lib/site.ts` is empty until pages exist) |
| Deploy | Developer sets `SITE_URL` as a Workers Builds build variable (not a runtime variable; static-asset Workers have none) |

## 2. Blocked On Developer

Nothing blocks development. Decisions pending: OQ-9 (comments/analytics, default none), OQ-14 (command palette, default later).

## 3. NEXT STEP

1. Open the PR for `feat/knights-tour` into `dev` (CodeRabbit review), then check the hero in a real browser at 360px and desktop: hop arc, caption, hover and tap steering, reduced motion, tab switching.
2. Branch `feat/blog` (content collection, MDX, Shiki, KaTeX, Newsreader prose layout), then `feat/projects`, then `feat/about`.

## 4. Session Log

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

### Session 4 — 2026-12-19
- CI actions updated to checkout v7 and setup-node v7 (versions from a screenshot supplied by the developer); pnpm/action-setup left at v4, unverified.
- Added fixed comment style (AGENTS.md §12, L12, DoD item 9).
- Added Suraksha Mitra summary from its README, Android developer role, and public email.

## 5. Deviations & Notes

- Board squares are drawn as dark squares at about 60% `surface-raised` (light squares empty), not the literal 4% in `DESIGN.md` section 5, which would be close to invisible on the canvas.
- Hover or tap restarts the tour from the chosen square instead of resuming mid-tour (ADR-022).
- Hover steering is ignored over the hero copy (`data-hero-copy`) so reading never moves the knight.
- The static fallback is hidden once the canvas starts (`data-ready`).
