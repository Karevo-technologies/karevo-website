"use client";

// A pill track for switching between two to four views of the same content.
// The selected pill slides between options on a spring with no overshoot.

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { SPRING } from "@/lib/motion";

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  // Four options don't fit one row on a phone: show them two by two there.
  const wrap = options.length > 3;
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "gap-1 bg-surface-muted p-1",
        wrap
          ? "grid w-full grid-cols-2 rounded-[24px] sm:inline-flex sm:w-fit sm:rounded-full"
          : "inline-flex w-fit max-w-full rounded-full",
        className,
      )}
    >
      {options.map((option) => {
        const on = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative h-10 shrink-0 rounded-full px-5 type-label-sm transition-colors duration-[120ms]",
              on ? "text-on-action" : "text-ink-muted hover:text-ink",
            )}
          >
            {on ? (
              <motion.span
                layoutId={`${id}-pill`}
                className="absolute inset-0 rounded-full bg-action"
                transition={reduce ? { duration: 0 } : SPRING}
              />
            ) : null}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
