import { ButtonLink } from "@/components/button";
import { Container } from "@/components/layout";

export default function NotFound() {
  return (
    <section className="pb-20 pt-32 md:pb-[120px] md:pt-44">
      <Container>
        <div className="grid max-w-[720px] justify-items-start gap-5">
          <p className="font-display text-[16px] font-bold text-accent">Error 404</p>
          <h1 className="type-h2 md:type-h1">We can&apos;t find that page</h1>
          <p className="type-lead-sm text-ink-muted">
            It may have moved, or the link may be wrong. Check the address, or start again from the home
            page.
          </p>
          <div className="mt-3 flex flex-wrap gap-4">
            <ButtonLink href="/" arrow>
              Go to the home page
            </ButtonLink>
            <ButtonLink href="/contact" variant="neutral">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
