import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Icon, type IconName } from "@/components/icons";
import { Section, SectionHeading } from "@/components/layout";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { Audiences } from "@/components/why/audiences";
import { Comparison } from "@/components/why/comparison";
import { Security } from "@/components/why/security";
import { ART } from "@/lib/art";

export const metadata: Metadata = {
  title: "Why Karevo",
  description:
    "Every visit used to start from zero. With Karevo, your health history follows you to any clinic, and you decide who sees it.",
  alternates: { canonical: "/why-karevo" },
};

const PROBLEMS: Array<{ icon: IconName; title: string; body: string }> = [
  {
    icon: "folder",
    title: "Your records get lost",
    body: "Paper folders tear, fade and disappear at the worst moments. A missing test result can delay treatment by days.",
  },
  {
    icon: "repeat",
    title: "You redo the same tests",
    body: "When hospitals can't see each other's work, they repeat it. You pay again in time, money and discomfort.",
  },
  {
    icon: "user",
    title: "You don't hold any of it",
    body: "Your records sit with the hospital, not with you. Getting a copy takes days, phone calls and visits in person.",
  },
  {
    icon: "building",
    title: "Each hospital starts from scratch",
    body: "Your history is scattered, so every new doctor sees an incomplete picture.",
  },
];

export default function WhyKarevoPage() {
  return (
    <>
      <PageIntro
        title="Every visit starts from zero. It doesn't have to."
        lead="Switch clinics or see a new doctor, and your history is gone. Karevo keeps it with you. See the difference for yourself."
        art={ART["icon-heart"]}
      />

      <section className="pb-20 md:pb-[120px]">
        <div className="mx-auto w-full max-w-[1248px] px-5 md:px-6">
          <Comparison />
        </div>
      </section>

      <Section tint>
        <SectionHeading
          title="Millions of Nigerians can't reach their own"
          accent="medical history."
          lead="Poor access to health records is paid for in repeated tests, delayed care and needless worry, every day."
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
          title="Built for everyone in the room"
          lead="Pick the view that matches you. Each one is built around what you need from a health record."
          className="mb-10"
        />
        <Audiences />
      </Section>

      <Section tint>
        <SectionHeading
          title="Your records, under"
          accent="lock and key"
          lead="Records are encrypted, and nobody opens them without your consent."
          className="mb-14"
        />
        <Security />
      </Section>

      <div className="pt-20 md:pt-[120px]">
        <CtaBand
          title="Ready to take control of your health records?"
          body="Create your Karevo ID in minutes. It's yours for life."
        />
      </div>
    </>
  );
}
