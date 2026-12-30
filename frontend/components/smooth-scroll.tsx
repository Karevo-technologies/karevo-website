"use client";

// Smooth scrolling with Lenis, on the website only (never in the apps). The
// page glides to a stop after the wheel stops, so everything tied to scroll
// moves smoothly. Off when the device asks for less motion, and it follows
// that setting if it changes while the page is open.

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "@/lib/scroll";

export function SmoothScroll() {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const start = () => {
      if (lenis || calm.matches) return;
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.1, // the guide's choice: lower is floatier
        anchors: true, // in-page links glide too, and keep clear of the header
        stopInertiaOnNavigate: true,
      });
      setLenis(lenis);
    };
    const stop = () => {
      setLenis(null);
      lenis?.destroy();
      lenis = null;
    };
    const follow = () => (calm.matches ? stop() : start());

    start();
    calm.addEventListener("change", follow);
    return () => {
      calm.removeEventListener("change", follow);
      stop();
    };
  }, []);

  return null;
}
