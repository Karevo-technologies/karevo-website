// The layout shared by the policy pages: a plain heading, the date and
// readable text. No art or motion on these pages.

import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "./layout";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <section className="pb-20 pt-32 md:pb-[120px] md:pt-44">
      <Container>
        {/* Lines about 75 characters long, left-aligned with the logo. */}
        <div className="max-w-[760px]">
          <header className="mb-12 grid gap-3 border-b border-line pb-8">
            <h1 className="type-h2 md:type-h1">{title}</h1>
            {updated ? <p className="text-ink-muted">Last updated: {updated}</p> : null}
          </header>
          <div className="grid gap-10 text-ink-muted [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-[22px] [&_h2]:font-bold [&_h2]:leading-8 [&_h2]:text-ink [&_li]:mt-2 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** The old pages showed this address and linked it to the contact page. */
export function ContactLink() {
  return (
    <Link href="/contact" className="font-semibold text-accent hover:underline">
      contact@karevo.com
    </Link>
  );
}
