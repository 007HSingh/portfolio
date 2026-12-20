// Smooth scrolling and scroll choreography; skipped entirely for reduced motion
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

const finePointer = matchMedia("(pointer: fine)").matches;

const lenis = new Lenis({ lerp: 0.1 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");
    const target = id && id.length > 1 ? document.querySelector(id) : null;
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target as HTMLElement, { offset: -64 });
  });
});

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
  gsap.to(".hero .line:nth-child(1)", {
    xPercent: -10,
    ease: "none",
    scrollTrigger: scrub,
  });
  gsap.to(".hero .line:nth-child(2)", {
    xPercent: 10,
    ease: "none",
    scrollTrigger: scrub,
  });
  gsap.to(".hero .plate-wrap", {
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

function ticker() {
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
}

function tourScrub() {
  const section = document.querySelector<HTMLElement>("[data-tour]");
  if (!section) return;
  const segs = gsap.utils.toArray<SVGLineElement>(".seg", section);
  const visits = gsap.utils.toArray<SVGRectElement>(".visit", section);
  const knight = section.querySelector("[data-knight]");
  const lift = section.querySelector("[data-lift]");
  const count = section.querySelector("[data-tour-n]");
  const note = section.querySelector("[data-tour-note]");
  const first = segs[0];
  if (!first || !knight || !lift || !count || !note) return;

  const notes = JSON.parse(section.dataset.notes ?? "[]") as string[];
  const total = segs.length + 1;
  const liftBy = 21;
  const num = (el: Element, attr: string) => Number(el.getAttribute(attr));

  gsap.set(knight, { x: num(first, "x1"), y: num(first, "y1") });
  gsap.set(segs, { strokeDashoffset: 1 });
  gsap.set(visits.slice(1), { opacity: 0 });
  count.textContent = "1";
  note.textContent = notes[0] ?? "";

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${innerHeight * 3.2}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        const n = 1 + Math.round(self.progress * (total - 1));
        count.textContent = String(n);
        note.textContent = notes[n - 1] ?? "";
      },
    },
  });

  segs.forEach((seg, i) => {
    timeline
      .to(
        knight,
        {
          x: num(seg, "x2"),
          y: num(seg, "y2"),
          duration: 0.85,
          ease: "power2.inOut",
        },
        i
      )
      .to(seg, { strokeDashoffset: 0, duration: 0.85, ease: "power2.inOut" }, i)
      .to(lift, { y: -liftBy, duration: 0.425, ease: "power2.out" }, i)
      .to(lift, { y: 0, duration: 0.425, ease: "power2.in" }, i + 0.425)
      .to(visits[i + 1] ?? [], { opacity: 0.22, duration: 0.3 }, i + 0.7);
  });
  timeline.to({}, { duration: 0.6 });
}

function stackFocus() {
  const list = document.querySelector<HTMLElement>("[data-stack]");
  if (!list) return;
  list.classList.add("is-live");
  list.querySelectorAll("li").forEach((row) => {
    ScrollTrigger.create({
      trigger: row,
      start: "top 50%",
      end: "bottom 50%",
      toggleClass: { targets: row, className: "is-active" },
    });
  });
}

function magnets() {
  if (!finePointer) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const moveX = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    el.addEventListener("pointermove", (event) => {
      const box = el.getBoundingClientRect();
      moveX((event.clientX - (box.left + box.width / 2)) * 0.3);
      moveY((event.clientY - (box.top + box.height / 2)) * 0.3);
    });
    el.addEventListener("pointerleave", () => {
      moveX(0);
      moveY(0);
    });
  });
}

void document.fonts.ready.then(() => {
  heroDrift();
  reveals();
  ticker();
  tourScrub();
  stackFocus();
  magnets();
  ScrollTrigger.refresh();
});
