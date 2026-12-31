"use client";

// Six feature tiles that show real pieces of the product instead of icons and
// paragraphs. Each has one moving thing, played once when the tiles scroll
// into view; only the floating 3D objects keep going. Names and numbers are
// sample data.

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { SPRING, SPRING_FAST } from "@/lib/motion";
import { Button } from "./button";
import { useCountUp } from "./count-up";
import { Icon } from "./icons";
import { StatusTag } from "./status-tag";
import { ART } from "@/lib/art";

function Tile({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative h-[360px] overflow-hidden bg-surface-app p-8", className)}>
      <h3 className="relative z-10 max-w-[240px] font-display text-[20px] font-bold leading-7">{title}</h3>
      {children}
    </div>
  );
}

const MINI = "absolute rounded-md bg-surface-card px-4 py-3.5 text-[13px] font-semibold leading-[18px] shadow-float";
const SMALL = "block text-[12px] font-normal leading-4 text-ink-muted";

export function FeatureBento() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion() ?? false;
  const play = seen || reduce;

  return (
    <div
      ref={ref}
      className="grid gap-2 overflow-hidden rounded-xl md:grid-cols-2 lg:grid-cols-3"
    >
      <Tile title="One ID for every visit">
        <motion.div
          className={cn(MINI, "inset-x-9 -bottom-3.5 grid gap-3.5 px-5 pb-8 pt-5")}
          initial={{ y: 60, opacity: 0 }}
          animate={play ? { y: 0, opacity: 1 } : undefined}
          transition={reduce ? { duration: 0 } : SPRING}
        >
          <div>
            <small className={SMALL}>Name</small>Ada Obi
          </div>
          <div>
            <small className={SMALL}>Karevo ID</small>4821 0937
          </div>
          <div>
            <small className={SMALL}>Blood group</small>O positive
          </div>
        </motion.div>
        <Image
          {...ART["icon-id"]}
          alt=""
          className="kv-float absolute right-6 top-24 w-28"
        />
      </Tile>

      <Tile title="Every hospital, one list">
        {/* 52px apart: enough to show each card's title and date. */}
        {[
          { title: "Eye test", note: "1 Aug", inset: 54, top: 92 },
          { title: "Chest X-ray", note: "3 Aug", inset: 45, top: 144 },
          { title: "Visit summary", note: "12 Nov", inset: 36, top: 196 },
          { title: "Full blood count", note: "Sample Clinic, 12 Nov", inset: 27, top: 248 },
        ].map((card, index) => (
          <motion.div
            key={card.title}
            className={cn(MINI, index === 3 ? "h-24" : "h-[70px]")}
            style={{ left: card.inset, right: card.inset, top: card.top }}
            initial={{ y: (3 - index) * 52 }}
            animate={play ? { y: 0 } : undefined}
            transition={reduce ? { duration: 0 } : { ...SPRING, duration: 0.7, delay: 0.1 + index * 0.06 }}
          >
            {card.title}
            <small className={SMALL}>{card.note}</small>
          </motion.div>
        ))}
      </Tile>

      <Tile title="You hold the key">
        <Image
          {...ART["icon-lock"]}
          alt=""
          className="absolute left-1/2 top-[124px] -ml-[75px] w-[150px]"
        />
        <Image
          {...ART["icon-key"]}
          alt=""
          className="kv-float kv-float-b absolute right-12 top-[150px] w-[92px]"
        />
      </Tile>

      <ApproveTile play={play} reduce={reduce} />

      <Tile title="All your medicines in one place">
        <Image
          {...ART["icon-capsule"]}
          alt=""
          className="kv-float absolute left-1/2 top-[100px] -ml-[60px] w-[120px]"
        />
        <motion.div
          className={cn(MINI, "inset-x-9 bottom-9 flex items-center justify-between gap-3")}
          initial={{ y: 24, opacity: 0 }}
          animate={play ? { y: 0, opacity: 1 } : undefined}
          transition={reduce ? { duration: 0 } : { ...SPRING, delay: 0.25 }}
        >
          <div>
            Amlodipine 5 mg<small className={SMALL}>Sample Clinic, 12 Nov</small>
          </div>
          <StatusTag variant="success" icon="check" label="Current" />
        </motion.div>
      </Tile>

      <TimeLimitTile />
    </div>
  );
}

