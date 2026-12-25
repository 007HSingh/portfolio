// Drives the companion knight from the scroll position; see src/lib/companion.ts
import { companionPose, type PoseInput } from "../lib/companion";
import { BOARD_READY, type BoardElement } from "../lib/live-knight";

type Restore = () => void;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function startCompanion(restores: Restore[], signal: AbortSignal) {
  const knight = document.querySelector<HTMLElement>("[data-companion]");
  const board = document.querySelector<BoardElement>("[data-knights-tour]");
  const list = document.querySelector<HTMLElement>("[data-stack]");
  const rows = list ? Array.from(list.querySelectorAll(":scope > li")) : [];
  const first = rows[0];
  const last = rows[rows.length - 1];
  if (!knight || !board || !list || !first || !last) return;

  // Fixed per layout: where and when the knight stands beside the list
  let stack = { x: 0, y: 0, size: 64 };
  let jump = { start: 0, end: 1 };
  let exit = { start: 0, end: 1 };

  const centerOf = (element: Element) => {
    const box = element.getBoundingClientRect();
    return box.top + box.height / 2 + scrollY;
  };

  function measure() {
    const height = innerHeight;
    const size = clamp(innerWidth * 0.05, 40, 72);
    const rowHeight = first?.getBoundingClientRect().height ?? 80;
    stack = {
      x: list!.getBoundingClientRect().left + 4 + size * 0.33,
      y: height / 2,
      size,
    };
    // It leaves as soon as scrolling starts, unless the board is still below
    // the middle of the screen (phones), where it waits to be seen first.
    const start = Math.max(height * 0.03, centerOf(board!) - height * 0.55);
    const arrive = centerOf(first!) - height / 2;
    jump = {
      start,
      end: clamp(arrive, start + height * 0.45, start + height * 0.8),
    };
    const exitStart = centerOf(last!) - height / 2 + rowHeight * 0.55;
    // On a short page the exit must finish before the scrolling runs out
    const maxScroll = document.documentElement.scrollHeight - height;
    exit = {
      start: exitStart,
      end: Math.min(
        exitStart + height * 0.5,
        Math.max(exitStart + 60, maxScroll)
      ),
    };
    knight!.style.width = `${size}px`;
    knight!.style.height = `${size}px`;
  }

  let lean = 0;
  let previous = scrollY;
  let queued = false;
  let frame = 0;

  function render() {
    queued = false;
    // A frame queued before motion stopped must not take the board again
    if (signal.aborted) return;
    const live = board!.liveKnight;
    // At the top the board draws its own knight; past that the companion does
    if (!live || scrollY <= jump.start) {
      live?.release();
      knight!.style.visibility = "hidden";
      previous = scrollY;
      lean = 0;
      return;
    }
    live.hold();
    const input: PoseInput = {
      scrollY,
      viewportHeight: innerHeight,
      // Read live, because the board scrolls and drifts with the hero
      board: live.spot(),
      stack,
      jump,
      exit,
    };
    const pose = companionPose(input);

    const speed = scrollY - previous;
    previous = scrollY;
    lean += (clamp(speed * 0.35, -9, 9) - lean) * 0.2;

    const scale = pose.size / stack.size;
    knight!.style.transform = `translate3d(${pose.x - stack.size / 2}px, ${pose.y - stack.size / 2}px, 0) rotate(${pose.rotate + lean}deg) scale(${scale})`;
    knight!.style.opacity = String(pose.opacity);
    knight!.style.visibility = pose.opacity <= 0.01 ? "hidden" : "visible";

    // Keep easing the lean back to upright after scrolling stops
    if (Math.abs(lean) > 0.1) schedule();
  }

  function schedule() {
    if (queued) return;
    queued = true;
    frame = requestAnimationFrame(render);
  }

  const resize = () => {
    measure();
    schedule();
  };

  list.classList.add("has-companion");
  measure();
  knight.setAttribute("data-on", "");
  render();

  addEventListener("scroll", schedule, { passive: true, signal });
  addEventListener("resize", resize, { signal });
  document.addEventListener(BOARD_READY, resize, { signal });
  // Late layout changes (fonts, images) move the rows
  const observer = new ResizeObserver(resize);
  observer.observe(document.body);

  restores.push(() => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    list.classList.remove("has-companion");
    board.liveKnight?.release();
    knight.removeAttribute("data-on");
    knight.style.cssText = "";
  });
}
