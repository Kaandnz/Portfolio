import { flushSync } from "react-dom";

/**
 * Moves a screenshot between its mat on the page and the case-study dialog with
 * the View Transitions API. The picture is one object: it leaves the mat (which
 * stays empty while the dialog is open) and travels back when the dialog closes.
 *
 * Without the API, or with reduced motion, the state change simply happens and
 * the dialog's own CSS entrance takes over.
 */

const SHOT = "case-shot";

let running: ViewTransition | null = null;
let named: HTMLElement[] = [];

function name(element: HTMLElement | null | undefined) {
  if (!element) return;
  element.style.viewTransitionName = SHOT;
  named.push(element);
}

function clearNames() {
  for (const element of named) element.style.viewTransitionName = "";
  named = [];
}

/** At least part of the element is on screen, inside the box that scrolls it. */
export function isOnScreen(element: HTMLElement | null | undefined, scroller?: HTMLElement | null): boolean {
  if (!element) return false;
  const box = element.getBoundingClientRect();
  const clip = scroller?.getBoundingClientRect();
  const top = Math.max(0, clip?.top ?? 0);
  const bottom = Math.min(window.innerHeight, clip?.bottom ?? window.innerHeight);
  return box.height > 0 && box.bottom > top + 24 && box.top < bottom - 24;
}

export function morph({
  from,
  update,
  to,
}: {
  /** The picture before the change, if it is on screen. */
  from?: HTMLElement | null;
  /** The React state change. Rendered synchronously between the two snapshots. */
  update: () => void;
  /** Finds the picture after the change. */
  to?: () => HTMLElement | null | undefined;
}) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || typeof document.startViewTransition !== "function") {
    update();
    return;
  }

  // A new move cuts the previous one short instead of queueing behind it.
  running?.skipTransition();
  clearNames();
  name(from);

  const transition = document.startViewTransition(() => {
    clearNames();
    flushSync(update);
    name(to?.());
  });
  running = transition;

  // Rejects when the transition is skipped; the state change has still been applied.
  transition.ready.catch(() => {});
  transition.finished
    .catch(() => {})
    .then(() => {
      if (running !== transition) return;
      running = null;
      clearNames();
    });
}
