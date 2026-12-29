# Changelog

Notable changes, newest first, grouped by ISO date. Tag visitor-visible changes `[user]`; leave tooling/infrastructure untagged.

## 2026-12-29

### Links open in a new tab [user]
GitHub, LinkedIn, email and project links now open in a new tab, so the site stays where you left it.

### Link previews and a clearer ask [user]
Shared links now show a preview image, and the About page says what I am looking for, with contact links.

## 2026-12-28

### Dark theme [user]
The site now follows your device: on a dark setting it switches to a charcoal version of the design.

### No more intro cover [user]
The page opens straight away; the rug cover is gone.

## 2026-12-25

### About, and a fuller stack [user]
There is now an About page, and the stack on the home page lists more languages and tools, grouped by kind.

### A tidier underline [user]
The underline on project names no longer touches the description below.

### A blog is on the way [user]
There is now a Blog page, holding its place until the first post.

### Project names respond to the pointer [user]
Hovering over a project name now draws an underline beneath it.

### Projects have their own pages [user]
HoldMeToIt and Suraksha Mitra now have write-ups, listed on the home page and under Projects.

### The page holds still while it loads [user]
On wide screens, the stack list no longer jumps up just after the page opens.

### A board that goes on forever [user]
The home page now has a 3D chessboard floor gliding slowly behind it.

## 2026-12-23

### The knight comes with you [user]
The scrolling chess section is gone. Instead, the knight on the opening board jumps out as you scroll, stands beside each skill in the stack, leaves after the last one and comes back if you scroll up again.

## 2026-12-20

### Rug cover intro [user]
The home page now opens with a woven rug cover: two panels with a chessboard border and a knight medallion that split down the middle and slide off to the sides to reveal the site. Click, tap, press a key or scroll to skip it. It plays once per browser tab and is skipped entirely if you prefer reduced motion. Add `?cover` to the address to replay it.

## 2026-12-19

### Studio redesign [user]
The site now looks like a printed proof sheet: cool paper, blue-black ink, orange guides and crop marks, and a serif display face. The home page gained a skills ticker, a pinned scroll-driven Knight's Tour, a full-size skills index and a dark contact section. Smooth scrolling and scroll animations load after your first scroll or click. Skills are one list, and the tagline is "Full stack Android developer".

### Knight's Tour hero [user]
The home hero now has a faint chessboard where a knight tours all 64 squares by Warnsdorff's rule, with a move caption. Hovering or tapping the board sends the knight there by the shortest path. Reduced-motion visitors get one still frame; no-JS visitors keep the static checker pattern.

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
