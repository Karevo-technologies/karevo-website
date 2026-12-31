"use client";

// Large tinted cards, each with one 3D object, a heading and a short
// paragraph. Each tint is a topic's home: peach for records, plum for
// privacy, rose for identity and you.
//
// Phones: the cards stack in one column and pin one over another as you
// scroll; the card underneath shrinks back and dims as the next one covers
// it, following the scroll. Each card's object swings in as the card
// arrives, then floats. Desktop: two cards side by side over a wide one.
// With less motion asked for, the cards are a plain column.

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { clamp01 } from "@/lib/motion";
import { onScroll } from "@/lib/scroll";
import { ART } from "@/lib/art";

type Card = {
  title: string;
  body: string;
  art: { src: string; width: number; height: number };
  tint: string;
};

// Phones: where each card pins, so the ones below peek out above it.
const PIN_TOP = 20;
const PIN_STEP = 14;
const SHRINK = 0.06;
const DIM = 0.14;

function TintCard({ card, wide, index }: { card: Card; wide?: boolean; index: number }) {
  return (
    <div
      data-stack=""
      className={cn("kv-stack-item", wide && "md:col-span-2")}
      style={{ top: PIN_TOP + index * PIN_STEP }}
    >
      <article
        className={cn(
          "kv-stack-card group relative grid h-full content-start gap-3 overflow-hidden rounded-xl p-8 max-md:min-h-[330px] md:p-10",
          card.tint,
          wide && "md:grid-cols-[auto_1fr] md:items-center md:gap-x-7 md:px-10 md:py-7",
        )}
      >
        <Image
          src={card.art.src}
          alt=""
          width={card.art.width}
          height={card.art.height}
          className={cn("kv-stack-art size-[96px] object-contain object-left", wide ? "mb-4 md:mb-0" : "mb-4")}
        />
        <div className="grid gap-3">
          <h3 className="font-display text-[24px] font-bold leading-8 tracking-[-0.01em] md:text-[28px] md:leading-9">
            {card.title}
          </h3>
          <p className="max-w-[460px] text-ink-muted">{card.body}</p>
        </div>
        {/* Darkens the card as the next one slides over it. */}
        <span aria-hidden="true" className="kv-stack-shade pointer-events-none absolute inset-0 bg-plum-950 opacity-0" />
      </article>
    </div>
  );
}

export function TintCards({ cards }: { cards: [Card, Card, Card] }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const small = window.matchMedia("(max-width: 49.99rem)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = [...el.querySelectorAll<HTMLElement>("[data-stack]")];
    const cardsEls = items.map((item) => item.querySelector<HTMLElement>(".kv-stack-card"));
    const shades = items.map((item) => item.querySelector<HTMLElement>(".kv-stack-shade"));

    // Each object swings in once, as its card arrives.
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            seen.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.35 },
    );
    items.forEach((item) => seen.observe(item));

    const job = () => {
      const stacking = small.matches && !calm.matches;
      items.forEach((item, i) => {
        const card = cardsEls[i];
        const shade = shades[i];
        const next = items[i + 1];
        if (!card || !shade) return;
        if (!stacking || !next) {
          card.style.transform = "";
          shade.style.opacity = "0";
          return;
        }
        // How much of this card the next one covers, from 0 to 1.
        const gap = next.getBoundingClientRect().top - item.getBoundingClientRect().top;
        const covered = clamp01(1 - (gap - PIN_STEP) / Math.max(1, item.offsetHeight));
        card.style.transform = covered > 0 ? `scale(${(1 - SHRINK * covered).toFixed(4)})` : "";
        shade.style.opacity = (DIM * covered).toFixed(3);
      });
    };
    const stop = onScroll(job);
    return () => {
      stop();
      seen.disconnect();
    };
  }, []);

  const [first, second, third] = cards;
  return (
    <div ref={wrap} className="kv-stack flex flex-col gap-5 md:grid md:grid-cols-[1.4fr_1fr]">
      <TintCard card={first} index={0} />
      <TintCard card={second} index={1} />
      <TintCard card={third} wide index={2} />
    </div>
  );
}

export const HOME_TINT_CARDS: [Card, Card, Card] = [
  {
    title: "Your records stop getting lost",
    body: "Paper folders tear, fade and go missing when you need them most. K-ID keeps every result safe in one place.",
    art: ART["icon-folder"],
    tint: "bg-tint-peach",
  },
  {
    title: "Only you decide",
    body: "No hospital, staff member or stranger can open your records unless you say yes.",
    art: ART["icon-shield"],
    tint: "bg-tint-plum",
  },
  {
    title: "Less explaining, more care",
    body: "When you say yes, a new doctor can see your history before you sit down, so you don't have to explain it all again.",
    art: ART["icon-heart"],
    tint: "bg-tint-rose",
  },
];
