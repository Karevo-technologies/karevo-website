"use client";

// Checking in at a clinic, shown from both sides. When the tile is half on
// screen, the front desk scans the patient's visit QR: a light passes over
// the code, the code is used up, and the clinic's front desk card changes to
// "Visit started" with its 2 hours counting down. It plays once. With less
// motion asked for, it simply shows the finished state.

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useCalm } from "@/lib/calm";
import { cn } from "@/lib/cn";
import { Icon } from "../icons";
import { SectionHeading } from "../layout";
import { Reveal } from "../reveal";
import { StatusTag } from "../status-tag";
import { PhoneMock, type ScanState } from "./phone-mock";

const POINTS = [
  "Your QR code works once and stops working after 5 minutes",
  "The hospital can see your records for 2 hours, then it stops",
  "Your records from every hospital, all in one place",
];

const VISIT_SECONDS = 2 * 60 * 60;

/** The front desk's 2 hours, counting down once the visit starts. */
function VisitTimer({ running }: { running: boolean }) {
  const [left, setLeft] = useState(VISIT_SECONDS);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);
  const hours = Math.floor(left / 3600);
  const minutes = String(Math.floor((left % 3600) / 60)).padStart(2, "0");
  const seconds = String(left % 60).padStart(2, "0");
  return (
    <span className="tabular-nums">
      {hours}:{minutes}:{seconds}
    </span>
  );
}

function FrontDesk({ done }: { done: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "kv-desk absolute inset-x-4 bottom-4 rounded-lg bg-surface-card p-4 shadow-float ring-1 ring-line md:inset-x-auto md:bottom-12 md:right-6 md:w-[272px]",
        done && "is-done",
      )}
    >
      <div className="flex items-center gap-2.5 border-b border-line pb-3 text-[14px] font-semibold leading-5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-icon-ground text-plum-900 dark:text-accent">
          <Icon name="building" className="size-[18px]" />
        </span>
        <div>
          Sample Clinic
          <small className="block text-[12px] font-normal leading-4 text-ink-muted">Front desk</small>
        </div>
      </div>
      <div className="grid pt-3">
        <div className="kv-desk-wait flex items-center gap-2 text-[13px] font-semibold leading-[18px] text-ink-muted [grid-area:1/1]">
          <Icon name="qr" className="size-4" />
          Ready to scan a visit QR
        </div>
        <div className="kv-desk-done grid justify-items-start gap-1.5 [grid-area:1/1]">
          <b className="font-display text-[16px] leading-[22px]">Ada Obi</b>
          <StatusTag small variant="success" icon="check" label="Visit started" />
          <small className="text-[12px] leading-4 text-ink-muted">
            Records open for <VisitTimer running={done} />
          </small>
        </div>
      </div>
    </div>
  );
}

export function CheckIn() {
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { once: true, amount: 0.5 });
  const calm = useCalm();
  const [scan, setScan] = useState<ScanState>("idle");

  useEffect(() => {
    if (!seen || calm) return;
    const start = window.setTimeout(() => setScan("scanning"), 350);
    const end = window.setTimeout(() => setScan("done"), 1450);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(end);
    };
  }, [seen, calm]);

  const state = calm ? "done" : scan;

  return (
    <section id="check-in" className="py-20 md:py-[120px]">
      <div className="mx-auto grid max-w-[1248px] items-center gap-10 px-5 md:grid-cols-[1fr_1.1fr] md:gap-16 md:px-6">
        <div className="grid gap-8">
          <SectionHeading
            title="Check in at the front desk"
            accent="with one scan"
            lead="Show the QR code in your K-ID app. The hospital scans it and can see your records for this visit only. After that, their access ends by itself."
          />
          <ul className="grid gap-3">
            {POINTS.map((point, index) => (
              <Reveal as="li" inView i={index + 1} key={point} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-action text-on-action">
                  <Icon name="check" className="size-3.5" />
                </span>
                {point}
              </Reveal>
            ))}
          </ul>
        </div>

        <div ref={stage} className="relative h-[540px] overflow-hidden rounded-xl bg-tint-rose md:h-[580px]">
          <div className="absolute left-1/2 top-8 -ml-[157px] origin-top scale-[0.86] md:left-10 md:top-10 md:ml-0 md:scale-100">
            <PhoneMock screen="qr" scan={state} />
          </div>
          <FrontDesk done={state === "done"} />
        </div>
      </div>
    </section>
  );
}
