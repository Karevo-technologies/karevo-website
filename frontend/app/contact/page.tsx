import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { Icon, type IconName } from "@/components/icons";
import { Container } from "@/components/layout";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { LOCATION, PHONES, WHATSAPP_URL } from "@/lib/site";
import { ART } from "@/lib/art";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Questions about K-ID or Karevo Technologies? Send us a message, call us or join our WhatsApp community.",
  alternates: { canonical: "/contact" },
};

function InfoRow({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-icon-ground text-plum-900 dark:text-accent">
        <Icon name={icon} className="size-5" />
      </span>
      <div className="grid gap-0.5">
        <span className="type-body-sm text-ink-muted">{label}</span>
        <span className="font-semibold">{children}</span>
      </div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageIntro
        title="Talk to us"
        lead="Got a question, an idea, or want to work with us? Send us a message and we'll get back to you soon."
        art={ART["pebble-rose"]}
      />

      <section className="pb-20 md:pb-[120px]">
        <Container className="grid items-start gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
          <Reveal inView>
            <div className="rounded-xl border border-line bg-surface-card p-6 md:p-10">
              <h2 className="type-h3 mb-6">Send us a message</h2>
              <ContactForm />
            </div>
          </Reveal>
          <Reveal inView i={1}>
            <div className="grid gap-5">
              <div className="rounded-xl bg-surface-tint p-6 md:p-8">
                <h2 className="type-h3 mb-6">Contact details</h2>
                <ul className="grid gap-5">
                  {PHONES.map((phone, index) => (
                    <InfoRow key={phone.href} icon="phone" label={`Phone ${index + 1}`}>
                      <a href={phone.href} className="hover:text-accent hover:underline">
                        {phone.label}
                      </a>
                    </InfoRow>
                  ))}
                  <InfoRow icon="mapPin" label="Location">
                    {LOCATION}
                  </InfoRow>
                </ul>
                <p className="type-body-sm mt-6 flex items-center gap-2 text-ink-muted">
                  <Icon name="clock" className="size-4" />
                  We usually reply within one to two working days.
                </p>
              </div>
              <div className="on-hero grid gap-4 rounded-xl bg-gradient-to-b from-hero-from to-hero-to p-6 text-on-hero md:p-8">
                <h2 className="font-display text-[24px] font-bold leading-8">Join the community</h2>
                <p className="text-on-hero-muted">
                  Get updates and talk to the Karevo team and other members on WhatsApp.
                </p>
                <div>
                  <ButtonLink href={WHATSAPP_URL} variant="hero" size="sm">
                    Join on WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
