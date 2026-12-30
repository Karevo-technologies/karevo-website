// The opening of an inner page: one large left-aligned heading, one line
// under it and, on wide screens, one floating 3D object.

import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "./layout";
import { Reveal } from "./reveal";

export function PageIntro({
  title,
  lead,
  art,
  children,
}: {
  title: string;
  lead: ReactNode;
  art?: { src: string; width: number; height: number };
  children?: ReactNode;
}) {
  return (
    <section className="overflow-x-clip pb-12 pt-32 md:pb-16 md:pt-44">
      <Container className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className="grid max-w-[760px] gap-5">
          <Reveal i={0}>
            <h1 className="type-h2 md:type-h1">{title}</h1>
          </Reveal>
          <Reveal i={1}>
            <p className="type-lead-sm max-w-[640px] text-ink-muted md:type-lead">{lead}</p>
          </Reveal>
          {children ? <Reveal i={2}>{children}</Reveal> : null}
        </div>
        {art ? (
          <Reveal i={2} className="hidden md:block">
            <Image
              src={art.src}
              alt=""
              width={art.width}
              height={art.height}
              priority
              className="kv-float w-[150px]"
            />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
