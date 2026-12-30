import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FeatureBento } from "@/components/feature-bento";
import { Icon } from "@/components/icons";
import { Section, SectionHeading } from "@/components/layout";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { SceneOnView } from "@/components/scene";
import { cn } from "@/lib/cn";
import { ART } from "@/lib/art";
import type { SceneKey } from "@/lib/scenes";

export const metadata: Metadata = {
  title: "Features",
  description:
    "How the Karevo ID works, from signing up to your next clinic visit, and everything it does for you.",
  alternates: { canonical: "/features" },
};

const STEPS: Array<{ title: string; body: string; scene: SceneKey }> = [
  {
    title: "Create your Karevo ID",
    body: "Sign up in minutes and get a health ID that belongs to you, not to any single hospital. Every future visit builds on it.",
    scene: "id",
  },
  {
    title: "Clinics add your records",
    body: "As you visit verified hospitals, clinics, labs and pharmacies, they add your results, prescriptions and visit notes to your profile.",
    scene: "records",
  },
  {
    title: "You decide who sees them",
    body: "Show your visit QR code at the front desk, or approve a clinic's request in the app. You choose what they see and for how long.",
    scene: "access",
  },
  {
    title: "Your history grows with you",
    body: "Each visit, test and prescription is added, so the next doctor starts with the full picture instead of a blank page.",
    scene: "care",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageIntro
        title="How Karevo works"
        lead="From your first sign-up to your next clinic visit, in four steps."
        art={ART["icon-id"]}
      />

      <section className="pb-20 md:pb-[120px]">
        <div className="mx-auto grid w-full max-w-[1248px] gap-16 px-5 md:gap-24 md:px-6">
          {STEPS.map((step, index) => (
            <Reveal
              inView
              key={step.title}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
            >
              {/* Each scene builds in as it comes on screen, like the home page story. */}
              <SceneOnView
                name={step.scene}
                className={cn("w-full max-w-[520px]", index % 2 === 1 && "md:order-2 md:justify-self-end")}
              />
              <div className="grid max-w-[480px] gap-4">
                <span className="font-display text-[16px] font-bold text-accent">Step {index + 1} of 4</span>
                <h2 className="type-h2">{step.title}</h2>
                <p className="type-lead-sm text-ink-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Section tint>
        <SectionHeading
          title="Everything Karevo does,"
          accent="in plain words"
          lead="No confusing dashboards and no medical jargon."
          className="mb-14"
        />
        <Reveal inView>
          <FeatureBento />
        </Reveal>
        <Reveal inView className="mt-10">
          <Link href="/faq" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
            Questions? Read the answers
            <Icon name="chevronRight" className="size-4" />
          </Link>
        </Reveal>
      </Section>

      <div className="pt-20 md:pt-[120px]">
        <CtaBand />
      </div>
    </>
  );
}
