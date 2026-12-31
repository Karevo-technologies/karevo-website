"use client";

// One view per audience: patients, providers, systems and organisations.

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { SPRING } from "@/lib/motion";
import { Icon } from "../icons";
import { SegmentedControl } from "../segmented-control";
import { ART } from "@/lib/art";

const VIEWS = [
  {
    value: "patients",
    label: "Patients",
    title: "Your health history, in your hands",
    body: "All your records in one place, always yours. Share them when you choose, and stop telling your history at every visit.",
    points: [
      "One K-ID for every hospital you visit",
      "Share only what you choose, for as long as you choose",
      "Stop sharing any time",
    ],
    art: ART["icon-id"],
    tint: "bg-tint-rose",
  },
  {
    value: "providers",
    label: "Doctors",
    title: "A patient's history, the moment they walk in",
    body: "When the patient says yes, see records you can trust, instead of digging through paper files or waiting on another hospital.",
    points: [
      "Records from other hospitals, when the patient says yes",
      "Fewer repeated tests and questions",
      "Add results straight to the patient's K-ID",
    ],
    art: ART["icon-folder"],
    tint: "bg-tint-peach",
  },
  {
    value: "systems",
    label: "Hospital staff",
    title: "Less paperwork for your team",
    body: "Records arrive neat and checked, so staff spend less time chasing files and typing things in again.",
    points: [
      "Every record shows which hospital added it",
      "Two-step sign-in for staff accounts",
      "A note of the patient's yes for every file opened",
    ],
    art: ART["icon-clock"],
    tint: "bg-tint-sand",
  },
  {
    value: "organisations",
    label: "Organisations",
    title: "Health details you can trust, with permission",
    body: "Schools, employers and insurers can ask for the health details they need, and the patient decides what to share.",
    points: [
      "Ask for records with the patient's permission",
      "Certificates and vaccine records, checked at the source",
      "Access ends when the patient says so",
    ],
    art: ART["icon-shield"],
    tint: "bg-tint-plum",
  },
] as const;

type Audience = (typeof VIEWS)[number]["value"];

export function Audiences() {
  const [value, setValue] = useState<Audience>("patients");
  const reduce = useReducedMotion();
  const view = VIEWS.find((item) => item.value === value) ?? VIEWS[0];

  return (
    <div className="grid gap-10">
      <SegmentedControl label="Choose who you are" options={VIEWS} value={value} onChange={setValue} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view.value}
          className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={reduce ? { duration: 0 } : { ...SPRING, duration: 0.35 }}
        >
          <div className="grid gap-4">
            <h3 className="type-h3 md:text-[28px] md:leading-9">{view.title}</h3>
            <p className="type-lead-sm text-ink-muted">{view.body}</p>
            <ul className="mt-2 grid gap-3">
              {view.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Icon name="check" className="size-5 shrink-0 text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className={cn("grid aspect-[4/3] place-items-center rounded-xl", view.tint)}>
            <Image
              src={view.art.src}
              alt=""
              width={view.art.width}
              height={view.art.height}
              className="kv-float w-[180px] md:w-[230px]"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
