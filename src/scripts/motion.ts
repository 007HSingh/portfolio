// Smooth scrolling and scroll choreography; boot.ts starts and stops it
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { startCompanion } from "./companion";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Restore = () => void;

let stopCurrent: Restore | undefined;

// Safe to call twice; a second call while running does nothing
export function startMotion() {
  if (stopCurrent) return;

  const finePointer = matchMedia("(pointer: fine)").matches;
  const lifetime = new AbortController();
  const restores: Restore[] = [];

  const lenis = new Lenis({ lerp: 0.1 });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  anchorLinks(lenis, lifetime.signal);

  // Every tween, trigger and split made inside is reverted by one call
  const context = gsap.context(() => {});
  void document.fonts.ready.then(() => {
    if (lifetime.signal.aborted) return;
    context.add(() => {
      heroDrift();
      reveals();
      ticker(lenis, restores);
      startCompanion(restores, lifetime.signal);
      stackFocus(restores);
      magnets(finePointer, lifetime.signal);
    });
    ScrollTrigger.refresh();
  });

  stopCurrent = () => {
    stopCurrent = undefined;
    lifetime.abort();
    context.revert();
    restores.forEach((restore) => restore());
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  };
}

export function stopMotion() {
  stopCurrent?.();
}

function anchorLinks(lenis: Lenis, signal: AbortSignal) {
  // The skip link keeps native navigation so focus moves with the scroll
  document.querySelectorAll<HTMLAnchorElement>(".skip-link").forEach((link) => {
    link.addEventListener(
      "click",
      () => {
        // Stop an in-flight wheel tween so it cannot pull the viewport off the target
        lenis.scrollTo(lenis.animatedScroll, { immediate: true, force: true });
      },
      { signal }
    );
  });

  const links = document.querySelectorAll<HTMLAnchorElement>(
    'a[href^="#"]:not(.skip-link)'
  );
  links.forEach((link) => {
    link.addEventListener(
      "click",
      (event) => {
        const id = link.getAttribute("href");
        const target = id && id.length > 1 ? document.querySelector(id) : null;
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -64 });
      },
      { signal }
    );
  });
}

function heroDrift() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const scrub = {
    trigger: hero,
    start: "top top",
    end: "bottom top",
    scrub: true,
  };
  // Drift wrappers, never the nodes the CSS intro animates
  gsap.to('.hero [data-drift="left"]', {
    xPercent: -10,
    ease: "none",
    scrollTrigger: scrub,
  });
  gsap.to('.hero [data-drift="right"]', {
    xPercent: 10,
    ease: "none",
    scrollTrigger: scrub,
  });
  gsap.to('.hero [data-drift="board"]', {
    yPercent: -10,
    ease: "none",
    scrollTrigger: scrub,
  });
}

function reveals() {
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      y: 36,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 90%", once: true },
    });
  });

  document.querySelectorAll<HTMLElement>("[data-split]").forEach((heading) => {
    const big = heading.closest(".contact") !== null;
    SplitText.create(heading, {
      type: big ? "chars" : "lines",
      mask: big ? "chars" : "lines",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(big ? self.chars : self.lines, {
          yPercent: 115,
          duration: big ? 1.2 : 1,
          ease: "expo.out",
          stagger: big ? 0.05 : 0.1,
          scrollTrigger: { trigger: heading, start: "top 88%", once: true },
        });
      },
    });
  });
}

function ticker(lenis: Lenis, restores: Restore[]) {
  const track = document.querySelector<HTMLElement>("[data-ticker]");
  if (!track) return;
  const skew = gsap.quickTo(track, "skewX", {
    duration: 0.5,
    ease: "power3.out",
  });
  let settle = 0;
  lenis.on("scroll", ({ velocity }: { velocity: number }) => {
    skew(gsap.utils.clamp(-12, 12, velocity * -0.9));
    clearTimeout(settle);
    settle = window.setTimeout(() => skew(0), 120);
  });
  restores.push(() => clearTimeout(settle));
}

function stackFocus(restores: Restore[]) {
  const list = document.querySelector<HTMLElement>("[data-stack]");
  if (!list) return;
  list.classList.add("is-live");
  restores.push(() => {
    list.classList.remove("is-live");
    list
      .querySelectorAll(".is-active")
      .forEach((row) => row.classList.remove("is-active"));
  });
  list.querySelectorAll(":scope > li").forEach((row) => {
    ScrollTrigger.create({
      trigger: row,
      start: "top 50%",
      end: "bottom 50%",
      toggleClass: { targets: row, className: "is-active" },
    });
  });
}

function magnets(finePointer: boolean, signal: AbortSignal) {
  if (!finePointer) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const moveX = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    el.addEventListener(
      "pointermove",
      (event) => {
        const box = el.getBoundingClientRect();
        moveX((event.clientX - (box.left + box.width / 2)) * 0.3);
        moveY((event.clientY - (box.top + box.height / 2)) * 0.3);
      },
      { signal }
    );
    el.addEventListener(
      "pointerleave",
      () => {
        moveX(0);
        moveY(0);
      },
      { signal }
    );
  });
}
