// Meta tags cannot read CSS variables, and not every browser accepts oklch
// there, so the paper tokens are converted to hex at build time.
export function oklchToHex(l: number, c: number, h: number): string {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const lc = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mc = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const sc = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc,
    -1.2684380046 * lc + 2.6097574011 * mc - 0.3413193965 * sc,
    -0.0041960863 * lc - 0.7034186147 * mc + 1.707614701 * sc,
  ];
  const channels = linear.map((value) => {
    const x = Math.min(1, Math.max(0, value));
    const srgb = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
    return Math.round(srgb * 255)
      .toString(16)
      .padStart(2, "0");
  });
  return `#${channels.join("")}`;
}

/** The first --color-paper is the light theme's, the second the dark one's. */
export function paperColors(css: string): { light: string; dark: string } {
  const [light, dark] = [
    ...css.matchAll(
      /--color-paper:\s*oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+)\)/g
    ),
  ].map(([, l, c, h]) => oklchToHex(Number(l) / 100, Number(c), Number(h)));
  if (!light || !dark) throw new Error("Missing a --color-paper token");
  return { light, dark };
}
