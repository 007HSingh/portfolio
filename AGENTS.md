# AGENTS.md — Engineering Standards & Agent Protocol

> **Project:** Personal portfolio + blog
> **Maintainer model:** Claude does most of the implementation; the developer owns direction and content. Decide like a long-term maintainer: boring, durable, easy to resume after months away.
> **Last Updated:** 2026-12-19

---

## 1. Document Authority Hierarchy

When documents disagree, the higher one wins.

1. `AGENTS.md` (this file): agent behavior, stack laws, git safety, quality gates.
2. `DESIGN.md`: visual identity, tokens, typography, motion, the home-page effect.
3. `FEATURES.md`: routes, page behavior, content model, phase tags.
4. `docs/DECISIONS.md`: ratified decisions (ADR log) and **open questions for the developer**.
5. `ROADMAP.md`: phases and milestone gates.
6. `HANDOFF.md`: current state and the exact next step (living document, pruned every session).
7. `README.md`: onboarding and local setup.

Humans can override any document; agents cannot silently deviate from one. Record deviations in `HANDOFF.md`.

## 2. Pre-Checks (Before Every Task)

1. Read `AGENTS.md`, then `HANDOFF.md` (current state + NEXT STEP).
2. Read `DESIGN.md` for any visual work and `FEATURES.md` for any page or behavior work.
3. Check `docs/DECISIONS.md` for open questions touching the task. If the task depends on an unresolved question, **stop and ask the developer** (see §9).
4. Run `git status` and `git log -n 5`. Inspect the target directory before writing; never assume file contents.
5. Prefer extending existing patterns over inventing new ones.

## 3. Locked Technology Stack

Versions were verified against the npm registry on 2026-12-19. Majors are locked; minors/patches float via the lockfile. Any dependency outside this table needs an ADR in `docs/DECISIONS.md` first.

| Layer | Choice | Locked major | Why |
| :-- | :-- | :-- | :-- |
| Framework | **Astro** (static output) | 7.x | Content-first, ships zero JS by default, islands for the few interactive bits, first-class content collections |
| Language | **TypeScript** (`strict`) | **6.x** | Type safety across components, content schemas, utilities. Held at 6.x because `@astrojs/check` (Volar) and `typescript-eslint` do not support 7.x yet (ADR-020) |
| Styling | **Tailwind CSS** via `@tailwindcss/vite` | 4.x | Tokens live in CSS (`@theme`), no config file drift |
| Content | **MDX** (`@astrojs/mdx`) + Astro **Content Collections** | 8.x | Blog and projects are files in git, validated at build |
| Validation | **Zod** (frontmatter schemas) | 4.x | Bad frontmatter fails the build, not production |
| Code highlighting | **Shiki** (built into Astro) | bundled | Build-time highlighting, zero client JS |
| Fonts | **Fontsource variable**: Geist, Geist Mono, Newsreader | 5.x | Self-hosted, no third-party requests |
| Feeds / SEO | `@astrojs/rss`, `@astrojs/sitemap` | 4.x / 3.x | Standard, low maintenance |
| Search (Phase 3) | **Pagefind** | 1.x | Static, build-time index, no backend |
| Unit tests | **Vitest** | 5.x | Utilities, content helpers, schemas |
| E2E / a11y smoke | **Playwright** (+ axe) | 1.x | Route smoke, no horizontal overflow at 360px, a11y checks |
| Lint / format | **ESLint** + **Prettier** (+ `prettier-plugin-astro`) | 10.x / 3.x | One formatter, enforced in CI |
| Package manager / runtime | **pnpm**, Node **22 LTS** (`.nvmrc`) | — | Reproducible installs |
| CI | **GitHub Actions** | — | Typecheck, lint, test, build on every push |
| Hosting | **Cloudflare Workers (Static Assets)** + Workers Builds (Git-connected), free plan, no custom domain (`*.workers.dev`) | — | Unlimited static requests on the free plan; output stays plain static files so the host remains swappable |
| Dev environment | **Nix flake devShell + nix-direnv** (`flake.nix`, `.envrc`); CI uses `actions/setup-node`, not Nix | — | The developer works on NixOS; one command gives everyone the same Node/pnpm |

