// Pure board logic for the home hero; no DOM so it stays unit-testable

export const BOARD_SIZE = 8;
export const SQUARE_COUNT = BOARD_SIZE * BOARD_SIZE;

/** A square index: file + rank * 8, so a1 is 0 and h8 is 63. */
export type Square = number;

const KNIGHT_OFFSETS = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
] as const;

const FILES = "abcdefgh";
const CENTER = (BOARD_SIZE - 1) / 2;

export function toSquare(file: number, rank: number): Square {
  return rank * BOARD_SIZE + file;
}

export function fileOf(square: Square): number {
  return square % BOARD_SIZE;
}

export function rankOf(square: Square): number {
  return Math.floor(square / BOARD_SIZE);
}

/** Algebraic name of a square, e.g. 0 -> "a1". */
export function squareName(square: Square): string {
  return `${FILES[fileOf(square)]}${rankOf(square) + 1}`;
}

/** Caption-style move text for a knight landing on a square, e.g. "Ng5". */
export function moveNotation(to: Square): string {
  return `N${squareName(to)}`;
}

/**
 * Maps a screen grid cell to a square, with white at the bottom.
 * @returns null when the cell is off the board
 */
export function squareFromScreenCell(col: number, row: number): Square | null {
  if (col < 0 || col >= BOARD_SIZE || row < 0 || row >= BOARD_SIZE) {
    return null;
  }
  return toSquare(col, BOARD_SIZE - 1 - row);
}

const NEIGHBORS: readonly (readonly Square[])[] = Array.from(
  { length: SQUARE_COUNT },
  (_, square) => {
    const file = fileOf(square);
    const rank = rankOf(square);
    const moves: Square[] = [];
    for (const [df, dr] of KNIGHT_OFFSETS) {
      const f = file + df;
      const r = rank + dr;
      if (f >= 0 && f < BOARD_SIZE && r >= 0 && r < BOARD_SIZE) {
        moves.push(toSquare(f, r));
      }
    }
    return moves;
  }
);

/** Every square a knight can reach from this one in a single move. */
export function knightMoves(square: Square): readonly Square[] {
  return NEIGHBORS[square] ?? [];
}

function centerDistanceSquared(square: Square): number {
  const df = fileOf(square) - CENTER;
  const dr = rankOf(square) - CENTER;
  return df * df + dr * dr;
}

function onwardCount(square: Square, visited: ReadonlySet<Square>): number {
  return knightMoves(square).filter((next) => !visited.has(next)).length;
}

/**
 * Picks the next square by Warnsdorff's rule: the unvisited neighbor with the
 * fewest onward moves.
 * @returns null when the knight is stuck
 */
export function warnsdorffNext(
  from: Square,
  visited: ReadonlySet<Square>
): Square | null {
  let best: Square | null = null;
  let bestCount = Infinity;
  let bestDistance = -Infinity;

  for (const candidate of knightMoves(from)) {
    if (visited.has(candidate)) continue;
    const count = onwardCount(candidate, visited);
    const distance = centerDistanceSquared(candidate);
    // Ties go to the square farthest from the center, then the lowest index.
    // Lowest index alone strands the knight from three starting squares.
    const better =
      count < bestCount ||
      (count === bestCount &&
        (distance > bestDistance ||
          (distance === bestDistance && best !== null && candidate < best)));
    if (better) {
      best = candidate;
      bestCount = count;
      bestDistance = distance;
    }
  }
  return best;
}

/** The full Warnsdorff tour from a start square, ending when the knight is stuck. */
export function planTour(start: Square): Square[] {
  const path: Square[] = [start];
  const visited = new Set<Square>(path);
  let current = start;

  for (;;) {
    const next = warnsdorffNext(current, visited);
    if (next === null) return path;
    visited.add(next);
    path.push(next);
    current = next;
  }
}

/** Breadth-first shortest knight path, including both end squares. */
export function shortestKnightPath(from: Square, to: Square): Square[] {
  if (from === to) return [from];

  const previous = new Map<Square, Square>();
  const seen = new Set<Square>([from]);
  let frontier: Square[] = [from];

  while (frontier.length > 0) {
    const nextFrontier: Square[] = [];
    for (const square of frontier) {
      for (const next of knightMoves(square)) {
        if (seen.has(next)) continue;
        seen.add(next);
        previous.set(next, square);
        if (next === to) return rebuildPath(previous, from, to);
        nextFrontier.push(next);
      }
    }
    frontier = nextFrontier;
  }
  return [from];
}

function rebuildPath(
  previous: ReadonlyMap<Square, Square>,
  from: Square,
  to: Square
): Square[] {
  const path: Square[] = [to];
  let current = to;
  while (current !== from) {
    const step = previous.get(current);
    if (step === undefined) break;
    path.push(step);
    current = step;
  }
  return path.reverse();
}
