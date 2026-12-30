import type { Metadata } from "next";
import { ContactLink, LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Karevo collects, uses and protects your information.",
  alternates: { canonical: "/privacy-policy" },
};

// Text carried over word for word from the old website (June 2026). It
// still describes the waitlist; the team needs to update it.
export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy policy" updated="June 2026">
      <section>
        <h2>Who we are</h2>
        <p>
          K-ID is a digital health identity platform developed by the Karevo Team, based in Ogbomoso,
          Nigeria. We are currently in beta development and operating as a pre-registration startup under
          the Karevo team.
        </p>
      </section>

      <section>
        <h2>What information we collect</h2>
        <p>
          When you join our waitlist, we collect your name, email address, phone number, and location. We
          do not collect any medical or health data at the waitlist stage.
        </p>
      </section>

      <section>
        <h2>Why we collect it</h2>
        <p>
          We collect this information solely to notify you when K-ID launches, send you updates about the
          product, and contact you for early access onboarding.
        </p>
      </section>

      <section>
        <h2>What we do not do</h2>
        <ul>
          <li>We do not sell your information to anyone.</li>
          <li>We do not share your information with any third party without your consent.</li>
          <li>We do not use your information for advertising.</li>
        </ul>
      </section>

      <section>
        <h2>How we store your data</h2>
        <p>
          Your information is stored securely on our platform. We take reasonable technical measures to
          protect it from unauthorised access. As a pre-registration startup, we are working toward full
          NDPR compliance before our official launch.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <ul>
          <li>You have the right to ask us what data we hold about you.</li>
          <li>You have the right to ask us to delete your data at any time.</li>
        </ul>
        <p className="mt-3">
          To exercise either right, contact us at <ContactLink />.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          We may update this policy as K-ID grows. Any changes will be communicated to waitlist members by
          email.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          For any privacy related questions, reach us at <ContactLink />.
        </p>
      </section>
    </LegalPage>
  );
}