> Astro 7 is newer than much of the available documentation; record any surprises in `HANDOFF.md`. Move TypeScript to 7.x only after `pnpm peers check` is clean with it (ADR-020).

### 3.1 Explicitly Rejected

- ❌ **Next.js / SSR frameworks**: a portfolio has no server-side need; static is cheaper, faster, and outlives framework churn.
- ❌ **Heavy client frameworks for the whole site** (React/Vue/Svelte SPA): islands only, and only when a component truly needs state. Default island runtime if ever needed: none (vanilla TS).
- ❌ **A CMS or database** (Contentful, Sanity, Supabase, etc.): content is Markdown/MDX in git.
- ❌ **Three.js / WebGL / Vanta / chess engines**: too heavy for the payoff. Effects use Canvas 2D and plain math (ADR-024).
- ❌ **Server runtime on Cloudflare** (SSR adapter, D1/KV/Workers logic): the site is static. Any backend need requires an ADR.
- ❌ **Animation libraries other than GSAP and Lenis** (Framer Motion, anime.js, Lottie): GSAP with ScrollTrigger and SplitText, plus Lenis, are the only ones allowed (ADR-024).
- ❌ **UI kits** (shadcn, MUI, Bootstrap): bespoke components on tokens; this site is small enough.
- ❌ **Third-party trackers, cookie banners, ad pixels**: privacy-respecting analytics only after an ADR.
- ❌ **Redux/MobX/global client state**: there is no app state here.

## 4. Foundational Laws (Non-Negotiable)

- **L1 · Content is data.** Posts and projects live in `src/content/` with Zod schemas. Pages render content; they never hard-code it.
- **L2 · Static-first, JS-budgeted.** No client JS unless justified. Budget on `/`: **≤ 90 KB gzipped total JS** (ADR-025), animation code loaded after first paint. Lighthouse (mobile) ≥ 95 for Performance, Accessibility, Best Practices, SEO on `/` and a blog post.
- **L3 · Tokens only.** Components use semantic design tokens. No raw hex, no arbitrary `[#rrggbb]` values outside the token file.
- **L4 · Accessibility is a gate.** WCAG 2.2 AA contrast, keyboard navigation, visible focus, semantic landmarks, alt text. Every animation honors `prefers-reduced-motion`.
- **L5 · Permanent URLs.** A published blog slug never changes. Renames require a redirect entry and a CHANGELOG line.
- **L6 · Designed states.** 404, empty blog/project lists, draft hiding, and the no-JS / reduced-motion hero are real, designed states.
- **L7 · No personal-data leakage.** No phone number, home address, government IDs, or private contact details in the repo. Contact = email + public profiles only.
- **L8 · Dependencies are liabilities.** Each new package needs a one-line justification in `docs/DECISIONS.md`. Prefer platform features and small utilities.
- **L9 · Mobile-first.** Every page renders cleanly at 360px with no horizontal overflow.
- **L11 · Honest skills.** The site never claims a technology the developer doesn't actually use. Skills are shown as one list (ADR-026), and every entry is attested by the developer. Adding or removing one needs their say-so.
- **L12 · Fixed comment style.** All comments follow §12 in every file type. No exceptions.
- **L10 · Writing stays frictionless.** Adding a blog post must require only: create one `.mdx` file with valid frontmatter. If a change makes that harder, it needs an ADR.

## 5. Planned Repository Structure

```text
src/
├── content/
│   ├── blog/          # *.mdx, one file per post
│   └── projects/      # *.mdx, one file per project
├── content.config.ts  # Zod schemas (blog, projects)
├── components/        # .astro components; islands in components/islands/
├── layouts/           # BaseLayout, PostLayout
├── pages/             # file-based routes
├── lib/               # pure TS utilities (unit-tested)
└── styles/
    └── global.css     # Tailwind import + design tokens (@theme)
public/                # static assets, favicon, og defaults, resume PDF
docs/                  # DECISIONS.md and per-feature docs when needed
tests/                 # e2e specs
```

