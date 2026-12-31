// Reveal: the first screen rises in once, as the page loads: up 28px from a
// slight blur, one item after another, 90ms apart (motion guide v2, 31
// December 2026). Nothing further down the page waits to be revealed: it is
// simply there when people reach it.
//
// It is plain CSS (.kv-rise in globals.css), so it starts as soon as the page
// is drawn and never waits for scripts; if scripts fail, the words still
// show. With less motion asked for, the items simply appear.

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  /** Position in the sequence: each step waits another 90ms. */
  i?: number;
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
};

export function Reveal({ i = 0, as: Tag = "div", className, children }: RevealProps) {
  return (
    <Tag data-reveal="" className={cn("kv-rise", className)} style={{ "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}
