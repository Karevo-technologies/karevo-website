import type { Metadata } from "next";
import { ContactLink, LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using Karevo and the Karevo website.",
  alternates: { canonical: "/terms-of-service" },
};

// Text carried over word for word from the old website (June 2026). It
// still describes the waitlist; the team needs to update it.
export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of service" updated="June 2026">
      <section>
        <h2>About K-ID</h2>
        <p>
          K-ID is a digital health identity platform being developed by the Karevo Team in Ogbomoso,
          Nigeria. By joining our waitlist, you agree to the terms below.
        </p>
      </section>

      <section>
        <h2>What joining the waitlist means</h2>
        <p>
          Joining the waitlist does not guarantee access to K-ID. It means you are expressing interest and
          will be notified when we launch. No payment is required to join the waitlist.
        </p>
      </section>

      <section>
        <h2>What we promise you</h2>
        <ul>
          <li>We will notify you when K-ID is ready for early access.</li>
          <li>We will not spam you.</li>
          <li>We will not sell your information.</li>
          <li>We will be honest with you about the product and its progress.</li>
        </ul>
      </section>

      <section>
        <h2>What we ask of you</h2>
        <ul>
          <li>Provide accurate information when joining the waitlist.</li>
          <li>Do not attempt to misuse or manipulate our waitlist system.</li>
          <li>Do not impersonate another person when registering.</li>
        </ul>
      </section>

      <section>
        <h2>No guarantees at this stage</h2>
        <p>
          K-ID is currently in beta development. We cannot guarantee specific launch dates, features, or
          pricing at this stage. Everything shared about the product is subject to change.
        </p>
      </section>

      <section>
        <h2>Intellectual property</h2>
        <p>
          Everything on the K-ID platform including the name, logo, product design, and content belongs to
          Karevo. You may not copy, reproduce, or use any of it without written permission.
        </p>
      </section>

      <section>
        <h2>Limitation of liability</h2>
        <p>
          At the waitlist stage, K-ID is not responsible for any losses or damages arising from your use of
          our waitlist or website. We are a pre-launch product and this service is provided in good faith.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          For any questions about these terms, reach us at <ContactLink />.
        </p>
      </section>
    </LegalPage>
  );
}
