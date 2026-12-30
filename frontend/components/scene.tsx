"use client";

// A 3D scene on its coloured ground. Until it is built it waits as a muted
// tile. When built, the colour washes in, the platform lifts into place, the
// main object settles from above, and the small objects swing in around it;
// then the main object bobs and the small ones sway, on their own clock. The
// timing is all CSS (see "Scenes" in globals.css). Taking `built` away runs
// it backwards, quicker.

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { SCENES, type SceneKey } from "@/lib/scenes";

const PIECE = { stage: "kv-piece-stage", main: "kv-piece-main", a: "kv-piece-help", b: "kv-piece-help kv-piece-help-2" };

export function Scene({
  name,
  built,
  eager,
  sizes,
  className,
}: {
  name: SceneKey;
  built: boolean;
  /** Load straight away instead of when it nears the screen. */
  eager?: boolean;
  sizes: string;
  className?: string;
}) {
  const scene = SCENES[name];
  // The small objects swing around the main object's centre.
  const orbit = scene.layers.find(([layer]) => layer === "main")?.[1] ?? "50% 50%";
  return (
    <div
      aria-hidden="true"
      className={cn("kv-stage relative aspect-square overflow-hidden rounded-xl", scene.ground, built && "is-built", className)}
    >
      {scene.layers.map(([layer, origin]) => (
        <Image
          key={layer}
          src={`/art/layers/layer-${name}-${layer}.webp`}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className={cn("kv-piece", PIECE[layer])}
          style={{ "--origin": origin, "--orbit": orbit } as CSSProperties}
        />
      ))}
    </div>
  );
}

/** A scene on its own: it builds once, when it is 40% on screen. */
export function SceneOnView({ name, className }: { name: SceneKey; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} className={className}>
      <Scene name={name} built={shown} sizes="(max-width: 800px) 100vw, 520px" />
    </div>
  );
}