## 6. Git Workflow & Safety

- **Branch model:**

| Branch | Purpose | Who updates it |
| :-- | :-- | :-- |
| `main` | Production. Every push deploys to Cloudflare Workers | Only from `dev`, never directly |
| `dev` | Integration branch; all development lands here first | Only by merged pull requests from feature branches |
| `feat/<slice>`, `fix/<slice>`, `content/<post-slug>`, `docs/<topic>`, `chore/<topic>` | One short-lived branch per change, cut from `dev` | The author (human or agent) |

- **Flow:** feature branch (from `dev`) -> pull request into `dev` -> CodeRabbit review -> CI green -> squash merge into `dev` -> later `dev` is brought to `main` with a fast-forward (`git merge --ff-only dev`), which deploys.
- **Agents never commit or push directly to `dev` or `main`.** They work on a feature branch and open a PR with base `dev`.
- **Pull requests:** base branch is `dev`. The PR title follows the commit title format and the description holds the bullet list from section 6.1, because a squash merge uses them as the final commit message.
- **Review:** CodeRabbit reviews every PR. The author addresses each comment (fix it, or reply with a reason) and resolves the thread before merging. CodeRabbit is an aid; the maintainer still decides.
- **Keeping a feature branch current:** merge `dev` into it. Do not rebase or force-push (see forbidden commands below).
- **Releasing to `main`:** only after CI is green on `dev` and the preview looks right. Never skip `dev`.
- **Conventional Commits:** `feat`, `fix`, `docs`, `content`, `refactor`, `test`, `chore`, each with a scope, e.g. `feat(home): add knights tour hero`.
- **Commit message format** (fixed, see 6.1).

### 6.1 Commit Message Format (Fixed)

Every commit has a short title, a blank line, then a bullet list covering **every** change in the commit.

```text
type(scope): short imperative summary

- Concise description of one change
- Concise description of another change
- Concise description of a third change
```

Rules:

- **Title:** `type(scope): summary`, imperative mood ("add", not "added"), lowercase after the colon, no final period, aim for 50 characters, never over 72.
- **Body:** bullets only, no prose paragraphs. One bullet per distinct change, so the bullets together account for everything in the diff.
- **Bullets:** start with `- `, imperative mood, concise (one line each, no final period), name the thing changed and, only when not obvious, the reason.
- A single-change commit still gets one bullet.
- Optional last line after a blank line for references, e.g. `Refs #12`.
- Plain ASCII text only: no emojis or decorative symbols, same as the comment style in section 12.
- One logical change per commit. If the bullets span unrelated topics, split the commit.
- No author names, session numbers, or AI attribution in the message.

Example:

```text
feat(home): add knights tour hero

- Add pure Warnsdorff step and BFS path logic in src/lib/knights-tour.ts
- Add canvas island that draws the board, knight, and fading trail
- Add static fallback for reduced-motion and no-JS visitors
- Add unit tests for tour completion and shortest knight path
```

The repository ships a `.gitmessage` template; enable it with `git config commit.template .gitmessage`.
- **Forbidden:** `git reset --hard`, `git clean -fd`, `git push --force`/`-f`, rewriting `dev` or `main`, committing directly to `dev` or `main`.
- Never commit secrets or `.env` files. `.env.example` documents any variable.
- Never modify the lockfile by hand.

## 7. Definition of Done (per slice)

1. `pnpm check` (Astro/TS type check) exits 0.
2. `pnpm lint` and `pnpm format:check` pass.
3. `pnpm test` passes for any logic added or changed.
4. `pnpm build` succeeds with zero warnings from content schemas.
5. Verified at 360px and desktop; keyboard-navigable; reduced-motion respected.
6. `CHANGELOG.md` updated for anything visible to visitors.
7. `HANDOFF.md` updated and pruned (§8) with the exact NEXT STEP.
8. New decisions recorded in `docs/DECISIONS.md`.
9. Comments follow section 12 and commits follow section 6.1.

## 8. Handoff Discipline

`HANDOFF.md` is a relay baton, **not an archive**.

