# Changelog

Notable changes, newest first, grouped by ISO date. Tag visitor-visible changes `[user]`; leave tooling/infrastructure untagged.

## 2026-12-19

### Astro scaffold [internal]
Added the Astro 7 project with Tailwind 4 tokens, base layout, home page with static hero fallback, 404 page, sitemap and robots, plus lint, format and unit-test tooling.

### Comment style and CI versions [internal]
Added fixed comment style (AGENTS.md section 12). CI uses checkout v7 and setup-node v7.

### Decisions ratified, hero changed to Knight's Tour [internal]
Hosting set to Cloudflare Workers, launch projects set to HoldMeToIt and Suraksha Mitra, motifs set to chess, maths, terminal.

### Repo bootstrap files added [internal]
Nix flake + direnv dev environment, CI workflow, Dependabot, editor/format config, MIT license, wrangler config template.

### Project governance created [internal]
Added AGENTS, DESIGN, FEATURES, ROADMAP, HANDOFF, DECISIONS, README. Stack locked: Astro, TypeScript, Tailwind 4, MDX.
