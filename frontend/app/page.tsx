import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { FeatureBento } from "@/components/feature-bento";
import { CheckIn } from "@/components/home/check-in";
import { Hero } from "@/components/home/hero";
import { ScrollStory } from "@/components/home/scroll-story";
import { Icon } from "@/components/icons";
import { Section, SectionHeading } from "@/components/layout";
import { Products } from "@/components/products";
import { Reveal } from "@/components/reveal";
import { HOME_TINT_CARDS, TintCards } from "@/components/tint-cards";
import { FAQS } from "@/lib/faqs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollStory />
      <CheckIn />

      <Section>
        <SectionHeading
          title="Everything K-ID"
          accent="does for you"
          lead="No confusing screens and no medical words. Here is what you get."
          className="mb-14"
        />
        <Reveal inView>
          <FeatureBento />
        </Reveal>
      </Section>

      <Section className="pt-0 md:pt-0">
        <SectionHeading
          title="Care that follows you everywhere"
          lead="Change hospitals or see a new doctor, and your history comes with you."
          className="mb-14"
        />
        <TintCards cards={HOME_TINT_CARDS} />
      </Section>

      <Section className="pt-0 md:pt-0">
        <Products />
      </Section>

      <Section tint>
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <SectionHeading title="Questions, answered" />
            <Reveal inView i={1} className="mt-6">
              <Link
                href="/faq"
                className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
              >
                See all questions
                <Icon name="chevronRight" className="size-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal inView i={1}>
            <FaqAccordion items={FAQS.slice(0, 4)} />
          </Reveal>
        </div>
      </Section>

      <div className="pt-20 md:pt-[120px]">
        <CtaBand />
      </div>
    </>
  );
}