- Update it at the end of every session: date, concise summary, status table, exact NEXT STEP.
- Prune on every update: delete resolved blockers and superseded notes. Keep only the last 3 sessions in detail.
- Leaving stale or contradictory instructions in `HANDOFF.md` is a quality-gate failure.

## 9. When to Ask the Developer (Escalation Protocol)

Stop and ask, with a recommended default and a one-line reason, when:

- A decision is **hard to reverse** (domain, hosting, URL structure, license).
- It changes **how the site represents the developer** (bio wording, project claims, tone, photos, anything personal).
- It requires **spending money** or creating accounts.
- It adds a dependency outside the locked stack.
- Two documents conflict and the hierarchy does not settle it.

Log open questions in `docs/DECISIONS.md` under **Open Questions**; move them to **Ratified Decisions** once answered. Never fabricate biographical facts, project details, metrics, or testimonials. Use clearly marked placeholders instead.

## 10. Verification Commands

Deploys happen through Cloudflare **Workers Builds** connected to the GitHub repo; config lives in `wrangler.jsonc`. Check Cloudflare's current docs before changing deploy settings instead of guessing from memory.

```bash
pnpm check         # astro check (types + content schemas)
pnpm lint          # eslint
pnpm format:check  # prettier
pnpm test          # vitest
pnpm build         # production build
pnpm test:e2e      # playwright smoke + a11y (once added)
```

## 11. Content Rules (Blog & Projects)

- Frontmatter is validated by Zod. Required blog fields: `title`, `description`, `pubDate`, `tags`, `draft` (default `false`). Optional: `updatedDate`, `cover`, `series`.
- Drafts (`draft: true`) are excluded from builds' public routes, feeds, and sitemap.
- Posts must have one H1 (the title, rendered by layout), descriptive headings, and alt text on images.
- Project entries must be factual: no invented metrics. Link to repo/demo where public.

## 12. Comment Style (Fixed)

Applies to every comment in the repository: source, config, CI, Nix, shell, CSS, MDX.

### 12.1 Rules

- Concise. One line wherever possible; never a paragraph when a line works.
- Explain **why**, not what. Do not narrate code that is already clear.
- **No emojis, emoticons, symbols used as decoration, banners, ASCII art, or divider lines.** Plain ASCII text only.
- Sentence case. Single-line comments have no final period; multi-line comments are full sentences with periods.
- No commented-out code. Delete it; git remembers.
- No author names, dates, or change history in comments. That belongs in git and `CHANGELOG.md`.
- Task markers use one form: `TODO: <what>` or `FIXME: <what>`, with an issue reference when one exists. Remove them when done.
- Do not mention AI, agents, or sessions in comments.

### 12.2 Syntax Per File Type

| File type | Comment syntax | Notes |
| :-- | :-- | :-- |
| `.ts`, `.js`, `.mjs` | `//` line comments | `/** */` JSDoc only on exported functions in `src/lib/`, one summary line plus `@param`/`@returns` only when not obvious |
| `.astro` frontmatter (`---` block) | `//` | Same as TypeScript |
| `.astro` template | `<!-- -->` | Single line; used sparingly |
| `.css` | `/* */` | Single line |
| `.mdx` body | `{/* */}` | Prose posts rarely need comments; never leave draft notes in published posts |
| `.md` | `<!-- -->` | Only for tooling markers; prose belongs in the text |
| `.nix`, `.yml`, `.yaml`, `.sh`, `.envrc`, `.gitignore`, `.gitattributes`, `.editorconfig` (`#`/`;`) | `#` (`#` in `.editorconfig`) | One space after the marker |
| `.json` | none | JSON has no comments |
| `.jsonc` (`wrangler.jsonc`) | `//` | Only where a setting is not self-explanatory |

### 12.3 Examples

```ts
// Warnsdorff tie-break must stay deterministic so tests are stable
const next = pickNext(candidates)
```

```yaml
# Keep CI green until the scaffold lands
```

Not allowed: `// ===== SETUP =====`, `// done!`, `// fix later :)`, `// this loops over the array`.
