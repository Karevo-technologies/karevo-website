"use client";

// "The old way" against "The Karevo way". It starts on the old way and
// switches by itself once the card is in view, unless someone picks a side.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import { Icon } from "../icons";
import { SegmentedControl } from "../segmented-control";

const ROWS = [
  { old: "Paper folders or scattered clinic records", karevo: "One profile, always up to date" },
  { old: "Repeating your medical history at every new visit", karevo: "Your history travels with you" },
  { old: "Lost prescriptions and no record of what you take", karevo: "Every prescription kept on your profile" },
  { old: "No quick way to share records with a new clinic", karevo: "One secure link or QR code, shared when you choose" },
  { old: "No idea who has seen your file", karevo: "You see who has access, and you can stop it" },
];

type View = "old" | "karevo";

const OPTIONS = [
  { value: "old", label: "The old way" },
  { value: "karevo", label: "The Karevo way" },
] as const;

export function Comparison() {
  const [view, setView] = useState<View>("old");
  const [picked, setPicked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.55 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || picked) return;
    const timer = window.setTimeout(() => setView("karevo"), 1400);
    return () => window.clearTimeout(timer);
  }, [inView, picked]);

  const isOld = view === "old";

  return (
    <div ref={ref} className="grid justify-items-center gap-8">
      <SegmentedControl
        label="Compare"
        options={OPTIONS}
        value={view}
        onChange={(next) => {
          setPicked(true);
          setView(next);
        }}
      />
      <div className="w-full max-w-[760px] overflow-hidden rounded-xl border border-line bg-surface-card shadow-[0_0_0_3px_var(--halo)]">
        <div
          className={cn(
            "flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-[240ms] md:px-8",
            isOld ? "bg-surface-muted" : "bg-tint-rose",
          )}
        >
          <span className="font-display text-[18px] font-bold leading-6">
            {isOld ? "The old way" : "The Karevo way"}
          </span>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-[13px] font-semibold leading-[18px]",
              isOld ? "bg-surface-card text-ink-muted" : "bg-action text-on-action",
            )}
          >
            {isOld ? "Before Karevo" : "With Karevo"}
          </span>
        </div>
        <ul className="grid gap-1 p-4 md:p-6" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {ROWS.map((row, index) => (
              <motion.li
                key={`${view}-${index}`}
                className="flex items-start gap-3 rounded-md px-2 py-3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={
                  reduce ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT, delay: index * 0.06 }
                }
              >
                <span
                  className={cn(
                    "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full",
                    isOld ? "bg-surface-muted text-ink-muted" : "bg-action text-on-action",
                  )}
                >
                  <Icon name={isOld ? "x" : "check"} className="size-3.5" />
                </span>
                <span className={isOld ? "text-ink-muted" : "font-medium text-ink"}>
                  <span className="sr-only">{isOld ? "Old way: " : "With Karevo: "}</span>
                  {isOld ? row.old : row.karevo}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
