// A 3D scene in its coloured room (motion guide v2, 31 December 2026).
//
// The room shows while it has the class is-now. Its scene has three states:
// waiting (no class: every part hidden), built (is-built: the platform rises,
// the main object grows and turns to face you, the helpers pop out) and gone
// (is-gone: the platform drops, the main object flies up and out, the
// helpers shrink away). The states are CSS transitions on a <span> round
// each layer, so a scene can turn back halfway when people scroll up; the
// endless floating is on the picture inside, so the two never fight. All the
// timing is in globals.css ("Scroll story").

import Image from "next/image";
import type { CSSProperties, Ref } from "react";
import { cn } from "@/lib/cn";
import { SCENES, type SceneKey } from "@/lib/scenes";

const PART_CLASS = {
  stage: "kv-part-stage",
  main: "kv-part-main",
  a: "kv-part-help",
  b: "kv-part-help kv-part-help-b",
};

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
          <span key={layer} className={cn("kv-part", PART_CLASS[layer])} style={{ "--origin": origin } as CSSProperties}>
            <Image
              src={`/art/layers/layer-${name}-${layer}.webp`}
              alt=""
              fill
              sizes={sizes}
              loading={eager ? "eager" : "lazy"}
              className="kv-art"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

/** A scene on its own, already built when people reach it, then floating. */
export function SceneOnView({ name, className }: { name: SceneKey; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative aspect-square overflow-hidden rounded-xl", className)}>
      <Room name={name} sizes="(max-width: 800px) 100vw, 520px" className="is-now is-built" />
    </div>
  );
}
