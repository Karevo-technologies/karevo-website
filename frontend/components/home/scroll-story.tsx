"use client";

// How K-ID works, built to the motion guide v2 (31 December 2026). One section
// sticks to the screen while people scroll through four topics; each topic
// takes 110% of a screen-height of scrolling, counted from 0 to 100%.
//
//   0 to 14%      words fade in while rising 150px (220px on phones); the
//                 room takes its colour (180ms), then the scene builds
//   14 to 92%     words still; the scene floats
//   92 to 98.5%   words fade out while rising 50px (120px on phones); at 93%
//                 the scene leaves (320ms)
//   98.5 to 100%  words gone, empty room
//
// Old words are gone before new words start, so two topics never show at
// once. Words follow the scroll while it moves; 160ms after it stops they
// finish by themselves, to the nearest complete topic, and the scene with
// them, so nobody is left looking at half-faded words or an empty room. A
// scene builds only after 110ms on its topic, so fast scrolling passes over
// topics without flashing them. The first topic starts built and the last
// never leaves. Everything runs backwards when people scroll up.
//
// On phones each topic is one coloured card, clipped at its edges: words,
// tag and buttons on top, moving together as one block, and the scene in the
// bottom half; the browser bar takes the room's colour. With less motion
// asked for, or without scripts, the four topics are shown one under another
// with their scenes complete.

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

// Points in a topic, from 0 to 1 (see the table above).
const IN_END = 0.14; // words fully in
const OUT_START = 0.92; // words start to leave
const OUT_END = 0.985; // words fully gone
const SCENE_LEAVES = 0.93;

const IDLE = 160; // ms without scrolling before words and scene finish by themselves
const BUILD_WAIT = 110; // ms on a topic before its scene builds
const RESET_AFTER = 400; // ms after a room is left before its scene is set back to waiting
const SETTLE_TIME = 110; // ms: how fast words finish by themselves (time constant)
const BLEND_TIME = 200; // ms: how long words take to rejoin the scroll after finishing by themselves

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t * t;

/** The nearest progress at which every topic's words are complete. */
function settle(p: number) {
  const i = Math.min(N - 1, Math.floor(p));
  const start = i === 0 ? 0 : i + IN_END;
  const end = i === N - 1 ? N : i + OUT_START;
  if (p < start) {
    const back = i - 1 + OUT_START;
    return p - back < start - p ? back : start;
  }
  if (p > end) {
    const ahead = i + 1 + IN_END;
    return p - end <= ahead - p ? end : ahead;
  }
  return p;
}

