// Torn-cover geometry: a central slit with two lips, and four petals around it.
// Every piece is cut once; the intro only moves them, so nothing repaints.

type Point = [number, number];

// Pieces extend this far from the screen center, which clears an 8K display
export const TEAR_HALF_WIDTH = 2400;
export const TEAR_HALF_HEIGHT = 1500;

const WINDOW_RX = 190;
const WINDOW_RY = 60;
const ARC_POINTS = 12;
const SEAM_SEGMENTS = 22;
// Width of the pale paper fibre along a torn edge
const RIM = 4;

// Small seeded generator so the tear is identical on every build
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A jagged line between two points, endpoints included. */
function seam(
  from: Point,
  to: Point,
  amplitude: number,
  random: () => number
): Point[] {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  const nx = -dy / length;
  const ny = dx / length;
  const points: Point[] = [];
  for (let i = 0; i <= SEAM_SEGMENTS; i += 1) {
    const t = i / SEAM_SEGMENTS;
    const spike = random() < 0.16 ? 2.1 : 1;
    const wobble =
      i === 0 || i === SEAM_SEGMENTS
        ? 0
        : (random() - 0.5) * 2 * amplitude * spike * (0.35 + t * 0.65);
    points.push([
      from[0] + dx * t + nx * wobble,
      from[1] + dy * t + ny * wobble,
    ]);
  }
  return points;
}

/** A quarter of the window outline, from one tip to the next, with ragged edges. */
function arc(
  startAngle: number,
  endAngle: number,
  random: () => number
): Point[] {
  const points: Point[] = [];
  for (let i = 0; i <= ARC_POINTS; i += 1) {
    const angle = startAngle + ((endAngle - startAngle) * i) / ARC_POINTS;
    const tip =
      Math.abs(Math.cos(angle)) > 0.97 || Math.abs(Math.sin(angle)) > 0.97;
    const scale = (0.9 + random() * 0.25) * (tip ? 1.08 : 1);
    points.push([
      WINDOW_RX * Math.cos(angle) * scale,
      -WINDOW_RY * Math.sin(angle) * scale,
    ]);
  }
  return points;
}

function build() {
  const random = mulberry32(11);
  // Shared joints: the four tips of the window
  const arcTL = arc(Math.PI / 2, Math.PI, random);
  const arcBL = arc(Math.PI, (Math.PI * 3) / 2, random);
  const arcBR = arc((Math.PI * 3) / 2, Math.PI * 2, random);
  const arcTR = arc(0, Math.PI / 2, random);

  // Make the arcs meet exactly at the tips
  const left = arcTL[ARC_POINTS] as Point;
  const top = arcTL[0] as Point;
  const right = arcTR[0] as Point;
  const bottom = arcBL[ARC_POINTS] as Point;
  arcBL[0] = left;
  arcBR[0] = bottom;
  arcBR[ARC_POINTS] = right;
  arcTR[ARC_POINTS] = top;

  const farL: Point = [-TEAR_HALF_WIDTH, 24];
  const farR: Point = [TEAR_HALF_WIDTH, -18];
  const farT: Point = [16, -TEAR_HALF_HEIGHT];
  const farB: Point = [-22, TEAR_HALF_HEIGHT];
  const seamL = seam(left, farL, 16, random);
  const seamR = seam(right, farR, 16, random);
  const seamT = seam(top, farT, 14, random);
  const seamB = seam(bottom, farB, 14, random);
  const slit = seam(left, right, 5, random);

  const rev = <T>(list: T[]) => [...list].reverse();
  const corner = (x: number, y: number): Point => [
    x * TEAR_HALF_WIDTH,
    y * TEAR_HALF_HEIGHT,
  ];

  return {
    tl: [...seamL, corner(-1, -1), ...rev(seamT), ...arcTL.slice(1)],
    tr: [...seamT, corner(1, -1), ...rev(seamR), ...arcTR.slice(1)],
    br: [...seamR, corner(1, 1), ...rev(seamB), ...arcBR.slice(1)],
    bl: [...seamB, corner(-1, 1), ...rev(seamL), ...arcBL.slice(1)],
    lipTop: [...slit, ...arcTR.slice(1), ...arcTL.slice(1)],
    lipBottom: [...rev(slit), ...arcBL.slice(1), ...arcBR.slice(1)],
  };
}

const geometry = build();

export type TearPiece = keyof typeof geometry;

export const tearPieceNames = Object.keys(geometry) as TearPiece[];

export function area(points: Point[]): number {
  let sum = 0;
  points.forEach(([x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length] as Point;
    sum += x * ny - nx * y;
  });
  return sum / 2;
}

/** Moves every vertex inward by `distance`, so a pale rim shows around the dark piece. */
export function inset(points: Point[], distance: number): Point[] {
  const sign = area(points) >= 0 ? 1 : -1;
  return points.map(([x, y], i) => {
    const [px, py] = points[(i - 1 + points.length) % points.length] as Point;
    const [nx, ny] = points[(i + 1) % points.length] as Point;
    const normal = (ax: number, ay: number, bx: number, by: number): Point => {
      const dx = bx - ax;
      const dy = by - ay;
      const length = Math.hypot(dx, dy) || 1;
      return [(-dy / length) * sign, (dx / length) * sign];
    };
    const a = normal(px, py, x, y);
    const b = normal(x, y, nx, ny);
    let mx = a[0] + b[0];
    let my = a[1] + b[1];
    const length = Math.hypot(mx, my) || 1;
    mx /= length;
    my /= length;
    // Keep sharp corners from spiking
    const miter = Math.min(1 / Math.max(0.35, mx * a[0] + my * a[1]), 2.5);
    return [x + mx * distance * miter, y + my * distance * miter];
  });
}

/** Pushes the window-outline vertices outward so they hide under the petals. */
export function flare(points: Point[], by: number): Point[] {
  return points.map(([x, y]) => {
    const onOutline = (x / WINDOW_RX) ** 2 + (y / WINDOW_RY) ** 2 >= 0.8;
    return onOutline ? [x * by, y * by] : [x, y];
  });
}

/** The box around a set of points, padded a little so edge pixels are never cropped. */
export function bounds(points: Point[], pad = 4) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x = Math.floor(Math.min(...xs)) - pad;
  const y = Math.floor(Math.min(...ys)) - pad;
  return {
    x,
    y,
    width: Math.ceil(Math.max(...xs)) + pad - x,
    height: Math.ceil(Math.max(...ys)) + pad - y,
  };
}

/** A clip-path polygon in whole pixels, measured from the top-left of the box. */
export function clip(points: Point[], box: { x: number; y: number }): string {
  return `polygon(${points.map(([px, py]) => `${Math.round(px - box.x)}px ${Math.round(py - box.y)}px`).join(",")})`;
}

export interface TearShape {
  name: TearPiece;
  box: { x: number; y: number; width: number; height: number };
  rim: string;
  dark: string;
  full: string;
}

/** Everything the cover needs to draw each piece, each in its own tight box. */
export function tearShapes(): TearShape[] {
  return tearPieceNames.map((name) => {
    const points = geometry[name];
    const isLip = name === "lipTop" || name === "lipBottom";
    const box = bounds(points, 14);
    return {
      name,
      box,
      rim: clip(isLip ? flare(points, 1.05) : points, box),
      dark: clip(
        isLip ? flare(inset(points, RIM), 1.05) : inset(points, RIM),
        box
      ),
      full: clip(inset(points, -2), box),
    };
  });
}

export function pieceGeometry(name: TearPiece): Point[] {
  return geometry[name];
}
