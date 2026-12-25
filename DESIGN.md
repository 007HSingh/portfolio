# DESIGN.md: Studio

> **Version:** 2.0 (ADR-023). Supersedes the dark ink-and-ember system.
> The look is a printed proof sheet: cool paper, blue-black ink, one cadmium-orange signal, a serif that does the talking. The knight is the page's companion.

## 1. Tokens (`src/styles/tokens.css`)

Components use semantic tokens only (AGENTS L3). The theme-color meta in `src/lib/site.ts` must match `--color-paper` (a test enforces it).

| Role | Token | Value |
| --- | --- | --- |
| Page | `paper` | oklch(97.2% 0.006 215), `#f1f7f8` |
| Plate, raised | `paper-hi`, `paper-2`, `paper-3` | board squares use `paper-3` |
| Text | `ink`, `muted` | muted is 5.7:1 on paper |
| Rules | `rule` | hairlines only |
| Signal | `accent` | buttons, trail, ticker marks; text on paper uses `accent-text` (5.5:1) |
| Night band | `ink` background, `paper` text, `night-muted` | contact, ticker, footer |
| Cover | `cover-shadow` | intro cover only, mixed with transparency |

The accent never fills more than about 5% of the first screen (Hallmark gate 23).

## 2. Type

- **Display:** Hedvig Letters Serif, one weight, tight tracking, sentence case. Heads, the name, the stack rows, the counter.
- **Text:** Geist Variable. Labels are the text face a step smaller, sentence case, untracked.
- No monospace, no italics, no tracked capitals.

## 3. Layout

- One container (`container-wide`, 1440px, fluid gutters). Sections are separated by hairlines or by the night bands.
- The hero is a Ledge: name, one sentence, two actions on the left; the live board on a printed plate on the right. Orange guide lines span exactly the name.
- Plates carry crop marks at their corners and a one-line caption.

## 4. Sections (home)

1. **Hero:** "Harsh Singh", "Full stack Android developer.", Email me and GitHub, a live steerable knight's tour.
2. **Ticker:** the skills on a dark band, skewed by scroll velocity.
3. **Stack:** one list of skills in large serif; the row at the viewport center lights up.
4. **Contact:** "Say hello." on the night band, the email, three actions.

## 5. Motion (ADR-024, ADR-025)

- **Rug cover (ADR-029):** the first visit in a tab opens with two woven panels, a chessboard border and a knight medallion split across the seam. They hold, ease apart a sliver, then slide to the sides. Only `transform` moves. Any click, key, wheel or touch skips it; it never shows with reduced motion or scripting off, nor twice in one tab session. `?cover` forces it.
- **First screen (when there is no cover):** CSS only (name rises out of a mask, guides draw, plate fades in). Nothing waits on JavaScript.
- **Companion knight (ADR-030):** on scroll the hero board's knight jumps out from its current spot in an arc (the board freezes its tour and hides its own knight), stands in the list's gutter beside each Stack row, rides away and fades after the last one, and lands back on the board on the way up, where the tour resumes. Position is a pure function of scroll (`src/lib/companion.ts`); one element moves by `transform` and `opacity` only.
- **Board backdrop (ADR-031):** behind the home page, a chessboard floor in perspective glides toward the viewer on a seamless loop, fading into the paper at the horizon. CSS only; still with reduced motion.
- **After first input or 4 s:** `src/scripts/motion.ts` loads GSAP (ScrollTrigger, SplitText) and Lenis for smooth scrolling.
- **Always-on, tiny:** `src/scripts/boot.ts` adds the registration-mark cursor, the dot paper that swells near the pointer, the header that hides on scroll down, and the progress line.
- Transform and opacity only; no layout animation. Pointer effects only on fine pointers.
- **Reduced motion:** no Lenis, no ScrollTrigger, no cursor, no dot field. The board is one still frame, no companion appears, and the ticker wraps. Changing the preference during a visit stops the effects and restores these states.
- **Scripting off:** every section shows its finished state.
- Vanta and Three.js are declined (ADR-024).

## 6. Rules that stay

- Every control is at least 44px, has a visible focus state and a name.
- Orange text on paper uses `accent-text`, never `accent`.
- Content is visible by default; script-only hidden states apply only after the script runs.
- Copy changes go through `src/lib/site.ts`.
