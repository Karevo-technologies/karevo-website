"use client";

// A 3D scene in its coloured room. The room shows while it has the class
// is-now; the scene builds in while it also has is-build, and clears away
// when that goes. The timing is all CSS (see "Scroll story" in globals.css).

import Image from "next/image";
import { useRef, type CSSProperties, type Ref } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { SCENES, type SceneKey } from "@/lib/scenes";

const LAYER_CLASS = { stage: "kv-layer-stage", main: "kv-layer-main", a: "kv-layer-help", b: "kv-layer-help" };

export function Room({
  name,
  eager,
  sizes,
  className,
  roomRef,
}: {
  name: SceneKey;
  /** Load straight away instead of when it nears the screen. */
  eager?: boolean;
  sizes: string;
  className?: string;
  roomRef?: Ref<HTMLDivElement>;
}) {
  const scene = SCENES[name];
  return (
    <div
      ref={roomRef}
      className={cn("kv-room", className)}
      style={{ "--from": scene.room[0], "--to": scene.room[1] } as CSSProperties}
    >
      <div className="kv-scene">
        {scene.layers.map(([layer, origin]) => (
          <Image
            key={layer}
            src={`/art/layers/layer-${name}-${layer}.webp`}
            alt=""
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            className={cn("kv-layer", LAYER_CLASS[layer])}
            style={{ "--origin": origin } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}

/** A scene on its own: it builds in once, when it is 40% on screen, then floats. */
export function SceneOnView({ name, className }: { name: SceneKey; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} aria-hidden="true" className={cn("relative aspect-square overflow-hidden rounded-xl", className)}>
      <Room name={name} sizes="(max-width: 800px) 100vw, 520px" className={cn("is-now", shown && "is-build")} />
    </div>
  );
}