function Actions({ story, dark }: { story?: boolean; dark?: boolean }) {
  return (
    <div className={cn("flex flex-wrap gap-3 md:gap-4", story && dark && "kv-dark")}>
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

type SceneState = "waiting" | "built" | "gone";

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
    let tinted = false;

    let p = 0; // where the scroll is, from 0 to N
    let q = 0; // what is shown, from 0 to N
    // follow: q is p. settle: q goes to `hold`, where the words are complete,
    // and stays there while the scroll heads for it. blend: the scroll reached
    // it or turned back, so q rejoins p over BLEND_TIME.
    let mode: "follow" | "settle" | "blend" = "follow";
    let hold = 0;
    let offset = 0;
    let blendStart = 0;
    let frame = 0;
    let lastTime = 0;
    let idle = 0;
    let now = 0;

    const shownWords: Array<[number, number]> = TOPICS.map((_, i) => (i === 0 ? [1, 0] : [0, 0]));
    const scenes: SceneState[] = TOPICS.map((_, i) => (i === 0 ? "built" : "waiting"));
    const buildTimers: number[] = TOPICS.map(() => 0);
    const resetTimers: number[] = TOPICS.map(() => 0);

    const setScene = (i: number, state: SceneState) => {
      if (scenes[i] === state) return;
      scenes[i] = state;
      const room = rooms.current[i];
      room?.classList.toggle("is-built", state === "built");
      room?.classList.toggle("is-gone", state === "gone");
    };

    const draw = () => {
      now = Math.min(N - 1, Math.floor(q));
      const rise = small.matches ? 220 : 150;
      const leave = small.matches ? 120 : 50;

      for (let i = 0; i < N; i++) {
        const x = q - i; // progress through this topic, 0 to 1

        // Words, tag and (on phones) buttons: one block.
        const come = i === 0 ? 1 : clamp01(x / IN_END);
        const go = i === N - 1 ? 1 : clamp01((OUT_END - x) / (OUT_END - OUT_START));
        const opacity = Math.round(come * go * 1000) / 1000;
        const y = Math.round(((1 - easeOut(come)) * rise - easeIn(1 - go) * leave) * 10) / 10;
        const word = words.current[i];
        if (word && (shownWords[i][0] !== opacity || shownWords[i][1] !== y)) {
          shownWords[i] = [opacity, y];
          word.style.opacity = String(opacity);
          word.style.transform = `translate3d(0, ${y}px, 0)`;
          word.style.visibility = opacity > 0 ? "visible" : "hidden";
        }

        // The room's colour, and its scene.
        const room = rooms.current[i];
        if (room && room.classList.contains("is-now") !== (i === now)) room.classList.toggle("is-now", i === now);
        const wanted = i === now && (x < SCENE_LEAVES || i === N - 1);
        if (wanted) {
          window.clearTimeout(resetTimers[i]);
          resetTimers[i] = 0;
          if (scenes[i] !== "built" && !buildTimers[i]) {
            buildTimers[i] = window.setTimeout(() => {
              buildTimers[i] = 0;
              setScene(i, "built");
            }, BUILD_WAIT);
          }
        } else {
          window.clearTimeout(buildTimers[i]);
          buildTimers[i] = 0;
          if (scenes[i] === "built") setScene(i, "gone");
          // A room that has been left goes back to waiting, out of sight, so it builds afresh next time.
          if (i !== now && scenes[i] !== "waiting" && !resetTimers[i]) {
            resetTimers[i] = window.setTimeout(() => {
              resetTimers[i] = 0;
              setScene(i, "waiting");
            }, RESET_AFTER);
          }
        }

        const dot = dots.current[i];
        if (dot) {
          dot.classList.toggle("is-on", i === now);
          dot.style.setProperty("--f", i === now ? String(clamp01(x)) : "0");
          if (i === now) dot.setAttribute("aria-current", "step");
          else dot.removeAttribute("aria-current");
        }
      }
    };

    // Words finish by themselves, or rejoin the scroll, a frame at a time.
    const tick = (time: number) => {
      frame = 0;
      if (mode === "settle") {
        const step = Math.min(64, lastTime ? time - lastTime : 16);
        lastTime = time;
        q += (hold - q) * (1 - Math.exp(-step / SETTLE_TIME));
        if (Math.abs(hold - q) < 0.0005) q = hold;
        else frame = requestAnimationFrame(tick);
      } else if (mode === "blend") {
        if (!blendStart) blendStart = time;
        const k = clamp01((time - blendStart) / BLEND_TIME);
        q = p + offset * (1 - easeOut(k));
        if (k < 1) frame = requestAnimationFrame(tick);
        else mode = "follow";
      }
      draw();
    };
    const run = () => {
      if (frame) return;
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    };

    // 160ms after the scroll stops: finish to the nearest complete topic.
    const finish = () => {
      if (calm.matches) return;
      const target = settle(p);
      if (target === q) return;
      hold = target;
      mode = "settle";
      run();
    };

    const job = () => {
      if (calm.matches) return; // the stacked version is showing
      const box = el.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      const prev = p;
      p = clamp01(-box.top / span) * N;
      if (mode === "follow") {
        q = p;
        draw();
      } else if (mode === "settle") {
        // Still heading for where the words are complete: they stay complete.
        // Reached it or turned back: they rejoin the scroll.
        if (p !== prev && !((hold - p) * (p - prev) > 0)) {
          mode = "blend";
          offset = q - p;
          blendStart = 0;
          run();
        }
      } else {
        run();
      }
      window.clearTimeout(idle);
      idle = window.setTimeout(finish, IDLE);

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
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      buildTimers.forEach((timer) => window.clearTimeout(timer));
      resetTimers.forEach((timer) => window.clearTimeout(timer));
      if (meta) meta.content = barColour;
    };
  }, []);

  // A dot takes you to the middle of its topic.
  const goTo = (index: number) => {
    const el = story.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    scrollToY(top + (span * (index + 0.5)) / N);
  };

  return (
    // 4 topics of 110vh each, plus the one screen the pinned part fills.
    <div ref={story} className="kv-pinned relative h-[calc(4_*_110vh_+_100vh)] motion-reduce:hidden">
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
          className="kv-stage absolute inset-x-4 bottom-4 top-4 mx-auto max-h-[720px] max-md:overflow-hidden max-md:rounded-xl md:relative md:inset-auto md:grid md:h-full md:max-h-none md:max-w-[1248px] md:grid-cols-2 md:items-center md:gap-16 md:px-6 md:py-10 lg:gap-20"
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
                className={index === 0 ? "is-now is-built" : undefined}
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

            {/* All four topics share one spot; the scroll sets which one shows.
                Each is one block: on phones its buttons move with its words. */}
            <div className="grid w-full">
              {TOPICS.map((topic, index) => (
                <div
                  key={topic.key}
                  ref={(node) => {
                    words.current[index] = node;
                  }}
                  className="[grid-area:1/1] will-change-transform"
                  style={index === 0 ? undefined : { opacity: 0, visibility: "hidden" }}
                >
                  <div aria-hidden="true">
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
                  <div className="mt-6 md:hidden">
                    <Actions story dark={SCENES[topic.key].dark} />
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block">
              <Actions />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StackedStory() {
  return (
    <Container className="kv-stacked hidden py-20 motion-reduce:block">
      {/* Wide screens: image beside text, sides alternating. */}
      <ol className="grid gap-16 md:gap-24">
        {TOPICS.map((topic, index) => (
          <li key={topic.key} className="grid gap-5 md:grid-cols-2 md:items-center md:gap-16">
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
          </li>
        ))}
      </ol>
      <div className="mt-14">
        <Actions />
      </div>
    </Container>
  );
}
