import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { Container } from "@/components/layout";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { FAQS } from "@/lib/faqs";
import { ART } from "@/lib/art";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about K-ID and Karevo Technologies: who adds your records, how sharing works, how your records are kept safe and what it costs.",
  alternates: { canonical: "/faq" },
};

// Lets search engines show the answers directly.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c") }}
      />
      <PageIntro
        title="Frequently asked questions"
        lead="Everything you need to know about K-ID. Can't find your answer? Talk to us."
        art={ART["icon-key"]}
      />

      <section className="pb-20 md:pb-[120px]">
        <Container className="grid gap-12 md:grid-cols-[1.6fr_1fr] md:gap-20">
          <Reveal inView>
            <FaqAccordion items={FAQS} />
          </Reveal>
          <Reveal inView i={1}>
            <aside className="grid gap-4 rounded-xl bg-tint-rose p-8">
              <h2 className="font-display text-[24px] font-bold leading-8">Still have a question?</h2>
              <p className="text-ink-muted">
                Send us a message or join our WhatsApp community. We usually reply within one to two
                working days.
              </p>
              <div className="mt-2">
                <ButtonLink href="/contact" size="sm" arrow>
                  Contact us
                </ButtonLink>
              </div>
            </aside>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
