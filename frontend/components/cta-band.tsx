// The closing band that asks people to sign up: one heading, one sentence,
// two buttons, one 3D object and up to two pebbles. Use it once, just above
// the footer.

import Image from "next/image";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/site";
import { ButtonLink } from "./button";
import { Container } from "./layout";
import { Reveal } from "./reveal";
import { ART } from "@/lib/art";

export function CtaBand({
  title = "Your health records deserve a safer home",
  body = "Create your account and take control of your medical history in minutes.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="pb-20 md:pb-[120px]">
      <Container>
        <Reveal inView>
          <div className="on-hero relative grid min-h-[360px] content-center justify-items-start gap-5 overflow-hidden rounded-xl bg-gradient-to-b from-hero-from to-hero-to p-8 text-on-hero md:p-16">
            <Image
              {...ART["pebble-coral"]}
              alt=""
              className="kv-float absolute -right-12 -top-14 w-40 md:w-[250px]"
            />
            <Image
              {...ART["pebble-plum"]}
              alt=""
              className="kv-float kv-float-b absolute -bottom-10 right-[330px] hidden w-[130px] lg:block"
            />
            <Image
              {...ART["icon-id"]}
              alt=""
              className="absolute right-24 top-[74px] hidden w-[300px] lg:block"
            />
            <h2 className="type-h2 relative max-w-[560px] md:type-h1">{title}</h2>
            <p className="type-lead-sm relative max-w-[460px] text-on-hero-muted">{body}</p>
            <div className="relative flex flex-wrap gap-4">
              <ButtonLink href={SIGNUP_URL} variant="hero" arrow>
                Create your account
              </ButtonLink>
              <ButtonLink href={LOGIN_URL} variant="hero-secondary">
                Log in
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
