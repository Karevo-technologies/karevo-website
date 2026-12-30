"use client";

// The home hero: words left, the patient app right, two 3D pebbles around it.
// On load everything rises in, 90ms apart, then the app acts out the product
// once: City Lab's request is approved with a tap, and City Lab's new record
// arrives. As the page scrolls, the phone and the pebbles move at slightly
// different speeds for depth (they follow the scroll exactly, frame by
// frame). With less motion asked for, everything stays still.

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ART } from "@/lib/art";
import { onScroll } from "@/lib/scroll";
import { SIGNUP_URL } from "@/lib/site";
import { ButtonLink } from "../button";
import { Reveal } from "../reveal";
import { PhoneMock } from "./phone-mock";

// How far each piece moves for every pixel scrolled: the phone a little
// faster than the page, the pebbles slower, so they seem further away.
const DEPTH = { phone: -0.1, coral: 0.2, rose: 0.12 };

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const coral = useRef<HTMLDivElement>(null);
  const rose = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let height = el.offsetHeight;
    const observer = new ResizeObserver(() => {
      height = el.offsetHeight;
    });
    observer.observe(el);
    const pieces: Array<[HTMLDivElement | null, number]> = [
      [phone.current, DEPTH.phone],
      [coral.current, DEPTH.coral],
      [rose.current, DEPTH.rose],
    ];
    const stop = onScroll(() => {
      // Only while the hero is on screen.
      const y = Math.min(window.scrollY, height);
      for (const [piece, depth] of pieces) {
        if (piece) piece.style.transform = `translate3d(0, ${(y * depth).toFixed(1)}px, 0)`;
      }
    });
    return () => {
      stop();
      observer.disconnect();
      for (const [piece] of pieces) if (piece) piece.style.transform = "";
    };
  }, []);

  return (
    <section
      ref={section}
      className="on-hero relative z-10 overflow-x-clip bg-gradient-to-b from-hero-from to-hero-to text-on-hero"
    >
      <div className="mx-auto grid max-w-[1248px] items-center gap-6 px-5 pt-[112px] md:min-h-[760px] md:grid-cols-[1.25fr_1fr] md:gap-10 md:px-6 md:pt-24">
        <div className="md:pb-20">
          <Reveal i={0}>
            <span className="inline-flex h-9 items-center gap-2 rounded-full bg-pill-on-hero px-4 text-[14px] font-semibold leading-5 text-white">
              <i className="size-2 rounded-full bg-rose-300" aria-hidden="true" />
              Secure, portable, patient-first
            </span>
          </Reveal>
          <Reveal i={1}>
            <h1 className="type-hero-sm mb-4 mt-5 max-w-[620px] md:type-hero">
              Your health records, wherever you go
            </h1>
          </Reveal>
          <Reveal i={2}>
            <p className="type-lead-sm mb-10 max-w-[520px] text-on-hero-muted md:type-lead">
              Karevo gives you one secure health ID. Verified clinics add your records to it, and you
              decide who sees them.
            </p>
          </Reveal>
          <Reveal i={3} className="flex flex-wrap gap-4">
            <ButtonLink href={SIGNUP_URL} variant="hero" arrow>
              Get started
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="hero-secondary">
              Learn more
            </ButtonLink>
          </Reveal>
        </div>

        <div className="relative h-[540px] md:h-[664px] md:self-end">
          <div ref={coral} className="absolute -right-6 top-0 md:-right-5 md:top-6">
            <Image {...ART["pebble-coral"]} alt="" priority data-hero-art="" className="kv-float w-32 md:w-[210px]" />
          </div>
          <div ref={rose} className="absolute -left-4 bottom-28 md:-left-8 md:bottom-24">
            <Image
              {...ART["pebble-rose"]}
              alt=""
              priority
              data-hero-art=""
              className="kv-float kv-float-b w-28 md:w-[180px]"
            />
          </div>
          <div ref={phone} className="absolute left-1/2 top-0 -ml-[156px] origin-top scale-[0.82] md:top-16 md:scale-100">
            <Reveal i={4}>
              <PhoneMock live />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
