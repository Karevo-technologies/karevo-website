"use client";

// Reveal: items come up 28px from a slight blur, one after another, 90ms
// apart. On the first screen they rise as the loading screen lifts; further
// down they rise once, when a quarter of them is in view. With less motion
// asked for they simply appear (see the data-reveal rule in globals.css).

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useCurtainLifted } from "@/lib/curtain";
import { EASE_OUT, REVEAL_DURATION, REVEAL_STEP } from "@/lib/motion";

const HIDDEN = { opacity: 0, y: 28, filter: "blur(8px)" };
const SHOWN = { opacity: 1, y: 0, filter: "blur(0px)" };

type RevealProps = {
  /** Position in the sequence: each step waits another 90ms. */
  i?: number;
  /** Reveal when scrolled into view instead of on load. */
  inView?: boolean;
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
};

export function Reveal({ i = 0, inView = false, as = "div", className, children }: RevealProps) {
  const reduce = useReducedMotion();
  const lifted = useCurtainLifted();
  const Tag = as === "li" ? motion.li : motion.div;
  const transition = reduce
    ? { duration: 0 }
    : { duration: REVEAL_DURATION, ease: EASE_OUT, delay: i * REVEAL_STEP };

  if (inView) {
    return (
      <Tag
        data-reveal=""
        className={className}
        initial={HIDDEN}
        whileInView={SHOWN}
        viewport={{ once: true, amount: 0.25 }}
        transition={transition}
      >
        {children}
      </Tag>
    );
  }
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={HIDDEN}
      animate={lifted || reduce ? SHOWN : HIDDEN}
      transition={transition}
    >
      {children}
    </Tag>
  );
}
