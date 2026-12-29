// Small enhancements for every page; the animation chunk loads once idle

const root = document.documentElement;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(pointer: fine)").matches;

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

let stopPointerEffects: (() => void) | undefined;

// Cursor and dot field run only on fine pointers without reduced motion
function syncPointerEffects() {
  const wanted = finePointer && !reducedMotion.matches;
  if (wanted && !stopPointerEffects) {
    const stops = [startCursor(), startDotField()];
    stopPointerEffects = () => stops.forEach((stop) => stop());
  } else if (!wanted && stopPointerEffects) {
    stopPointerEffects();
    stopPointerEffects = undefined;
  }
}

function startCursor() {
  const controller = new AbortController();
  const { signal } = controller;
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
    { passive: true, signal }
  );

  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      cursor.removeAttribute("data-on");
    },
    { signal }
  );

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    cursor.remove();
  };
}

// Orange dots swell near the pointer, over the fixed paper dots
function startDotField() {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const ctx: CanvasRenderingContext2D = context;
  const controller = new AbortController();
  const { signal } = controller;
  canvas.className = "dotfield";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const SPACING = 22;
  const RADIUS = 150;
  let accent = getComputedStyle(root).getPropertyValue("--color-accent").trim();
  matchMedia("(prefers-color-scheme: dark)").addEventListener(
    "change",
    () => {
      accent = getComputedStyle(root).getPropertyValue("--color-accent").trim();
    },
    { signal }
  );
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
    { passive: true, signal }
  );
  addEventListener("resize", resize, { signal });
  resize();

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    canvas.remove();
  };
}

// Smooth scroll and scroll effects load on the first input, or after a pause
const motionEvents = [
  "pointerdown",
  "wheel",
  "touchstart",
  "keydown",
  "scroll",
];
let motionArmed = false;
let motionRequested = false;
let motionTimer = 0;
let motion: { start: () => void; stop: () => void } | undefined;

function scheduleMotion() {
  motionTimer = window.setTimeout(launchMotion, 4000);
}

function armMotion() {
  if (motionArmed) return;
  motionArmed = true;
  motionEvents.forEach((name) =>
    addEventListener(name, launchMotion, { passive: true })
  );
  if (document.readyState === "complete") scheduleMotion();
  else addEventListener("load", scheduleMotion, { once: true });
}

function disarmMotion() {
  motionArmed = false;
  motionEvents.forEach((name) => removeEventListener(name, launchMotion));
  removeEventListener("load", scheduleMotion);
  clearTimeout(motionTimer);
}

function launchMotion() {
  disarmMotion();
  motionRequested = true;
  import("./motion").then(
    ({ startMotion, stopMotion }) => {
      motion = { start: startMotion, stop: stopMotion };
      // The preference may have changed while the chunk loaded
      if (!reducedMotion.matches) startMotion();
    },
    () => {
      motionRequested = false;
    }
  );
}

// Covers a pending start, a running start and a change in either direction
function applyMotionPreference() {
  if (reducedMotion.matches) {
    disarmMotion();
    motion?.stop();
  } else if (motion) {
    motion.start();
  } else if (!motionRequested) {
    armMotion();
  }
  syncPointerEffects();
}

reducedMotion.addEventListener("change", applyMotionPreference);
applyMotionPreference();
