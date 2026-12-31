"use client";

// The top of the home page: the hero, and the K-ID section after it, share one
// iPhone. In the hero it stands on the right (under the words on phones), in
// front of the two glowing rings from the Figma background (flat #530a39 with
// the rings cropped out, see lib/art.ts). As the page
// scrolls, the phone stays where it is on screen while the hero moves away.
// The K-ID card comes up behind it, the phone sinks into the card, and its
// screen swipes from Home to Records as it lands. From then on it moves with
// the card. Scrolling back up plays it backwards.
//
// How: the phone sits in an invisible lane that runs from its place in the
// hero down to its place in the card, and is sticky inside it, so the browser
// itself holds it on screen and lets it go at the card. The lane is measured
// on load and when the layout changes, never on a scroll frame. The scroll job
// only works out where the card's bottom edge is, to hide the part of the
// phone below it, and when to change the screen.
//
// Before that runs (the first paint) and with less motion asked for, there is
// no lane: one phone stands in the hero on Home and one in the card on
// Records, both still.

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ART } from "@/lib/art";
import { useCalm } from "@/lib/calm";
import { onScroll } from "@/lib/scroll";
import { SIGNUP_URL } from "@/lib/site";
import { ButtonLink } from "../button";
import { Icon } from "../icons";
import { Reveal } from "../reveal";
import { PhoneMock, type AppShot } from "./phone-mock";

const POINTS = [
  "Test results, prescriptions and visit notes",
  "Added by the hospital or lab that saw you",
  "Open them on your phone, any time",
  "Nobody else sees them unless you say yes",
];

// The screen starts changing this far before the phone lands, so the swipe
// finishes as it lands.
const SWAP_EARLY = 140;

