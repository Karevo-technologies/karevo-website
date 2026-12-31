"use client";

// How K-ID works, as a record thread: a plum line runs through the four
// steps and draws itself as you scroll, carrying a record down with it
// (your records follow you). When the line reaches a step, its marker lights
// up and its 3D scene builds; scrolling back up undoes it. Each step's words
// slide in following the scroll. The line, the record and the words follow
// the scroll frame by frame; the scenes run on their own clock.
//
// Desktop: the line runs down the middle, scenes and words alternate sides.
// Phones: the line runs down the left, each step stacked beside it.
// With less motion asked for, everything is shown complete.

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { clamp01 } from "@/lib/motion";
import type { SceneKey } from "@/lib/scenes";
import { onScroll } from "@/lib/scroll";
import { SIGNUP_URL } from "@/lib/site";
import { ButtonLink } from "../button";
import { Icon, type IconName } from "../icons";
import { Container, SectionHeading } from "../layout";
import { Scene } from "../scene";
import { StatusTag, type TagVariant } from "../status-tag";

type Step = {
  key: SceneKey;
  title: string;
  body: string;
  tag: { variant: TagVariant; icon: IconName; label: string };
};

const STEPS: Step[] = [
  {
    key: "id",
    title: "Get your K-ID",
    body: "Sign up in a few minutes. Your K-ID is yours for life, and it is not tied to any one hospital.",
    tag: { variant: "success", icon: "check", label: "Ready in minutes" },
  },
  {
    key: "records",
    title: "Your records come to you",
    body: "When you visit a hospital, clinic, lab or pharmacy, they add your results, prescriptions and visit notes for you. Only places we have checked can do this.",
    tag: { variant: "info", icon: "info", label: "Added by your hospital" },
  },
  {
    key: "access",
    title: "You say who can look",
    body: "No hospital sees your records until you say yes. You choose what they see and for how long, and you can stop it any time.",
    tag: { variant: "success", icon: "lock", label: "You approve every share" },
  },
  {
    key: "care",
    title: "Your medicines, never forgotten",
    body: "Every prescription stays on your K-ID, so your next doctor or pharmacist knows what you are taking.",
    tag: { variant: "info", icon: "pill", label: "Saved to your K-ID" },
  },
];

// The line's tip sits this far down the screen.
const TIP = 0.58;
// Words slide in over this much of the screen, coming up this far.
const WORDS_SPAN = 0.32;
const WORDS_RISE = 40;

