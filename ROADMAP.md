# ROADMAP.md — Phases & Milestone Gates

> **Last Updated:** 2026-12-29. Status: core site built; blog waits for a first post.

## Phase 0 — Foundation `[P0]`

- [x] Governance docs: AGENTS, DESIGN, FEATURES, ROADMAP, HANDOFF, CHANGELOG, README, DECISIONS
- [x] Stack and palette proposed
- [x] Hosting = Cloudflare Workers; no custom domain; public repo; name, hero, KaTeX decided
- [x] Repo bootstrap files (Nix flake, CI, config) provided
- [x] Developer creates the GitHub repo and pushes the bootstrap
- [x] Connect repo to Cloudflare Workers Builds
- [x] Scaffold Astro 7 project, tokens in `global.css`, fonts, lint/format/test tooling
- [x] CI workflow (check, lint, test, build); runs for real now that `package.json` exists
- [x] Deploy a "hello world" to Cloudflare on the free `*.workers.dev` URL

**Gate 0:** CI green on `main`, empty site deployed, all verification commands in `AGENTS.md` §10 work.

## Phase 1 — Core Site `[P1]`

- [x] Base layout, header/footer, 404
- [x] Home with the Knight's Tour hero, reduced-motion and no-JS fallbacks, tested logic
- [x] About, Projects list and detail pages (HoldMeToIt, Suraksha Mitra)
- [x] SEO basics, default social image, `Person` data, sitemap, robots
- [ ] Blog list and post page (`/blog` is a placeholder)

**Gate 1:** Lighthouse ≥ 95 (mobile) on `/` and a post; 360px clean; axe has zero serious violations; first real post published.

## Phase 2 — Blog Polish `[P2]`

Tags, RSS, TOC, heading anchors, code copy button, prev/next.

**Gate 2:** a post can be written, previewed, and published by adding one file (AGENTS L10).

## Phase 3 — Extras `[P3]`

Pagefind search, per-post OG images, FEN chess diagrams, command palette, `/uses`, view transitions, optional analytics (ADR first).

## Later / Maybe

Newsletter · series pages · comments.
