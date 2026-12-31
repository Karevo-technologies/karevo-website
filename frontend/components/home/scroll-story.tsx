"use client";

// How K-ID works, built to the motion guide (30 December 2026). One section
// sticks to the screen while people scroll through four topics. Each topic
// takes 110% of a screen-height of scrolling.
//
// The one rule: words, dots and position follow the scroll, frame by frame;
// the 3D scene runs on its own clock. Each scene is a stack of see-through
// layers. The room changes colour (160ms), the scene builds in (platform,
// then the main object, then the helpers), holds and floats, and clears away
// (320ms) before the next topic, leaving the empty coloured room. The last
// topic never clears. Everything runs backwards when people scroll up, and
// the buttons never move.
//
// On phones it stays pinned as one coloured card per topic: words on top,
// buttons under them, the scene in the bottom half, and the browser bar takes
// the room's colour. With less motion asked for, the four topics are shown
// one under another with their scenes complete.

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { clamp01 } from "@/lib/motion";
import { SCENES, type SceneKey } from "@/lib/scenes";
import { onScroll, scrollToY } from "@/lib/scroll";
import { SIGNUP_URL } from "@/lib/site";
import { ButtonLink } from "../button";
import type { IconName } from "../icons";
import { Container } from "../layout";
import { Reveal } from "../reveal";
import { Room } from "../scene";
import { StatusTag, type TagVariant } from "../status-tag";

type Topic = {
  key: SceneKey;
  title: string;
  body: string;
  tag: { variant: TagVariant; icon: IconName; label: string };
};