function ApproveTile({ play, reduce }: { play: boolean; reduce: boolean }) {
  const [toast, setToast] = useState<"approved" | "declined" | null>(null);
  const timer = useRef<number | undefined>(undefined);

  // The toast pops up once the tiles have arrived.
  useEffect(() => {
    if (!play) return;
    timer.current = window.setTimeout(() => setToast("approved"), reduce ? 0 : 1400);
    return () => window.clearTimeout(timer.current);
  }, [play, reduce]);

  const choose = (result: "approved" | "declined") => {
    window.clearTimeout(timer.current);
    setToast(null);
    timer.current = window.setTimeout(() => setToast(result), reduce ? 0 : 260);
  };

  return (
    <Tile title="Say yes in one tap">
      <div className={cn(MINI, "inset-x-9 top-32 grid gap-3")}>
        <div>
          City Lab wants access<small className={SMALL}>Blood tests only, 24 hours</small>
        </div>
        <div className="flex gap-2">
          <Button size="xs" className="flex-1" onClick={() => choose("approved")}>
            Approve
          </Button>
          <Button size="xs" variant="neutral" className="flex-1" onClick={() => choose("declined")}>
            Decline
          </Button>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-7 flex justify-center" role="status">
        <AnimatePresence>
          {toast ? (
            <motion.div
              key={toast}
              className="inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-surface-card py-3 pl-3.5 pr-[18px] text-[14px] font-semibold leading-5 shadow-float"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={reduce ? { duration: 0 } : SPRING_FAST}
            >
              <Icon
                name={toast === "approved" ? "check" : "x"}
                className={cn("size-[18px]", toast === "approved" ? "text-success" : "text-ink-muted")}
              />
              {toast === "approved" ? "Access approved" : "Request declined"}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Tile>
  );
}

// 31 ticks around a half circle, lit one by one as the time limit fills.
const TICKS = Array.from({ length: 31 }, (_, index) => {
  const angle = Math.PI - (index / 30) * Math.PI;
  const point = (radius: number) => [150 + radius * Math.cos(angle), 150 - radius * Math.sin(angle)];
  const [x1, y1] = point(126);
  const [x2, y2] = point(146);
  return { x1, y1, x2, y2 };
});

const HOURS = 24;

function TimeLimitTile() {
  // Counts up once, over 2 seconds at a steady speed; the dial fills with it.
  const figure = useRef<HTMLDivElement>(null);
  const hours = useCountUp(figure, HOURS);
  const lit = Math.round((hours / HOURS) * TICKS.length);

  return (
    <Tile title="Sharing that stops on time">
      <svg
        viewBox="0 0 300 160"
        className="absolute bottom-[-6px] left-1/2 w-[300px] -translate-x-1/2"
        role="img"
        aria-label="Sample share, set to end after 24 hours"
      >
        {TICKS.map((tick, index) => (
          <line
            key={index}
            {...tick}
            strokeWidth={7}
            strokeLinecap="round"
            className={cn(
              "transition-[stroke] duration-200",
              index < lit ? "stroke-accent" : "stroke-line",
            )}
          />
        ))}
      </svg>
      <div ref={figure} className="absolute inset-x-0 bottom-[22px] text-center">
        <div className="type-figure">
          <span aria-hidden="true" className="tabular-nums">
            {hours}
          </span>
          <span className="sr-only">{HOURS}</span> hours
        </div>
        <small className="text-[14px] leading-5 text-ink-muted">then access ends by itself</small>
      </div>
    </Tile>
  );
}
