"use client";

// Count up, from the motion guide v2: from 0 to the number at a steady speed
// over 2 seconds, once, starting when the number is 60% in view. Numbers run
// on their own clock, not the scroll. The page is served with the real
// number, so it is right before scripts run; the clock starts on the first
// frame and progress is held between 0 and 1, so it never shows a number
// below 0 or above the real one. Screen readers get the final number
// straight away, and with less motion asked for it simply shows. Use it only
// for numbers we can prove.

import { useEffect, useRef, useState, type RefObject } from "react";
import { useCalm } from "@/lib/calm";
import { cn } from "@/lib/cn";
import { clamp01, TIME } from "@/lib/motion";

export function useCountUp(ref: RefObject<Element | null>, to: number) {
  const reduce = useCalm();
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let frame = 0;
    let started = false;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry || started) return;
        // Not yet in view: wait at 0, ready to count.
        if (entry.intersectionRatio < 0.6) {
          setValue(0);
          return;
        }
        started = true;
        watch.disconnect();
        let t0: number | null = null;
        const step = (now: number) => {
          if (t0 === null) t0 = now; // the first frame starts the clock
          const k = clamp01((now - t0) / (TIME.count * 1000));
          setValue(Math.round(to * k));
          if (k < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: [0, 0.6] },
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, reduce, to]);

  return reduce ? to : value;
}

export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const value = useCountUp(ref, to);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span aria-hidden="true">{value}</span>
      <span className="sr-only">{to}</span>
    </span>
  );
}