const TOPICS: Topic[] = [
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

const N = TOPICS.length;

function Actions({ story }: { story?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3 md:gap-4">
      <ButtonLink href={SIGNUP_URL} arrow className={story ? "kv-story-main max-md:h-12 max-md:px-4" : undefined}>
        Get your K-ID
      </ButtonLink>
      <ButtonLink
        href="/k-id"
        variant="neutral"
        className={story ? "kv-story-alt max-md:h-12 max-md:px-4" : undefined}
      >
        Learn about K-ID
      </ButtonLink>
    </div>
  );
}

export function ScrollStory() {
  return (
    <section id="how-it-works" aria-labelledby="story-heading" className="relative">
      <h2 id="story-heading" className="sr-only">
        How K-ID works
      </h2>
      <PinnedStory />
      <StackedStory />
    </section>
  );
}

function PinnedStory() {
  const story = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const words = useRef<Array<HTMLDivElement | null>>([]);
  const rooms = useRef<Array<HTMLDivElement | null>>([]);
  const dots = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const el = story.current;
    if (!el) return;
    const small = window.matchMedia("(max-width: 49.99rem)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const barColour = meta?.content ?? "#530a39";
    let at = -1;
    let tinted = false;

    const job = () => {
      if (calm.matches) return; // the stacked version is showing
      const box = el.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      const p = clamp01(-box.top / span) * N;
      const now = Math.min(N - 1, Math.floor(p));
      // Start building as the section arrives, not only once it sticks.
      const near = box.top < window.innerHeight * 0.45 && box.bottom > 0;
      const rise = small.matches ? 60 : 150;

      for (let i = 0; i < N; i++) {
        const x = p - i; // progress through this topic, 0 to 1
        const come = i === 0 ? 1 : clamp01((x + 0.02) / 0.2);
        const go = i === N - 1 ? 1 : clamp01((1.02 - x) / 0.08);
        const word = words.current[i];
        if (word) {
          const shown = come * go;
          word.style.opacity = String(shown);
          word.style.transform = `translate3d(0, ${(1 - come) * rise - (1 - go) * 40}px, 0)`;
          word.style.visibility = shown > 0 ? "visible" : "hidden";
        }
        const room = rooms.current[i];
        room?.classList.toggle("is-now", i === now);
        room?.classList.toggle("is-build", near && i === now && (x < 0.9 || i === N - 1));
        const dot = dots.current[i];
        if (dot) {
          dot.classList.toggle("is-on", i === now);
          dot.style.setProperty("--f", i === now ? String(clamp01(x)) : "0");
          if (i === now) dot.setAttribute("aria-current", "step");
          else dot.removeAttribute("aria-current");
        }
      }

      if (now !== at) {
        at = now;
        stage.current?.setAttribute("data-room", SCENES[TOPICS[now].key].dark ? "dark" : "light");
      }

      // On phones, while the card fills the screen, the browser bar takes the room's colour.
      const tint = small.matches && box.top <= 0 && box.bottom >= window.innerHeight;
      if (meta && (tint || tinted)) {
        meta.content = tint ? SCENES[TOPICS[now].key].room[0] : barColour;
        tinted = tint;
      }
    };

    // Phones: the scene takes the room left under the words and buttons.
    // Measured when the layout changes, never on a scroll frame.
    const sizer = new ResizeObserver(() => {
      if (copy.current) stage.current?.style.setProperty("--copy", `${copy.current.offsetHeight}px`);
    });
    if (copy.current) sizer.observe(copy.current);

    const stop = onScroll(job);
    return () => {
      stop();
      sizer.disconnect();
      if (meta) meta.content = barColour;
    };
  }, []);

  // A dot takes you to the middle of its topic.
  const goTo = (index: number) => {
    const el = story.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    scrollToY(top + (span * (index + 0.4)) / N);
  };

  return (
    <div ref={story} className="relative h-[540vh] motion-reduce:hidden">
      {/* Screen readers get all four topics at once, as a list. */}
      <ol className="sr-only">
        {TOPICS.map((topic) => (
          <li key={topic.key}>
            <h3>{topic.title}</h3>
            <p>{topic.body}</p>
          </li>
        ))}
      </ol>

      <div className="sticky top-0 h-svh">
        <div
          ref={stage}
          data-room="light"
          className="absolute inset-x-4 bottom-4 top-4 mx-auto max-h-[720px] md:relative md:inset-auto md:grid md:h-full md:max-h-none md:max-w-[1248px] md:grid-cols-2 md:items-center md:gap-16 md:px-6 md:py-10 lg:gap-20"
        >
          {/* The rooms: the whole card on phones, a square on the right on desktop. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-xl md:relative md:inset-auto md:order-2 md:aspect-square md:w-full md:max-w-[min(560px,calc(100svh_-_80px))] md:justify-self-end"
          >
            {TOPICS.map((topic, index) => (
              <Room
                key={topic.key}
                name={topic.key}
                eager={index === 0}
                sizes="(max-width: 800px) 92vw, 560px"
                className={index === 0 ? "is-now" : undefined}
                roomRef={(node) => {
                  rooms.current[index] = node;
                }}
              />
            ))}
          </div>

          <div
            ref={copy}
            className="relative z-10 grid content-start justify-items-start gap-6 p-5 md:order-1 md:min-h-[460px] md:grid-rows-[auto_1fr_auto] md:gap-6 md:p-0"
          >
            <div
              role="group"
              aria-label="Choose a step"
              className="hidden h-8 items-center gap-1.5 rounded-full bg-surface-muted px-3 md:inline-flex"
            >
              {TOPICS.map((topic, index) => (
                <button
                  key={topic.key}
                  ref={(node) => {
                    dots.current[index] = node;
                  }}
                  type="button"
                  aria-label={topic.title}
                  onClick={() => goTo(index)}
                  className={cn(
                    "kv-dot relative h-2.5 w-2.5 overflow-hidden rounded-full bg-line-strong",
                    index === 0 && "is-on",
                  )}
                >
                  <i className="absolute inset-0 origin-left scale-x-[var(--f,0)] rounded-full bg-accent" />
                </button>
              ))}
            </div>

            {/* The words for all four topics share one spot; the scroll sets which one shows. */}
            <div className="grid w-full" aria-hidden="true">
              {TOPICS.map((topic, index) => (
                <div
                  key={topic.key}
                  ref={(node) => {
                    words.current[index] = node;
                  }}
                  className="[grid-area:1/1] will-change-transform"
                  style={index === 0 ? undefined : { opacity: 0, visibility: "hidden" }}
                >
                  <h3
                    className={cn(
                      "mb-3 font-display text-[30px] font-bold leading-9 tracking-[-0.02em] md:mb-4 md:text-[40px] md:leading-[48px] md:text-ink",
                      SCENES[topic.key].dark ? "max-md:text-white" : "max-md:text-plum-950",
                    )}
                  >
                    {topic.title}
                  </h3>
                  <p
                    className={cn(
                      "mb-5 max-w-[500px] text-[16px] leading-[26px] md:mb-6 md:type-lead-sm md:text-ink-muted",
                      SCENES[topic.key].dark ? "max-md:text-white/85" : "max-md:text-plum-950/80",
                    )}
                  >
                    {topic.body}
                  </p>
                  <StatusTag {...topic.tag} />
                </div>
              ))}
            </div>

            <Actions story />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackedStory() {
  return (
    <Container className="hidden py-20 motion-reduce:block">
      {/* Wide screens: image beside text, sides alternating. */}
      <ol className="grid gap-16 md:gap-24">
        {TOPICS.map((topic, index) => (
          <Reveal as="li" inView key={topic.key} className="grid gap-5 md:grid-cols-2 md:items-center md:gap-16">
            <Image
              src={`/art/scene-${topic.key}.webp`}
              alt=""
              width={720}
              height={720}
              sizes="(max-width: 800px) 100vw, 560px"
              className={cn(
                "aspect-square w-full max-w-[560px] rounded-xl object-cover",
                SCENES[topic.key].ground,
                index % 2 === 1 && "md:order-2 md:justify-self-end",
              )}
            />
            <div className="grid max-w-[500px] justify-items-start gap-5">
              <h3 className="type-h2">{topic.title}</h3>
              <p className="type-lead-sm text-ink-muted">{topic.body}</p>
              <StatusTag {...topic.tag} />
            </div>
          </Reveal>
        ))}
      </ol>
      <div className="mt-14">
        <Actions />
      </div>
    </Container>
  );
}
