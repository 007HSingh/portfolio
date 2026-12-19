# DESIGN.md — Visual Identity & Design System

> **Aesthetic direction:** *Midnight Ink & Ember*: a dark, calm, slightly warm editorial look. Polished enough for recruiters, with enough personality that it clearly belongs to one person.
> **Status:** Palette confirmed for now (may change later). Hero concept "Knight's Tour" proposed, pending the developer's confirmation (OQ-5).
> **Last Updated:** 2026-12-19

---

## 1. Creative Direction

- **Mood:** late-night focus. Quiet, confident, a little warm. Not corporate-blue, not neon-gamer.
- **Personality levers** (the "hint of you"): an ember-amber accent, a serif voice for long-form writing, a chess-themed Knight's Tour hero, small mono-set details (dates, tags, section labels). Chosen motifs: chess, maths, terminal aesthetic (ratified, ADR-008).
- **Rule of thumb:** 90% neutral ink, 8% ember accent, 2% dusk/sage. If everything glows, nothing does.

### 1.1 Anti-Slop Guardrails

- ❌ No neon glows, no heavy blur stacks, no glassmorphism everywhere.
- ❌ No gradient text on body copy; at most one gradient-accent element per viewport.
- ❌ No looping animation outside the hero canvas. Everything else is purposeful, `150–250ms` transitions.
- ❌ No stock illustrations, no emoji as iconography, no "Hi, I'm a passionate developer" copy.
- ❌ No raw hex in components; tokens only (AGENTS L3).
- ❌ No horizontal overflow at 360px.

## 2. Color Tokens

All values were contrast-checked against WCAG AA (ratios against the three surfaces: canvas / surface / raised).

### 2.1 Primitives (live only in `src/styles/global.css`)

| Token | Hex | Role |
| :-- | :-- | :-- |
| `ink-950` | `#0e0f14` | Canvas, a blue-black with a slight violet tint (never pure `#000`) |
| `ink-900` | `#151720` | Surface (cards, header) |
| `ink-850` | `#1c1f2b` | Raised (hover, popovers, code blocks) |
| `ink-750` | `#2a2e3d` | Borders and dividers |
| `bone-100` | `#ebe8e1` | Primary text, warm off-white |
| `bone-400` | `#a0a3b3` | Secondary text |
| `bone-500` | `#8a8ea3` | Tertiary text (≥ 5.0:1 on every surface; do not go darker for readable text) |
| `ember-400` | `#f5a25d` | **Primary accent**: links, active nav, key highlights |
| `ember-300` | `#f9bd88` | Accent hover |
| `dusk-400` | `#9b9bf7` | Secondary accent: tags, secondary links, selection |
| `sage-400` | `#7fd1b9` | Success / code-ish highlights, used sparingly |
| `rose-400` | `#f0716b` | Errors / destructive |

Contrast (text on canvas / surface / raised): bone-100 15.6 / 14.6 / 13.4 · bone-400 7.6 / 7.1 / 6.5 · bone-500 5.9 / 5.5 / 5.1 · ember-400 9.3 / 8.7 / 8.0 · dusk-400 7.7 / 7.2 / 6.6 · sage-400 10.7 / 10.0 / 9.2.

### 2.2 Semantic Tokens (what components use)

| Semantic | Maps to |
| :-- | :-- |
| `bg` | ink-950 |
| `surface` | ink-900 |
| `surface-raised` | ink-850 |
| `border` | ink-750 |
| `fg` | bone-100 |
| `fg-muted` | bone-400 |
| `fg-subtle` | bone-500 |
| `accent` / `accent-hover` | ember-400 / ember-300 |
| `accent-2` | dusk-400 |
| `success` / `danger` | sage-400 / rose-400 |
| `focus-ring` | ember-400 at 2px, 2px offset |

Tailwind v4 shape (in `global.css`):

```css
@import "tailwindcss";

:root {
  --ink-950: #0e0f14;
  --ink-900: #151720;
  --ink-850: #1c1f2b;
  --ink-750: #2a2e3d;
  --bone-100: #ebe8e1;
  --bone-400: #a0a3b3;
  --bone-500: #8a8ea3;
  --ember-400: #f5a25d;
  --ember-300: #f9bd88;
  --dusk-400: #9b9bf7;
  --sage-400: #7fd1b9;
  --rose-400: #f0716b;
}

@theme inline {
  --color-bg: var(--ink-950);
  --color-surface: var(--ink-900);
  --color-surface-raised: var(--ink-850);
  --color-border: var(--ink-750);
  --color-fg: var(--bone-100);
  --color-fg-muted: var(--bone-400);
  --color-fg-subtle: var(--bone-500);
  --color-accent: var(--ember-400);
  --color-accent-hover: var(--ember-300);
  --color-accent-2: var(--dusk-400);
  --color-success: var(--sage-400);
  --color-danger: var(--rose-400);
}
```

**Dark only for v1.** The site declares `color-scheme: dark`. A light theme is a non-goal until the dark design is finished (see `ROADMAP.md`).

## 3. Typography

| Use | Font | Notes |
| :-- | :-- | :-- |
| UI, headings, nav | **Geist** (variable) | Clean and modern, slightly technical |
| Code, dates, tags, section labels | **Geist Mono** (variable) | The "engineer" voice; `tabular-nums` for dates |
| Blog long-form body | **Newsreader** (variable serif) | Warm, bookish reading voice. This is the main personality choice |

- All fonts self-hosted via Fontsource, `font-display: swap`, subset to Latin, preloaded for the above-the-fold weights only.
- Scale (fluid, `clamp`): body `1.0625rem` (UI) / `1.1875rem` (blog), h1 `clamp(2.25rem, 5vw, 3.75rem)`, h2 `clamp(1.5rem, 3vw, 2rem)`. Line length for prose: `65ch`. Prose line-height `1.7`.
- Section labels: Geist Mono, uppercase, `0.75rem`, letter-spacing `0.08em`, `fg-subtle`.