export function HowItWorks() {
  const list = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const bead = useRef<HTMLDivElement>(null);
  const steps = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = steps.current.filter((item): item is HTMLLIElement => Boolean(item));
    const parts = items.map((item) => ({
      node: item.querySelector<HTMLElement>(".kv-node"),
      stage: item.querySelector<HTMLElement>(".kv-stage"),
      words: item.querySelector<HTMLElement>(".kv-step-words"),
    }));

    // Positions within the list, measured on load and when the layout
    // changes, never on a scroll frame. offsetTop ignores transforms.
    let top = 0;
    let height = 1;
    let marks: number[] = [];
    let wordTops: number[] = [];
    const measure = () => {
      top = el.getBoundingClientRect().top + window.scrollY;
      height = Math.max(1, el.offsetHeight);
      // Markers never move with the scroll, so their box is safe to read here.
      marks = items.map((item, i) => {
        const box = parts[i].node?.getBoundingClientRect();
        return box ? box.top + box.height / 2 + window.scrollY - top : item.offsetTop;
      });
      wordTops = items.map((item, i) => item.offsetTop + (parts[i].words?.offsetTop ?? 0));
    };

    const job = () => {
      const done = calm.matches;
      const tip = done ? height : Math.max(0, Math.min(height, window.scrollY + window.innerHeight * TIP - top));
      if (fill.current) fill.current.style.transform = `scaleY(${(tip / height).toFixed(4)})`;
      if (bead.current) bead.current.style.transform = `translate3d(0, ${tip.toFixed(1)}px, 0)`;
      items.forEach((_, i) => {
        const on = done || tip >= marks[i];
        parts[i].node?.classList.toggle("is-on", on);
        parts[i].stage?.classList.toggle("is-built", on);
        const words = parts[i].words;
        if (words) {
          const come = done
            ? 1
            : clamp01((window.scrollY + window.innerHeight * 0.92 - (top + wordTops[i])) / (window.innerHeight * WORDS_SPAN));
          words.style.opacity = String(come);
          words.style.transform = come === 1 ? "" : `translate3d(0, ${((1 - come) * WORDS_RISE).toFixed(1)}px, 0)`;
        }
      });
    };

    measure();
    const observer = new ResizeObserver(() => {
      measure();
      job();
    });
    observer.observe(el);
    observer.observe(document.body);
    const stop = onScroll(job);
    return () => {
      stop();
      observer.disconnect();
    };
  }, []);

  return (
    <section id="how-it-works" className="py-20 md:py-[120px]">
      <Container>
        <SectionHeading
          title="How K-ID works,"
          accent="step by step"
          lead="Four simple steps, and your records follow you through all of them."
          className="mb-14 md:mb-20"
        />

        <div ref={list} className="relative">
          {/* The thread, and the record it carries. */}
          <div aria-hidden="true" className="absolute inset-y-0 left-[19px] w-[2px] md:left-1/2 md:-ml-px">
            <div className="absolute inset-0 rounded-full bg-line" />
            <div ref={fill} className="kv-thread absolute inset-0 origin-top rounded-full bg-accent" />
            <div ref={bead} className="kv-bead absolute left-1/2 top-0 -ml-4 -mt-4">
              <span className="grid size-8 place-items-center rounded-full bg-action text-on-action shadow-float ring-4 ring-surface">
                <Icon name="file" className="size-4" />
              </span>
            </div>
          </div>

          <ol className="grid gap-16 md:gap-28">
            {STEPS.map((step, index) => {
              const flip = index % 2 === 1;
              return (
                <li
                  key={step.key}
                  ref={(node) => {
                    steps.current[index] = node;
                  }}
                  className="relative grid gap-6 pl-14 md:grid-cols-2 md:items-center md:gap-0 md:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="kv-node absolute left-2 top-0 grid size-6 place-items-center rounded-full border-2 border-line-strong bg-surface font-display text-[12px] font-bold text-ink-muted md:left-1/2 md:top-1/2 md:size-8 md:-translate-x-1/2 md:-translate-y-1/2 md:text-[14px]"
                  >
                    {index + 1}
                  </span>
                  <div className={cn("md:px-14 lg:px-20", flip && "md:order-2")}>
                    <Scene
                      name={step.key}
                      built={false}
                      eager={index === 0}
                      sizes="(max-width: 800px) 85vw, 460px"
                      className={cn("w-full md:max-w-[460px]", flip ? "md:mr-auto" : "md:ml-auto")}
                    />
                  </div>
                  <div className={cn("md:px-14 lg:px-20", flip && "md:order-1 md:justify-self-end")}>
                    <div className="kv-step-words grid max-w-[440px] justify-items-start gap-4">
                      <span className="font-display text-[14px] font-bold leading-5 text-accent">
                        Step {index + 1} of {STEPS.length}
                      </span>
                      <h3 className="font-display text-[26px] font-bold leading-8 tracking-[-0.02em] md:text-[34px] md:leading-[42px]">
                        {step.title}
                      </h3>
                      <p className="type-lead-sm text-ink-muted">{step.body}</p>
                      <StatusTag {...step.tag} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-16 flex flex-wrap gap-4 pl-14 md:justify-center md:pl-0">
          <ButtonLink href={SIGNUP_URL} arrow>
            Get your K-ID
          </ButtonLink>
          <ButtonLink href="/k-id" variant="neutral">
            Learn about K-ID
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
