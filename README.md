<div align="center">

# ♞ Harsh Singh

**A portfolio played on a chessboard.**

[**Visit the site**](https://harsh-portfolio.singhharsh25032008.workers.dev)

![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?logo=cloudflare&logoColor=white)
![Nix](https://img.shields.io/badge/Nix-5277C3?logo=nixos&logoColor=white)

</div>

## The opening

- **A live knight’s tour** plays out on the home page, one square at a time.
- **The knight jumps off the board** and follows you down to the stack.
- **A 3D chessboard floor** glides behind the page, built with CSS alone.
- **Project case studies** with a technology filter.
- **Motion that knows when to stop:** reduced-motion settings are respected.

## The map

| Route | What’s there |
| :-- | :-- |
| `/` | Hero, stack and featured projects |
| `/projects` | Every project, filterable by technology |
| `/about` | Who I am and what I work with |
| `/blog` | Coming soon |

## Under the hood

Astro with TypeScript, Tailwind CSS 4 and MDX content collections. GSAP and Lenis drive the scrolling. Vitest covers the logic, and the static build is served by Cloudflare Workers.

## Run it

You need Node 22 and pnpm. With Nix and direnv, `direnv allow` provides both.

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

Before opening a pull request:

```bash
pnpm check && pnpm lint && pnpm format:check && pnpm test && pnpm build
```

## Add a project

Create `src/content/projects/<slug>.mdx`. The filename becomes the URL.

```yaml
---
title: My project
summary: One line, 160 characters at most
stack: [Kotlin, Jetpack Compose]
repo: https://github.com/you/project # optional
featured: true # shows on the home page
order: 3
status: shipped # shipped, in-progress or archived
---
```

## How it’s built

This site is built mostly with AI assistance, under a written protocol that keeps decisions from drifting.

| File | What it governs |
| :-- | :-- |
| [`AGENTS.md`](AGENTS.md) | Stack, rules, Git workflow and quality gates |
| [`DESIGN.md`](DESIGN.md) | Palette, type and motion |
| [`FEATURES.md`](FEATURES.md) | Routes and content model |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Ratified decisions |
| [`ROADMAP.md`](ROADMAP.md) | Phases |
| [`HANDOFF.md`](HANDOFF.md) | Current state and next step |

Work goes from a short-lived branch to `dev` by squash merge, after CI and CodeRabbit review. Releasing is a fast-forward of `main`, which deploys the site.

<details>
<summary>Deploy settings (Cloudflare Workers Builds)</summary>

- Build command: `pnpm build`
- Deploy command: `npx wrangler deploy`
- Non-production branches: `npx wrangler preview`
- Build variable: `SITE_URL`, set to the live URL
- Production branch: `main`

</details>

## License

Code is [MIT](LICENSE). Written content is © Harsh Singh, all rights reserved.
