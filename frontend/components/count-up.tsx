"use client";

// Count up, from the motion guide: from 0 to the number at a steady speed
// over 2 seconds, once, starting when the number is 60% in view. Numbers run
// on their own clock, not the scroll. Screen readers get the final number
// straight away, and with less motion asked for it simply shows. Use it only
// for numbers we can prove.

import { useEffect, useRef, useState, type RefObject } from "react";
import { useInView } from "motion/react";
import { useCalm } from "@/lib/calm";
import { cn } from "@/lib/cn";
import { TIME } from "@/lib/motion";

export function useCountUp(ref: RefObject<Element | null>, to: number) {
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useCalm();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const done = Math.min(1, (now - start) / (TIME.count * 1000));
      setValue(Math.round(done * to));
      if (done < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, to]);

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
