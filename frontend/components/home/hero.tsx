"use client";

// The top of the home page: the hero, and the K-ID section after it, joined by
// the phone hand-off from the motion guide (30 December 2026).
//
// The hero is the flat plum from the Figma background, with its two glowing
// rings behind the phone (see lib/art.ts). As the page scrolls, the phone
// moves slower than the page, so the hero seems to slide past behind it. It
// lands 36px inside the K-ID section's plum tile, then scrolls away with it,
// cropped by the tile's bottom edge. Its speed is worked out so it lands
// while the tile is on screen, and never goes above 0.32 of the page speed.
// On phones, once it lands, it slides down out of sight, changes to the
// Records screen and comes back up; scrolling back up reverses that.
//
// With less motion asked for, the phone stays in the hero and the tile shows
// its own still phone.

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

const FASTEST = 0.32; // the most the phone moves for each pixel scrolled
const REST = 40; // where the tile's top is on screen when the phone lands
const INSET = 36; // gap between the tile's top and the landed phone
const SWAP_HALF = 500; // ms: down out of sight, then back up with the other screen

const POINTS = [
  "Test results, prescriptions and visit notes",
  "Added by the hospital or lab that saw you",
  "Open them on your phone, any time",
  "Nobody else sees them unless you say yes",
];

export function Hero() {
  const calm = useCalm();
  const hand = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const tile = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState<AppShot>("home");

  useEffect(() => {
    const handEl = hand.current;
    const phoneEl = phone.current;
    const innerEl = inner.current;
    const tileEl = tile.current;
    if (calm || !handEl || !phoneEl || !innerEl || !tileEl) return;

    const small = window.matchMedia("(max-width: 49.99rem)");
    let handTop = 0; // page position of the hero and K-ID section together
    let slotTop = 0; // the phone's resting top, measured from there
    let height = 0;
    let tileBottom = 0;
    let land = 0;
    let speed = 0;
    let y = 0;
    let shown: AppShot = "home";
    let wanted: AppShot = "home";
    let swapping = false;
    let alive = true;
    const running: Animation[] = [];

    // On load, after fonts load and when the layout changes: never on a scroll frame.
    const measure = () => {
      const box = handEl.getBoundingClientRect();
      const phoneBox = phoneEl.getBoundingClientRect();
      const tileBox = tileEl.getBoundingClientRect();
      handTop = box.top + window.scrollY;
      slotTop = phoneBox.top - y - box.top;
      height = phoneBox.height;
      const tileTop = tileBox.top - box.top;
      tileBottom = tileBox.bottom - box.top;
      land = tileTop + INSET - slotTop;
      speed = Math.max(0, Math.min(FASTEST, (slotTop - REST - INSET) / (tileTop - REST)));
    };

    const swap = async () => {
      swapping = true;
      // Far enough to drop below the tile's bottom edge, which hides it.
      const drop = Math.max(160, tileBottom - (slotTop + y));
      const down = innerEl.animate([{ transform: "translateY(0)" }, { transform: `translateY(${drop}px)` }], {
        duration: SWAP_HALF,
        easing: "cubic-bezier(0.6, 0, 0.9, 0.4)",
        fill: "forwards",
      });
      running.push(down);
      await down.finished.catch(() => {});
      if (!alive) return;
      shown = wanted;
      setShot(shown);
      const up = innerEl.animate([{ transform: `translateY(${drop}px)` }, { transform: "translateY(0)" }], {
        duration: SWAP_HALF,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        fill: "forwards",
      });
      running.push(up);
      await up.finished.catch(() => {});
      if (!alive) return;
      down.cancel();
      up.cancel();
      running.length = 0;
      swapping = false;
      if (wanted !== shown) void swap();
    };

    const apply = () => {
      const scrolled = Math.max(0, window.scrollY - handTop);
      y = Math.min(land, scrolled * (1 - speed));
      phoneEl.style.transform = `translate3d(0, ${y}px, 0)`;
      // Nothing shows below the tile's bottom edge (a negative inset reaches down to it).
      const cut = slotTop + y + height - tileBottom;
      phoneEl.style.clipPath = `inset(-80px -50vw ${cut}px -50vw)`;

      wanted = small.matches && y >= land - 1 ? "records" : "home";
      if (wanted === shown || swapping) return;
      if (small.matches) void swap();
      else {
        shown = wanted;
        setShot(shown);
      }
    };

    const remeasure = () => {
      measure();
      apply();
    };
    remeasure();
    const observer = new ResizeObserver(remeasure);
    observer.observe(handEl);
    document.fonts?.ready.then(() => alive && remeasure());
    const stop = onScroll(apply);

    return () => {
      alive = false;
      stop();
      observer.disconnect();
      running.forEach((animation) => animation.cancel());
      phoneEl.style.transform = "";
      phoneEl.style.clipPath = "";
    };
  }, [calm]);

  return (
    <div ref={hand} className="kv-hand relative">
      <section className="on-hero relative z-10 overflow-x-clip bg-[#530a39] text-on-hero">
        <div className="mx-auto grid max-w-[1248px] gap-6 px-5 pt-[112px] md:min-h-[740px] md:grid-cols-[1.25fr_1fr] md:items-center md:gap-10 md:px-6 md:pt-24">
          <div className="relative z-10 md:pb-20">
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

          {/* The phone starts here and overhangs the hero's bottom edge. The
              rings stay in the hero, cropped at its bottom edge. */}
          <div className="relative h-[calc(var(--ph)*0.55)] md:h-auto md:self-stretch">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[50vw] -top-[400px] bottom-0 overflow-hidden">
              <Image
                {...ART["hero-rings"]}
                alt=""
                priority
                className="absolute left-1/2 top-[calc(408px_-_var(--ph)*0.13)] w-[calc(var(--pw)*1.5)] max-w-none -translate-x-[56%] select-none md:top-[calc(520px_-_var(--ph)*0.13)]"
              />
            </div>
            <div
              ref={phone}
              className="kv-phone-box absolute left-1/2 top-2 z-20 ml-[calc(var(--pw)*-0.5)] will-change-transform md:top-[120px]"
            >
              <Reveal i={4} className="absolute inset-0">
                <div ref={inner} className="absolute inset-0">
                  <PhoneMock show={calm ? "home" : shot} priority className="kv-phone" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="k-id" className="relative py-20 md:py-[120px]">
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

          {/* The phone lands here; on phones the tile comes first, so the phone
              never covers the words. The same plum and rings as the hero. With
              less motion it has its own still phone. */}
          <div
            ref={tile}
            className="relative order-first h-[calc(var(--ph)*0.82_+_36px)] overflow-hidden rounded-xl bg-[#530a39] md:order-none"
          >
            <Image
              {...ART["hero-rings"]}
              alt=""
              className="pointer-events-none absolute left-1/2 top-[calc(36px_-_var(--ph)*0.13)] w-[calc(var(--pw)*1.5)] max-w-none -translate-x-[56%] select-none"
            />
            <div className="kv-phone-box absolute left-1/2 top-9 ml-[calc(var(--pw)*-0.5)] hidden motion-reduce:block">
              <PhoneMock show="records" className="kv-phone" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