## 4. Layout, Shape & Spacing

- Content width: `72rem` max for pages, `42rem` (≈65ch) for prose.
- Radii: `8px` (inputs, tags), `12px` (cards), `999px` (pills). Borders: 1px `border`.
- Elevation by tone, not shadow: canvas → surface → raised. One soft shadow token allowed for popovers only.
- Spacing on a 4px grid; section vertical rhythm `clamp(4rem, 8vw, 7rem)`.
- Subtle film grain on the canvas (static SVG noise at ≤ 4% opacity) is allowed; it must not affect text contrast.

## 5. Home-Page Visual Effect: "Knight's Tour"

**Concept:** a faint 8×8 board sits behind the hero. A single knight traverses it using **Warnsdorff's rule** (always move to the square with the fewest onward moves), a classic piece of graph theory. Visited squares glow ember and slowly fade; a thin trail connects the path. It is chess (board, knight), maths (graph traversal, a heuristic you can name), and terminal (a mono move log) in one quiet object. It replaces the earlier "Constellation" idea (ADR-003).

**Spec**

- Implementation: one vanilla TypeScript Canvas 2D island (`src/components/islands/KnightsTour.astro` + pure logic in `src/lib/knights-tour.ts`). No dependencies. The logic (board graph, Warnsdorff step, BFS shortest knight path, algebraic notation) is pure and **unit-tested with Vitest**.
- Board: squares drawn at ≤ 4% opacity (alternating `ink-900` / `ink-850`), 1px `border` grid lines. The board is oversized and sits behind/right of the hero text, partly cropped, so it reads as atmosphere, not a game.
- Knight: small custom `Path2D` silhouette in `bone-100` (no emoji or font glyph, so it renders identically everywhere).
- Motion: a move every ~700ms with an eased hop (short arc); visited squares start `ember-400` at ~35% and decay to nothing over ~6s; trail line `ember-400` ≤ 50% fading with age.
- Tour: starts from a random square, follows Warnsdorff with a deterministic tie-break; at 64/64 (or when stuck) the board dissolves and a new tour begins.
- Interaction: hovering/tapping a square sends the knight there by the shortest knight path (BFS), then the tour continues from that square. No scroll hijacking; touch targets irrelevant since interaction is optional.
- Caption (terminal voice, Geist Mono, `fg-subtle`, bottom corner of the hero): `knight's tour · warnsdorff · 17/64 · Ng5`. Updates each move, `aria-hidden` (decorative).
- **Performance:** DPR capped at 2; `requestAnimationFrame` only while visible (`IntersectionObserver` + `document.hidden`); canvas sized to the hero, not the page; script ≤ 4 KB gzipped.
- **Accessibility:** canvas `aria-hidden="true"`; under `prefers-reduced-motion: reduce` draw **one static frame** (board plus a completed tour path, faint); no-JS fallback is a CSS checker pattern (`repeating-conic-gradient`) masked with a radial fade. Hero text never depends on the effect and keeps a guaranteed-contrast ink gradient behind it.

**Rejected for now:** constellation network, aurora gradient, dot-grid field (all less personal); full playable chess (scope creep, engine weight).

### 5.1 Terminal Aesthetic (supporting motif)

Used with restraint: this is a portfolio, not a fake shell.

- Hero opens with a mono prompt line (`chessman@harsh:~$ whoami`) above the headline; a CSS-only blinking caret (disabled under reduced motion). No fake typing animation longer than ~1s; static under reduced motion.
- Section labels and breadcrumbs use path style: `~/projects`, `~/blog`, `~/about`.
- Metadata (dates, tags, reading time, move caption) in Geist Mono.
- Footer sign-off: `exit 0`.
- Optional later (P3): `Ctrl/Cmd+K` command palette for navigation.

### 5.2 Maths & Chess in Content

- Blog math is rendered **at build time with KaTeX** (`remark-math` + `rehype-katex`); KaTeX CSS loads only on pages that contain math. Proposed in ADR-007, pending confirmation.
- Chess diagrams in posts via a build-time SVG component driven by FEN, no client JS `[P3]`.

## 6. Components (v1 inventory)

`Header` (sticky, blurred-surface, active-route indicator) · `Footer` · `Hero` · `SectionHeading` · `ProjectCard` · `PostCard` · `TagPill` · `Prose` (blog typography) · `CodeBlock` (Shiki, copy button island optional, Phase 2) · `Callout` · `ButtonLink` (primary = ember, secondary = outline) · `Toc` (blog table of contents, Phase 2).

Every interactive component needs: hover, `:focus-visible`, active, and disabled states.

## 7. Motion

- Durations `150–250ms`, easing `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Allowed: color/opacity/transform transitions, one-time fade-up on first paint of hero content (≤ 400ms, staggered ≤ 3 items).
- Everything wrapped in `@media (prefers-reduced-motion: no-preference)`.

## 8. Blog Reading Experience

Newsreader body, `42rem` measure, Geist headings, Geist Mono for metadata (date, reading time, tags). Code blocks use a Shiki theme tuned to the palette (candidate: `vesper`-style or custom theme using ember/dusk/sage). Inline code on `surface-raised`. Blockquotes get an ember left rule. Images are rounded 12px with an optional caption.

## 9. Responsive Rules

Breakpoints `sm 640 / md 768 / lg 1024 / xl 1280`. Nav collapses to a menu button below `md` (no-JS-safe `<details>` pattern preferred). Minimum tap target 44px.
