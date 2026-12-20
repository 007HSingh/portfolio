// Small enhancements for every page; the animation chunk loads once idle

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;

root.classList.add("js");

const header = document.querySelector<HTMLElement>("[data-header]");
const progress = header?.querySelector<HTMLElement>("[data-progress]");
let lastY = scrollY;
let scrollQueued = false;

function onScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    const y = scrollY;
    const max = root.scrollHeight - innerHeight;
    progress?.style.setProperty("--p", String(max > 0 ? y / max : 0));
    if (Math.abs(y - lastY) > 6) {
      header?.toggleAttribute("data-hidden", y > lastY && y > 240);
      lastY = y;
    }
    scrollQueued = false;
  });
}

addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (finePointer && !reduced) {
  startCursor();
  startDotField();
}

function startCursor() {
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML =
    '<svg viewBox="-17 -17 34 34" fill="none" stroke="var(--color-accent)" stroke-width="1.5"><circle r="8" /><path d="M-16 0H-5M5 0H16M0-16V-5M0 5V16" /></svg>';
  document.body.append(cursor);

  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let tx = x;
  let ty = y;
  let frame = 0;

  const step = () => {
    x += (tx - x) * 0.22;
    y += (ty - y) * 0.22;
    cursor.style.transform = `translate(${x}px, ${y}px)`;
    frame =
      Math.abs(tx - x) + Math.abs(ty - y) > 0.1
        ? requestAnimationFrame(step)
        : 0;
  };

  addEventListener(
    "pointermove",
    (event) => {
      tx = event.clientX;
      ty = event.clientY;
      cursor.setAttribute("data-on", "");
      const target = event.target;
      const hot =
        target instanceof Element &&
        target.closest("a, button, [data-magnetic], [data-knights-tour]");
      cursor.toggleAttribute("data-hot", Boolean(hot));
      if (!frame) frame = requestAnimationFrame(step);
    },
    { passive: true }
  );

  document.documentElement.addEventListener("pointerleave", () => {
    cursor.removeAttribute("data-on");
  });
}

// Orange dots swell near the pointer, over the fixed paper dots
function startDotField() {
  const canvas = document.createElement("canvas");
  canvas.className = "dotfield";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx: CanvasRenderingContext2D = context;

  const SPACING = 22;
  const RADIUS = 150;
  const accent = getComputedStyle(root)
    .getPropertyValue("--color-accent")
    .trim();
  let dpr = 1;
  let mx = -9999;
  let my = -9999;
  let power = 0;
  let frame = 0;

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = accent;
    const half = SPACING / 2;
    const x0 = Math.max(0, Math.floor((mx - RADIUS - half) / SPACING));
    const x1 = Math.ceil((mx + RADIUS - half) / SPACING);
    const y0 = Math.max(0, Math.floor((my - RADIUS - half) / SPACING));
    const y1 = Math.ceil((my + RADIUS - half) / SPACING);
    for (let i = x0; i <= x1; i += 1) {
      for (let j = y0; j <= y1; j += 1) {
        const x = half + i * SPACING;
        const y = half + j * SPACING;
        const t = 1 - Math.hypot(x - mx, y - my) / RADIUS;
        if (t <= 0) continue;
        const eased = t * t * power;
        ctx.globalAlpha = Math.min(1, 0.2 + eased);
        ctx.beginPath();
        ctx.arc(x, y, 1 + 2.8 * eased, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    power *= 0.94;
    if (power > 0.02) {
      frame = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      frame = 0;
    }
  }

  addEventListener(
    "pointermove",
    (event) => {
      mx = event.clientX;
      my = event.clientY;
      power = 1;
      if (!frame) frame = requestAnimationFrame(draw);
    },
    { passive: true }
  );
  addEventListener("resize", resize);
  resize();
}

// Smooth scroll and scroll effects load on the first input, or after a pause
if (!reduced) {
  let started = false;
  const events = ["pointerdown", "wheel", "touchstart", "keydown", "scroll"];
  const go = () => {
    if (started) return;
    started = true;
    events.forEach((name) => removeEventListener(name, go));
    void import("./motion");
  };
  events.forEach((name) =>
    addEventListener(name, go, { passive: true, once: true })
  );
  const later = () => setTimeout(go, 4000);
  if (document.readyState === "complete") later();
  else addEventListener("load", later, { once: true });
}
