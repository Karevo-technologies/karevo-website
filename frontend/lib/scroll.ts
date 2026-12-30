// One scroll listener for the whole page, as the motion guide asks.
//
// Everything tied to scroll registers a job here. With smooth scrolling on,
// jobs run inside Lenis's own frame, right after it moves the page, so
// nothing lags a frame behind. Without it (less motion, or before Lenis
// starts) they run on the browser's scroll event. Jobs only read cached
// sizes and write transforms and opacity; they measure on resize instead.

import type Lenis from "lenis";

type Job = () => void;

const jobs = new Set<Job>();
let lenis: Lenis | null = null;
let stopLenis: (() => void) | null = null;
let lastRun = Number.NaN;
let listening = false;

function runJobs(position: number) {
  // Lenis and the browser can both report the same position: run once.
  if (position === lastRun) return;
  lastRun = position;
  jobs.forEach((job) => job());
}

function onNativeScroll() {
  runJobs(window.scrollY);
}

function onResize() {
  lastRun = Number.NaN;
  jobs.forEach((job) => job());
}

/** Runs `job` now and after every scroll or resize. Returns a function that stops it. */
export function onScroll(job: Job) {
  jobs.add(job);
  if (!listening) {
    listening = true;
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", onResize);
  }
  job();
  return () => {
    jobs.delete(job);
  };
}

/** Called by the smooth scroll component when Lenis starts or stops. */
export function setLenis(instance: Lenis | null) {
  stopLenis?.();
  stopLenis = null;
  lenis = instance;
  if (instance) {
    stopLenis = instance.on("scroll", () => runJobs(instance.scroll));
  }
}

export function getLenis() {
  return lenis;
}

/** Scrolls to a position: gliding with Lenis, or the browser's own way. */
export function scrollToY(top: number) {
  if (lenis) lenis.scrollTo(top);
  else window.scrollTo({ top, behavior: "smooth" });
}
