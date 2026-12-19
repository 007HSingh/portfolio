# Portfolio

Personal portfolio and blog, built mostly with AI assistance under a documented protocol.

> **Status:** Phase 0 (foundation). No application code yet. See `HANDOFF.md`.

## Read These First

| File | What it governs |
| :-- | :-- |
| `AGENTS.md` | Stack, laws, git rules, quality gates, when to ask |
| `DESIGN.md` | Palette, typography, motion, the home-page effect |
| `FEATURES.md` | Routes, content model, behavior |
| `docs/DECISIONS.md` | Ratified decisions and open questions |
| `ROADMAP.md` | Phases and gates |
| `HANDOFF.md` | Current state and the exact next step |

## Stack

Astro · TypeScript · Tailwind CSS 4 · MDX content collections · Vitest · Playwright · pnpm. Static output hosted on Cloudflare Workers (free `*.workers.dev` URL). Dev environment: Nix flake + direnv.

## First-Time Setup (NixOS / any Nix machine)

The bootstrap is the only commit made straight on `main`. After it, all work follows the branch workflow below.

```bash
git init -b main
git config commit.template .gitmessage
git add -A                  # flakes only see tracked files
nix flake lock              # creates flake.lock
git add flake.lock
git commit -F - <<'MSG'
chore: bootstrap project governance and dev environment

- Add governance docs (AGENTS, DESIGN, FEATURES, ROADMAP, HANDOFF, CHANGELOG)
- Add Nix flake dev shell with direnv, Node 22 and pnpm, plus flake.lock
- Add CI workflow, Dependabot, CODEOWNERS and PR template
- Add CodeRabbit config, commit message template and editor config
- Add Prettier and git attribute config, MIT license, wrangler template
MSG

direnv allow                # enters the dev shell
node -v                     # must satisfy Astro's engines field (>= 22.23.4 at time of writing)
```

Create the GitHub repo, push `main`, then create `dev`:

```bash
gh repo create portfolio --public --source=. --remote=origin --push
git switch -c dev
git push -u origin dev
```

Then follow the settings checklist under Git Workflow (default branch `dev`, branch protection, CodeRabbit app, Cloudflare production branch `main`).

If `node -v` is older than Astro requires, do this on a feature branch: `git switch -c chore/nix-update dev`, run `nix flake update`, commit `flake.lock`, and open a PR into `dev`.

### NixOS notes

- Playwright (Phase 2+): npm-downloaded browsers do not run on NixOS. When e2e tests are added, the flake will provide browsers via `playwright-driver.browsers`, and the `@playwright/test` version must match nixpkgs' `playwright-driver`. CI runs the e2e suite on Ubuntu, so local e2e is optional.
- Deploys use Cloudflare Workers Builds (connected to the GitHub repo in the Cloudflare dashboard), so local `workerd` is never needed. Use `astro preview` to check the static build.
- CI uses `actions/setup-node` and pnpm, not Nix, on purpose.
- `package.json` pins `pnpm@12.30.1`. If nixpkgs ships an older pnpm, pnpm downloads the pinned version itself on first run, so the first command needs network access.

## Local Development (after scaffold)

```bash
pnpm install
pnpm dev           # http://localhost:4321
pnpm check && pnpm lint && pnpm test && pnpm build
```

## Deploy

Cloudflare dashboard -> Workers & Pages -> create from Git -> pick this repo, then check the build settings:

- **Build command:** `pnpm build` (the build log must show it running, otherwise `dist/` is missing)
- **Deploy command (production branch):** `npx wrangler deploy`
- **Non-production branch deploy command:** `npx wrangler preview`, which requires the `previews` block in `wrangler.jsonc` (kept empty on purpose); `npx wrangler versions upload` is the older alternative
- **Build variable:** `SITE_URL` set to the live `*.workers.dev` URL, so canonical links and the sitemap are correct
- **Production branch:** `main`, so only pushes to `main` deploy to the live site; other branches get previews

## Git Workflow

```text
feat/<slice> -> PR into dev -> CodeRabbit review + CI -> squash merge -> dev -> ff-only to main -> deploy
```

- Work happens on short-lived branches cut from `dev`; nobody commits directly to `dev` or `main`.
- Suggested GitHub settings: make `dev` the default branch so new PRs target it and CodeRabbit reviews them, and protect `dev` and `main` (require PR and passing CI on `dev`).
- Install the CodeRabbit GitHub app on the repo; `.coderabbit.yaml` carries the project rules.
- Full rules: `AGENTS.md` section 6.

## Writing a Blog Post (after scaffold)

Create `src/content/blog/<slug>.mdx` with frontmatter (`title`, `description`, `pubDate`, `tags`, optional `draft: true`). The slug is the filename and must never change after publishing.
