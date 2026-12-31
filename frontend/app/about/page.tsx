import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Icon, type IconName } from "@/components/icons";
import { Section, SectionHeading } from "@/components/layout";
import { PageIntro } from "@/components/page-intro";
import { Products } from "@/components/products";
import { Reveal } from "@/components/reveal";
import { Audiences } from "@/components/why/audiences";
import { Comparison } from "@/components/why/comparison";
import { Security } from "@/components/why/security";
import { ART } from "@/lib/art";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Karevo Technologies makes healthcare simpler. Find out why we started, what we are building, and how K-ID keeps your health records with you.",
  alternates: { canonical: "/about" },
};

const PROBLEMS: Array<{ icon: IconName; title: string; body: string }> = [
  {
    icon: "folder",
    title: "Records get lost",
    body: "Paper folders tear, fade and go missing. One lost test result can hold up treatment for days.",
  },
  {
    icon: "repeat",
    title: "The same tests, again and again",
    body: "When hospitals can't see each other's results, they do the tests again. You pay again in time, money and discomfort.",
  },
  {
    icon: "user",
    title: "Your records aren't with you",
    body: "Your records stay with the hospital, not with you. Getting a copy can take days of calls and visits.",
  },
  {
    icon: "building",
    title: "Every new doctor starts from scratch",
    body: "Your history is spread across many places, so each new doctor only sees part of it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Hi, we're Karevo Technologies"
        lead="We build simple tools that fix everyday problems in healthcare. We started with one that touches everyone: getting to your own health records."
        art={ART["icon-heart"]}
      />

      <Section tint>
        <SectionHeading
          title="Too many people can't get to their own"
          accent="health records."
          lead="Missing records mean repeated tests, slower care and needless worry, every single day."
          className="mb-14"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((problem, index) => (
            <Reveal as="li" inView i={index} key={problem.title}>
              <div className="h-full rounded-lg bg-surface-card p-6">
                <span className="mb-4 grid size-10 place-items-center rounded-full bg-icon-ground text-plum-900 dark:text-accent">
                  <Icon name={problem.icon} className="size-5" />
                </span>
                <h3 className="mb-2 font-display text-[16px] font-bold leading-6">{problem.title}</h3>
                <p className="type-body-sm text-ink-muted">{problem.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          title="So we built K-ID."
          accent="See the difference."
          lead="With K-ID, your history goes with you to every hospital, and you decide who sees it."
          className="mb-14"
        />
        <Comparison />
      </Section>

      <Section tint>
        <SectionHeading
          title="Your records, under"
          accent="lock and key"
          lead="Your records are locked away safely, and nobody opens them unless you say yes."
          className="mb-14"
        />
        <Security />
      </Section>

      <Section>
        <SectionHeading
          title="Made for everyone in the room"
          lead="Pick the one that sounds like you. K-ID is built around what each of you needs."
          className="mb-10"
        />
        <Audiences />
      </Section>

      <Section className="pt-0 md:pt-0">
        <Products />
      </Section>

      <div className="pt-20 md:pt-[120px]">
        <CtaBand title="Ready to keep your health records with you?" body="Get your K-ID in a few minutes. It's yours for life." />
      </div>
    </>
  );
}
