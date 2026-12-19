# ROADMAP.md — Phases & Milestone Gates

> **Last Updated:** 2026-12-19. Status: Phase 0 in progress (Session 2).

## Phase 0 — Foundation `[P0]`

- [x] Governance docs: AGENTS, DESIGN, FEATURES, ROADMAP, HANDOFF, CHANGELOG, README, DECISIONS
- [x] Stack and palette proposed
- [x] Hosting = Cloudflare Workers; no custom domain; public repo; name, hero, KaTeX decided
- [x] Repo bootstrap files (Nix flake, CI, config) provided
- [ ] Developer creates the GitHub repo and pushes the bootstrap
- [ ] Connect repo to Cloudflare Workers Builds
- [x] Scaffold Astro 7 project, tokens in `global.css`, fonts, lint/format/test tooling
- [x] CI workflow (check, lint, test, build); runs for real now that `package.json` exists
- [ ] Deploy a "hello world" to Cloudflare on the free `*.workers.dev` URL

**Gate 0:** CI green on `main`, empty site deployed, all verification commands in `AGENTS.md` §10 work.

## Phase 1 — Core Site `[P1]`

- Base layout, header/footer, 404
- Home with Knight's Tour hero and terminal prompt (with reduced-motion + no-JS fallbacks; pure logic unit-tested)
- About, Projects list + detail pages (HoldMeToIt, Suraksha Mitra), blog list + post page (MDX, Shiki)
- SEO basics, sitemap, robots

**Gate 1:** Lighthouse ≥ 95 (mobile) on `/` and a post; 360px clean; axe has zero serious violations; first real post published.

## Phase 2 — Blog Polish `[P2]`

Tags, RSS, TOC, heading anchors, code copy button, prev/next, default OG image.

**Gate 2:** a post can be written, previewed, and published by adding one file (AGENTS L10).

## Phase 3 — Extras `[P3]`

Pagefind search, per-post OG images, FEN chess diagrams, command palette, `/uses`, view transitions, optional analytics (ADR first).

## Later / Maybe

Light theme · newsletter · series pages · comments.
