# DECISIONS.md — Ratified Decisions & Open Questions

> Agents: if a task depends on an open question, ask the developer. Each question has a recommended default so work can continue if the developer says "your call".
> **Last Updated:** 2026-12-28 (Session 12)

## Ratified Decisions

| ID | Decision | Date | Rationale |
| :-- | :-- | :-- | :-- |
| ADR-001 | Astro 7 static site, TypeScript strict, Tailwind 4, MDX content collections | 2026-12-19 | Content-first; minimal JS; blog = files in git; host-agnostic |
| ADR-002 | Dark-only v1, palette "Midnight Ink & Ember" (tokens in `DESIGN.md`) | 2026-12-19 | Confirmed by the developer "for now"; tokens make later changes cheap |
| ADR-004 | Fonts: Geist (UI), Geist Mono (meta/code), Newsreader (blog prose), self-hosted | 2026-12-19 | Personality in the reading experience, no third-party requests |
| ADR-005 | pnpm + Node 22 LTS, GitHub Actions CI | 2026-12-19 | Reproducible and standard |
| ADR-006 | Handoff-driven workflow (AGENTS/DESIGN/FEATURES/ROADMAP/HANDOFF/CHANGELOG), modeled on holdmetoit but slimmed | 2026-12-19 | Prevent drift across AI sessions without doc bloat |
| ADR-008 | Personal motifs: **chess, maths, terminal aesthetic**, used with restraint | 2026-12-19 | Developer's choice (OQ-6) |
| ADR-009 | Hosting on **Cloudflare**, no custom domain at launch (free provided subdomain) | 2026-12-19 | Developer's choice |
| ADR-010 | Public GitHub repo; MIT for code; all rights reserved for blog posts | 2026-12-19 | Developer agreed to proposed defaults (OQ-3) |
| ADR-011 | Launch projects: **HoldMeToIt** and **Suraksha Mitra** only; **no resume page**. HoldMeToIt is described as general contribution (bug fixes, features), no lead-role claim | 2026-12-19 | Developer's choice |
| ADR-013 | Deploy on **Cloudflare Workers Static Assets** with Workers Builds (not Pages) | 2026-12-19 | Cloudflare recommends it for new static sites; Developer agreed; account created |
| ADR-003 | Hero effect: **Knight's Tour**, Canvas 2D knight on a faint chessboard via Warnsdorff's rule, terminal-style move caption | 2026-12-19 | Chess-themed hero confirmed by the developer. Spec in `DESIGN.md` §5 |
| ADR-007 | Blog math via build-time **KaTeX** (`remark-math`, `rehype-katex`) | 2026-12-19 | Developer confirmed; CSS loads only on pages with math |
| ADR-014 | Site name **Harsh Singh**, playful alias "Chessman" in small touches | 2026-12-19 | Developer's choice |
| ADR-015 | Dev env: **Nix flake devShell + nix-direnv** (not devenv) | 2026-12-19 | Fewer moving parts than devenv, no extra CLI to maintain, works naturally on NixOS |
| ADR-016 | Skills shown in two tiers, "Working with" vs "Exploring" (AGENTS L11) | 2026-12-19 | Keeps the site truthful and defensible in interviews |
| ADR-017 | Fixed comment style in `AGENTS.md` §12 (concise, why-not-what, no emojis or decoration, per-file-type syntax) | 2026-12-19 | Developer's rule |
| ADR-018 | Public email shown on the site; Suraksha Mitra role listed as Android developer | 2026-12-19 | Developer's choice |
| ADR-019 | Branching: `feat/*` -> PR into `dev` (CodeRabbit review, squash merge) -> `main` by fast-forward, which deploys. No direct commits to `dev` or `main` | 2026-12-19 | Developer's workflow; squash keeps `dev` to one commit per feature, and the PR title and bullets become the commit message |
| ADR-020 | TypeScript held at 6.x, not 7.x. `pnpm peers check` showed `@astrojs/check` (Volar) and `typescript-eslint` require TypeScript below 7 | 2026-12-19 | Keeps `pnpm check` and `pnpm lint` working. Revisit when both tools support 7 |
| ADR-021 | `packageManager` pinned to `pnpm@12.30.1`; Astro scaffold uses the `strict` tsconfig, Vitest for unit tests, Prettier ignoring `*.md` and `src/content/` | 2026-12-19 | Reproducible installs and CI; docs and posts are not auto-formatted |
| ADR-033 | Remove the intro cover (the rug) and its image; the home page opens directly with the CSS hero intro. Supersedes ADR-028 and ADR-029 | 2026-12-28 | Developer's direction |
| ADR-032 | Add a dark theme that follows the device setting (`prefers-color-scheme`), with no toggle: neutral charcoal with the same orange, not required to echo the light palette. The ticker, contact and footer use `night` tokens so they stay dark in both | 2026-12-28 | Developer asked for dark-theme support, and rejected a blue-black version as greenish. Token overrides only, so components need no theme logic; the canvas and dot field re-read colours on a live switch |
| ADR-031 | Home page backdrop: a chessboard floor in CSS 3D perspective that glides toward the viewer, fixed behind the page. No JavaScript, no WebGL; only `transform` moves, and it holds still with reduced motion | 2026-12-25 | Developer asked for a 3D chessboard animation. Three.js and WebGL stay ruled out (ADR-024). In a GPU-less lab it adds blocking time, so check it on a real device |
| ADR-030 | Remove the pinned Tour section. The live hero board stays; on scroll its knight jumps out from wherever it is at that moment, stands beside each Stack row, leaves after the last one and returns to the board, where the tour resumes | 2026-12-23 | Developer's direction: no forced viewing of 64 hops. The board freezes and hides its own knight while the companion is out, so there is only ever one knight |
| ADR-022 | Knight's Tour tie-break is farthest from the board center, then lowest index; a hover or tap restarts the tour from the chosen square | 2026-12-19 | Lowest-index tie-break strands the knight from 3 start squares, this one completes from all 64 (unit-tested). A fresh tour from the target always finishes, which resuming mid-tour cannot guarantee |
| ADR-023 | Redesign to the Studio theme: light proof-sheet look (cool paper, blue-black ink, cadmium-orange signal) with Hedvig Letters Serif for display and Geist for text. Adds `@fontsource/hedvig-letters-serif` (self-hosted display face, no runtime JS). Supersedes the visual system in `DESIGN.md` | 2026-12-19 | Developer chose direction B from the Hallmark deal and the reviewer's findings: the dark look read as the generated default below the hero. The chess motif, terminal voice and Knight's Tour stay |
| ADR-024 | Add `gsap` (with ScrollTrigger and SplitText) and `lenis`, loaded lazily after first paint, for scroll choreography and smooth scrolling. Removes the animation-library ban in AGENTS section 3. Vanta.js and Three.js are declined | 2026-12-19 | Developer asked for an animated, memorable site. Vanta needs Three.js (about 150 KB gzipped) and its 3D backgrounds fight the printed look, so a 1 KB canvas dot field gives the cursor-reactive feel instead |
| ADR-025 | JS budget on `/` raised from 50 KB to 90 KB gzipped (AGENTS L2). The first-screen intro is CSS only, animation libraries load after idle, and Lighthouse mobile stays at 95 or above | 2026-12-19 | GSAP, ScrollTrigger, SplitText and Lenis alone are about 50 KB. Content stays visible without JavaScript and with reduced motion |
| ADR-026 | Skills are shown as one list, not two tiers. Supersedes ADR-016 and AGENTS L11 | 2026-12-19 | Developer's decision. Every entry is still attested by the developer; moving or removing one needs their say-so |
| ADR-027 | Home positioning is "Full stack Android developer". Supersedes ADR-012 | 2026-12-19 | Developer's wording: short and concise, and it matches the Suraksha Mitra Android role in ADR-018 |
| ADR-029 | Replace the torn cover with a rug cover: two woven panels with a chessboard border and a knight medallion part from the center and slide to the sides. Pieces only move with `transform`. Supersedes ADR-028 | 2026-12-21 | Developer asked for a cover that opens from side to side with a rug or plastic texture; the rug was chosen. The texture is one 16 KB tiled WebP; the rest is CSS. Played in a GPU-less Lighthouse lab it costs more than the torn cover (mean TBT about 3.6 s against about 1.9 s), so check it on a real device |
| ADR-028 | (Superseded by ADR-029) Open the home page with a torn dark cover: a small slit, then four petals peel away. Pre-cut pieces that only move with `transform`; plays once per tab session; any input skips it; reduced motion and scripting off never see it | 2026-12-20 | Developer asked for an intro where a tear in a cover opens to reveal the site. Animating `clip-path` repainted the screen every frame (lab TBT 6.9 s); moving pre-cut pieces costs about 0.8 s in the same lab |
| ADR-012 | Home positioning leads with backend / distributed systems (working with Kotlin and Spring Boot; exploring Redis, Kafka and others) | 2026-12-19 | Developer's choice (OQ-10) |

## Open Questions (need developer)

| ID | Question | Recommended default | Blocks |
| :-- | :-- | :-- | :-- |
| OQ-9 | **Comments and analytics?** | None at launch | Blog polish |
| OQ-14 | **Command palette** (`Ctrl+K`) in Phase 3? | Later, low priority | Phase 3 |
