// Where the companion knight is for a given scroll position.
// It sits on the hero board, jumps out toward the Stack, stands beside the
// list while it is read, then rides away with the page and fades after the last row.

export interface Spot {
  x: number;
  y: number;
  size: number;
}

export interface Span {
  start: number;
  end: number;
}

export interface PoseInput {
  scrollY: number;
  viewportHeight: number;
  /** Where the knight rests on the board, in viewport pixels right now. */
  board: Spot;
  /** Where it stands beside the list, in viewport pixels. */
  stack: Spot;
  /** Scroll range over which it jumps from the board to the list. */
  jump: Span;
  /** Scroll range over which it leaves after the last row. */
  exit: Span;
}

export interface Pose {
  x: number;
  y: number;
  size: number;
  rotate: number;
  opacity: number;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function progress(scrollY: number, span: Span): number {
  return clamp01((scrollY - span.start) / Math.max(1, span.end - span.start));
}

export function companionPose(input: PoseInput): Pose {
  const { scrollY, board, stack } = input;
  const p = progress(scrollY, input.jump);
  const e = ease(p);
  const lift =
    Math.min(input.viewportHeight * 0.12, 110) * Math.sin(Math.PI * p);

  let x = lerp(board.x, stack.x, e);
  let y = lerp(board.y, stack.y, e) - lift;
  let size = lerp(board.size, stack.size, e);
  const rotate = -14 * Math.sin(Math.PI * p);
  let opacity = 1;

  if (scrollY > input.exit.start) {
    const q = progress(scrollY, input.exit);
    // Once the last row has been read the knight rides up with the page, fading
    y -= scrollY - input.exit.start;
    x += q * 24;
    size *= 1 - 0.2 * q;
    opacity = 1 - q;
  }

  return { x, y, size, rotate, opacity };
}
