import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

/** Content up to 1200px wide, with a 20px margin on phones. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1248px] px-5 md:px-6", className)}>{children}</div>;
}

/** A page section: 80px apart on phones, 120px on desktop. */
export function Section({
  id,
  tint,
  className,
  children,
}: {
  id?: string;
  tint?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("py-20 md:py-[120px]", tint && "bg-surface-tint", className)}>
      <Container>{children}</Container>
    </section>
  );
}

/**
 * One left-aligned heading and one supporting line that open a section.
 * `accent` highlights one short phrase at the end of the heading.
 */
export function SectionHeading({
  title,
  accent,
  lead,
  level = 2,
  className,
}: {
  title: string;
  accent?: string;
  lead?: ReactNode;
  level?: 1 | 2;
  className?: string;
}) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <Reveal inView={level === 2} className={cn("grid max-w-[760px] gap-4", className)}>
      <Heading className="type-h2 md:type-h1">
        {title}
        {accent ? (
          <>
            {" "}
            <em className="not-italic text-accent">{accent}</em>
          </>
        ) : null}
      </Heading>
      {lead ? <p className="type-lead-sm max-w-[640px] text-ink-muted">{lead}</p> : null}
    </Reveal>
  );
}