export function Hero() {
  const calm = useCalm();
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const lane = useRef<HTMLDivElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState<AppShot>("home");

  useEffect(() => {
    const el = stage.current;
    const from = slot.current;
    const to = dock.current;
    const box = card.current;
    const path = lane.current;
    const phone = rider.current;
    if (calm || !el || !from || !to || !box || !path || !phone) return;

    // Page positions, measured on load and when the layout changes.
    let slotTop = 0;
    let dockTop = 0;
    let cardBottom = 0;
    let height = 0;
    // Where the phone rests on screen while the page moves (its sticky top).
    let rest = 0;
    let shown: AppShot = "home";

    const measure = () => {
      const y = window.scrollY;
      const s = el.getBoundingClientRect();
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      slotTop = a.top + y;
      dockTop = b.top + y;
      cardBottom = box.getBoundingClientRect().bottom + y;
      height = a.height;
      path.style.top = `${a.top - s.top}px`;
      path.style.left = `${a.left - s.left}px`;
      path.style.width = `${a.width}px`;
      path.style.height = `${b.bottom - a.top}px`;
      rest = Number.parseFloat(getComputedStyle(phone).top) || 0;
    };

    const job = () => {
      const y = window.scrollY;
      const natural = slotTop - y;
      const top = natural >= rest ? natural : Math.min(rest, dockTop - y);
      // The part of the phone below the card's bottom edge is hidden, as if
      // it had slipped into the card.
      const hidden = Math.max(0, top + height - (cardBottom - y));
      phone.style.clipPath = hidden > 0 ? `inset(-80px -80px ${hidden.toFixed(1)}px -80px)` : "";
      const next: AppShot = dockTop - y <= rest + SWAP_EARLY ? "records" : "home";
      if (next !== shown) {
        shown = next;
        setShot(next);
      }
    };

    el.classList.add("is-riding");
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
      el.classList.remove("is-riding");
      phone.style.clipPath = "";
    };
  }, [calm]);

  return (
    <div ref={stage} className="kv-ride relative">
      <section className="on-hero relative z-10 overflow-x-clip bg-[#530a39] text-on-hero">
        <div className="mx-auto grid max-w-[1248px] gap-10 px-5 pb-14 pt-[112px] md:min-h-[calc(var(--pt)_+_var(--ph)_+_56px)] md:grid-cols-[1.25fr_1fr] md:items-start md:px-6 md:pb-0 md:pt-0">
          <div className="relative z-10 md:self-center md:py-24">
            <Reveal i={0}>
              <span className="inline-flex h-9 items-center gap-2 rounded-full bg-pill-on-hero px-4 text-[14px] font-semibold leading-5 text-white">
                <i className="size-2 rounded-full bg-rose-300" aria-hidden="true" />
                Meet K-ID, our first product
              </span>
            </Reveal>
            <Reveal i={1}>
              <h1 className="type-hero-sm mb-4 mt-5 max-w-[620px] md:type-hero">
                Your health records, wherever you go
              </h1>
            </Reveal>
            <Reveal i={2}>
              <p className="type-lead-sm mb-10 max-w-[540px] text-on-hero-muted md:type-lead">
                We are Karevo Technologies, and we make healthcare simpler. Our first product, K-ID, keeps your
                hospital records safe on your phone, and only you decide who sees them.
              </p>
            </Reveal>
            <Reveal i={3} className="flex flex-wrap gap-4">
              <ButtonLink href={SIGNUP_URL} variant="hero" arrow>
                Get your K-ID
              </ButtonLink>
              <ButtonLink href="#how-it-works" variant="hero-secondary">
                See how it works
              </ButtonLink>
            </Reveal>
          </div>

          <div className="flex justify-center">
            <div ref={slot} className="kv-phone-box relative md:mt-[var(--pt)]">
              <Image
                {...ART["hero-rings"]}
                alt=""
                priority
                className="pointer-events-none absolute left-1/2 top-[calc(var(--ph)*-0.13)] w-[calc(var(--pw)*1.5)] max-w-none -translate-x-[56%] select-none"
              />
              <div className="kv-still absolute inset-0">
                <Reveal i={4} className="absolute inset-0">
                  <PhoneMock priority className="kv-phone" />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="k-id" className="py-20 md:py-[120px]">
        <div className="mx-auto grid max-w-[1248px] items-center gap-10 px-5 md:grid-cols-[1.25fr_1fr] md:px-6">
          <div className="grid justify-items-start gap-6">
            <Reveal inView>
              <span className="font-display text-[16px] font-bold leading-6 text-accent">
                K-ID, from Karevo Technologies
              </span>
            </Reveal>
            <Reveal inView i={1}>
              <h2 className="type-h2 max-w-[560px] md:type-h1">All your hospital records in one place</h2>
            </Reveal>
            <Reveal inView i={2}>
              <p className="type-lead-sm max-w-[540px] text-ink-muted">
                When you visit a hospital, clinic or lab that works with K-ID, they send your results straight to
                you. No more lost papers, and no more doing the same test twice.
              </p>
            </Reveal>
            <ul className="grid gap-3">
              {POINTS.map((point, index) => (
                <Reveal as="li" inView i={index + 3} key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-action text-on-action">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {point}
                </Reveal>
              ))}
            </ul>
            <Reveal inView i={7} className="mt-2 flex flex-wrap gap-4">
              <ButtonLink href={SIGNUP_URL} arrow>
                Get your K-ID
              </ButtonLink>
              <ButtonLink href="/k-id" variant="neutral">
                Learn about K-ID
              </ButtonLink>
            </Reveal>
          </div>

          {/* The same plum and rings as the hero, so the phone lands somewhere
              it belongs. */}
          <div
            ref={card}
            className="relative order-first h-[calc(var(--ph)*0.8_+_48px)] overflow-hidden rounded-xl bg-[#530a39] md:order-none"
          >
            <Image
              {...ART["hero-rings"]}
              alt=""
              className="pointer-events-none absolute left-1/2 top-[calc(48px_-_var(--ph)*0.13)] w-[calc(var(--pw)*1.5)] max-w-none -translate-x-[56%] select-none"
            />
            <div ref={dock} className="kv-phone-box absolute left-1/2 top-12 -translate-x-1/2">
              <div className="kv-still absolute inset-0">
                <PhoneMock show="records" className="kv-phone" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The phone that rides the page, from the hero into the card. */}
      <div ref={lane} className="kv-rider pointer-events-none absolute z-20">
        <div ref={rider} className="kv-phone-box sticky top-[var(--pt)]">
          <Reveal i={4} className="absolute inset-0">
            <PhoneMock show={shot} priority className="kv-phone" />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
