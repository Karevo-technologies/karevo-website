"use client";

// How Karevo keeps records private: the encryption figure counts up once,
// and the access request below works like the one in the app.

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SPRING_FAST } from "@/lib/motion";
import { Button } from "../button";
import { CountUp } from "../count-up";
import { Icon, type IconName } from "../icons";
import { Reveal } from "../reveal";
import { StatusTag } from "../status-tag";

const PILLARS: Array<{ icon: IconName; title: string; body: string }> = [
  {
    icon: "lock",
    title: "You control every share",
    body: "No record leaves your profile without your approval. You can see who has access and stop it at any time.",
  },
  {
    icon: "eyeOff",
    title: "Private by default",
    body: "No hospital, staff member or third party can open your file without your consent.",
  },
  {
    icon: "clock",
    title: "Codes that expire",
    body: "The visit QR works once and expires after five minutes. Share links end when you say: after an hour, a day, a week or a single use.",
  },
];

function EncryptionFigure() {
  return (
    <div className="mt-auto">
      <div className="flex items-end gap-1">
        <CountUp to={256} className="font-display text-[64px] font-bold leading-none tracking-[-0.02em]" />
        <span className="mb-1 font-display text-[24px] font-bold">-bit</span>
      </div>
      <p className="mt-2 font-semibold text-on-hero-muted">AES encryption on every record</p>
    </div>
  );
}

function ShareRequest() {
  const [result, setResult] = useState<"approved" | "declined" | null>(null);
  return (
    <div className="grid max-w-[420px] gap-4 rounded-lg border border-line bg-surface-card p-6 shadow-[0_0_0_3px_var(--halo)]">
      <div className="grid gap-1">
        <h3 className="font-display text-[18px] font-bold leading-6">Sample Clinic wants to see your records</h3>
        <p className="type-body-sm text-ink-muted">They will see your blood tests only, for 24 hours.</p>
      </div>
      <div className="min-h-12" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {result ? (
            <motion.div
              key="result"
              className="flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={SPRING_FAST}
            >
              {result === "approved" ? (
                <StatusTag variant="success" icon="check" label="Approved" />
              ) : (
                <StatusTag variant="danger" icon="x" label="Declined" />
              )}
              <button
                type="button"
                className="text-[14px] font-semibold text-accent hover:underline"
                onClick={() => setResult(null)}
              >
                Show the request again
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="choice"
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={SPRING_FAST}
            >
              <Button size="sm" className="flex-1" onClick={() => setResult("approved")}>
                Approve
              </Button>
              <Button size="sm" variant="neutral" className="flex-1" onClick={() => setResult("declined")}>
                Decline
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Security() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal inView className="h-full">
          <div className="on-hero flex h-full min-h-80 flex-col rounded-xl bg-gradient-to-b from-hero-from to-hero-to p-8 text-on-hero md:p-10">
            <span className="grid size-11 place-items-center rounded-full bg-pill-on-hero">
              <Icon name="shield" className="size-5" />
            </span>
            <EncryptionFigure />
            <p className="type-body-sm mt-4 max-w-sm text-on-hero-muted">
              Records are encrypted from the moment they are saved, and only you and the people you
              approve can open them.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-5">
          {PILLARS.map((pillar, index) => (
            <Reveal inView i={index + 1} key={pillar.title}>
              <div className="flex gap-4 rounded-lg border border-line bg-surface-card p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-icon-ground text-plum-900 dark:text-accent">
                  <Icon name={pillar.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="mb-1.5 font-display text-[16px] font-bold leading-6">{pillar.title}</h3>
                  <p className="type-body-sm text-ink-muted">{pillar.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal inView>
        <div className="grid items-center gap-8 rounded-xl bg-tint-plum p-6 md:grid-cols-[1fr_auto] md:p-10">
          <div className="grid max-w-[520px] gap-3">
            <h3 className="type-h3">A new clinic asks</h3>
            <p className="text-ink-muted">
              A new clinic requests your file and you get a prompt on your phone. Approve it, and they
              see exactly what you allow, nothing more, until you decide otherwise. Try it here.
            </p>
          </div>
          <ShareRequest />
        </div>
      </Reveal>
    </div>
  );
}
