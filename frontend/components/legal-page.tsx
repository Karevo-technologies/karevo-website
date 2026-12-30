// The layout shared by the policy pages: a plain heading, the date and
// readable text. No art or motion on these pages.

import Link from "next/link";
import type { ReactNode } from "react";
import { LOCATION, PHONES } from "@/lib/site";
import { Container } from "./layout";

export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated?: string;
  /** One or two plain sentences under the title. */
  intro?: ReactNode;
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
            {intro ? <div className="type-lead mt-2 text-ink-muted">{intro}</div> : null}
          </header>
          {/* grid-cols-1 is minmax(0, 1fr), so a wide table can't stretch the page past the screen. */}
          <div className="grid grid-cols-1 gap-10 text-ink-muted [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-[22px] [&_h2]:font-bold [&_h2]:leading-8 [&_h2]:text-ink [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-ink [&_li]:mt-2 [&_p+p]:mt-3 [&_p+ul]:mt-3 [&_strong]:font-semibold [&_strong]:text-ink [&_ul+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** The short version, shown first on each policy page. */
export function LegalSummary({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-lg bg-tint-plum p-6 text-ink md:p-8">
      <h2>The short version</h2>
      {children}
    </section>
  );
}

/** A link to the contact form; the pages give no email address until a Karevo inbox exists. */
export function ContactLink({ children = "our contact page" }: { children?: ReactNode }) {
  return (
    <Link href="/contact" className="font-semibold text-accent hover:underline">
      {children}
    </Link>
  );
}

/** How to reach us, for the end of each policy page. */
export function ContactDetails() {
  return (
    <ul>
      <li>
        Send us a message through <ContactLink />.
      </li>
      <li>
        Call us on{" "}
        {PHONES.map((phone, index) => (
          <span key={phone.href}>
            {index > 0 ? " or " : null}
            <a href={phone.href} className="font-semibold text-accent hover:underline">
              {phone.label}
            </a>
          </span>
        ))}
        .
      </li>
      <li>We are based in {LOCATION}, Nigeria.</li>
    </ul>
  );
}

/** A cookie or storage name, kept on one line. */
export function Key({ children }: { children: ReactNode }) {
  return <code className="whitespace-nowrap rounded-[6px] bg-surface-muted px-1.5 py-0.5 text-[0.9em] text-ink">{children}</code>;
}

/**
 * A three-column table for the cookie policy. Phones get one small card per
 * row instead, so nothing has to scroll sideways.
 */
export function LegalTable({ head, rows }: { head: [string, string, string]; rows: [ReactNode, ReactNode, ReactNode][] }) {
  return (
    <>
      <div className="mt-4 hidden overflow-hidden rounded-lg border border-line md:block">
        <table className="w-full border-collapse text-left text-[15px] leading-6">
          <thead className="bg-surface-muted text-ink">
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t border-line align-top">
                {row.map((cell, column) => (
                  <td key={column} className={column === 0 ? "w-[26%] px-4 py-3 font-medium text-ink" : "px-4 py-3"}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-4 grid gap-3 !list-none !pl-0 md:hidden">
        {rows.map((row, index) => (
          <li key={index} className="!mt-0 rounded-lg border border-line p-4 text-[15px] leading-6">
            <p className="font-semibold text-ink">{row[0]}</p>
            <dl className="mt-2 grid gap-2">
              {[1, 2].map((column) => (
                <div key={column}>
                  <dt className="text-[13px] font-semibold text-ink">{head[column]}</dt>
                  <dd>{row[column]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
