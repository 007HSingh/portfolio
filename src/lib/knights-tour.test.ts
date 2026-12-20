import { describe, expect, it } from "vitest";
import {
  SQUARE_COUNT,
  knightMoves,
  moveNotation,
  planTour,
  shortestKnightPath,
  squareFromScreenCell,
  squareName,
  toSquare,
  warnsdorffNext,
  type Square,
} from "./knights-tour";

const squares = Array.from({ length: SQUARE_COUNT }, (_, i) => i);

function isKnightMove(from: Square, to: Square): boolean {
  return knightMoves(from).includes(to);
}

describe("square naming", () => {
  it("names the corners and a middle square", () => {
    expect(squareName(0)).toBe("a1");
    expect(squareName(7)).toBe("h1");
    expect(squareName(56)).toBe("a8");
    expect(squareName(63)).toBe("h8");
    expect(squareName(toSquare(6, 4))).toBe("g5");
  });

  it("formats a move as knight notation", () => {
    expect(moveNotation(toSquare(6, 4))).toBe("Ng5");
  });

  it("maps screen cells with white at the bottom", () => {
    expect(squareFromScreenCell(0, 7)).toBe(0);
    expect(squareFromScreenCell(7, 0)).toBe(63);
    expect(squareFromScreenCell(-1, 3)).toBeNull();
    expect(squareFromScreenCell(3, 8)).toBeNull();
  });
});

describe("knightMoves", () => {
  it("gives corners two moves and the center eight", () => {
    expect(knightMoves(0)).toHaveLength(2);
    expect(knightMoves(63)).toHaveLength(2);
    expect(knightMoves(toSquare(3, 3))).toHaveLength(8);
  });

  it("finds the right targets from a1", () => {
    expect([...knightMoves(0)].sort((a, b) => a - b)).toEqual(
      [toSquare(2, 1), toSquare(1, 2)].sort((a, b) => a - b)
    );
  });

  it("is symmetric and totals 336 directed edges", () => {
    let total = 0;
    for (const from of squares) {
      for (const to of knightMoves(from)) {
        expect(isKnightMove(to, from)).toBe(true);
        total += 1;
      }
    }
    expect(total).toBe(336);
  });
});

describe("warnsdorffNext", () => {
  it("prefers the neighbor with the fewest onward moves", () => {
    const visited = new Set<Square>([0]);
    const next = warnsdorffNext(0, visited);
    expect(next).not.toBeNull();
    const counts = knightMoves(0).map(
      (s) => knightMoves(s).filter((n) => !visited.has(n)).length
    );
    const chosen = knightMoves(0).indexOf(next as Square);
    expect(counts[chosen]).toBe(Math.min(...counts));
  });

  it("returns null when every neighbor is visited", () => {
    const visited = new Set<Square>([0, ...knightMoves(0)]);
    expect(warnsdorffNext(0, visited)).toBeNull();
  });

  it("is deterministic", () => {
    const visited = new Set<Square>([toSquare(3, 3)]);
    const first = warnsdorffNext(toSquare(3, 3), visited);
    for (let i = 0; i < 5; i += 1) {
      expect(warnsdorffNext(toSquare(3, 3), visited)).toBe(first);
    }
  });
});

describe("planTour", () => {
  it("completes a tour of all 64 squares from every start", () => {
    for (const start of squares) {
      const path = planTour(start);
      expect(path[0]).toBe(start);
      expect(path).toHaveLength(SQUARE_COUNT);
      expect(new Set(path).size).toBe(SQUARE_COUNT);
    }
  });

  it("only ever makes legal knight moves", () => {
    for (const start of [0, 27, 63]) {
      const path = planTour(start);
      for (let i = 1; i < path.length; i += 1) {
        expect(isKnightMove(path[i - 1] as Square, path[i] as Square)).toBe(
          true
        );
      }
    }
  });

  it("repeats exactly for the same start", () => {
    expect(planTour(10)).toEqual(planTour(10));
  });
});

describe("shortestKnightPath", () => {
  it("returns a single square when already there", () => {
    expect(shortestKnightPath(12, 12)).toEqual([12]);
  });

  it("finds a one-move path", () => {
    expect(shortestKnightPath(0, toSquare(2, 1))).toEqual([0, toSquare(2, 1)]);
  });

  it("needs six moves between opposite corners", () => {
    expect(shortestKnightPath(0, 63)).toHaveLength(7);
  });

  it("needs four moves to the adjacent diagonal square", () => {
    expect(shortestKnightPath(0, toSquare(1, 1))).toHaveLength(5);
  });

  it("returns legal paths with matching ends for every pair", () => {
    for (const from of squares) {
      for (const to of squares) {
        const path = shortestKnightPath(from, to);
        expect(path[0]).toBe(from);
        expect(path[path.length - 1]).toBe(to);
        expect(path.length).toBeLessThanOrEqual(7);
        for (let i = 1; i < path.length; i += 1) {
          expect(isKnightMove(path[i - 1] as Square, path[i] as Square)).toBe(
            true
          );
        }
      }
    }
  });
});
