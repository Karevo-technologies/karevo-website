import type { Metadata } from "next";
import Link from "next/link";
import { ContactDetails, ContactLink, LegalPage, LegalSummary } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using Karevo, the Karevo app and the dashboard for organisations.",
  alternates: { canonical: "/terms-of-service" },
};

// Checked against how the apps and the API behave (December 2026). If the
// product changes, change this page, and publish the same text in the super
// admin so the apps ask people to accept it.
export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="30 December 2026"
      intro={
        <p>
          These terms are the agreement between you and Karevo when you use the Karevo app, the dashboard for
          organisations or this website. Please read them with our{" "}
          <Link href="/privacy-policy" className="font-semibold text-accent hover:underline">
            privacy policy
          </Link>
          .
        </p>
      }
    >
      <LegalSummary>
        <ul>
          <li>Karevo holds your health records and lets you decide who sees them. It is not a doctor or a hospital.</li>
          <li>You must be 18 or over, and your account is for you alone.</li>
          <li>Keep your sign-in details safe, and share your records only with people you trust.</li>
          <li>Organisations may only ask for, add and open records for the care or service they give you.</li>
        </ul>
      </LegalSummary>

      <section>
        <h2>Who we are</h2>
        <p>
          Karevo is run by the Karevo team in Ogbomoso, Oyo State, Nigeria. We are not yet a registered company. When we
          register, we will update these terms with the company&apos;s name and address. &ldquo;Karevo&rdquo;,
          &ldquo;we&rdquo; and &ldquo;us&rdquo; mean the Karevo team.
        </p>
        <p>
          By creating an account or using Karevo, you agree to these terms. If you use Karevo for an organisation, you
          agree to them for that organisation too, and you confirm that you are allowed to.
        </p>
      </section>

      <section>
        <h2>What Karevo is, and what it is not</h2>
        <p>
          Karevo is a place to keep your health records and choose who can see them. Records come from the verified
          organisations that care for you, such as hospitals, clinics, labs and pharmacies.
        </p>
        <ul>
          <li>
            Karevo is not a healthcare provider. We don&apos;t give medical advice, diagnose or treat anyone. Always ask a
            qualified health worker about your health.
          </li>
          <li>
            The organisation that adds a record is responsible for what it says. If something looks wrong, tell that
            organisation, and tell us too.
          </li>
          <li>
            In an emergency, call 112 or go to the nearest hospital. Don&apos;t wait for Karevo or rely on it in an
            emergency.
          </li>
        </ul>
      </section>

      <section>
        <h2>Who can use Karevo</h2>
        <ul>
          <li>You must be 18 or over to create an account.</li>
          <li>Your account is for you alone. Don&apos;t create one for someone else, including a child.</li>
          <li>The details you give us must be true and up to date.</li>
        </ul>
      </section>

      <section>
        <h2>Keeping your account safe</h2>
        <ul>
          <li>Keep your password and codes to yourself. Karevo staff will never ask you for them.</li>
          <li>We recommend turning on two-step verification in the app.</li>
          <li>
            If you think someone else has got into your account, change your password, sign out the devices you
            don&apos;t recognise, and contact us straight away.
          </li>
          <li>You are responsible for what happens on your account, unless someone got in through no fault of yours.</li>
        </ul>
      </section>

      <section>
        <h2>Sharing your records</h2>
        <p>You decide who sees your records, what they see and for how long.</p>
        <ul>
          <li>
            <strong>Requests:</strong> an organisation can ask to see your records. Nothing is shared until you approve,
            and you can stop sharing at any time in the app.
          </li>
          <li>
            <strong>Visit QR:</strong> your visit QR works once and expires after five minutes. The organisation that
            scans it can see your records for 2 hours, and then its access ends by itself.
          </li>
          <li>
            <strong>Share links:</strong> anyone who has a share link can see what you chose, until it ends after 1
            hour, 24 hours, 7 days or a single use. Send it only to people you trust.
          </li>
        </ul>
        <p>
          Once an organisation or person has seen a record, they may have noted or saved what they saw. Stopping the
          sharing ends their access through Karevo, but it can&apos;t undo what was already seen.
        </p>
      </section>

      <section>
        <h2>If you use Karevo for an organisation</h2>
        <ul>
          <li>
            Your organisation must be real and allowed to give the care or service it offers. The documents it sends us
            for checking must be true. It can&apos;t ask to see or add records until we have checked it.
          </li>
          <li>
            Only ask to see the records you need for the care or service you are giving that person, and only open them
            for that purpose.
          </li>
          <li>Only add records that are accurate, and only to the right person&apos;s account.</li>
          <li>
            Each staff account is for one person. Remove staff from the dashboard when they leave or no longer need
            access.
          </li>
          <li>
            Follow the Nigeria Data Protection Act 2023 and the rules on keeping patient information confidential. Your
            organisation is responsible for what its staff do on Karevo.
          </li>
          <li>Every time staff open a record, we log it. We may look into the log if we suspect misuse.</li>
        </ul>
      </section>

      <section>
        <h2>Things you must not do</h2>
        <ul>
          <li>Break the law, or use Karevo to harm anyone.</li>
          <li>Try to see accounts or records you aren&apos;t allowed to see.</li>
          <li>Pretend to be someone else, or give false information.</li>
          <li>Copy Karevo with automated tools, overload it, or try to break its security.</li>
        </ul>
        <p>
          If you find a security problem, please tell us through <ContactLink /> and give us time to fix it before you
          share it with anyone else.
        </p>
      </section>

      <section>
        <h2>Our service</h2>
        <ul>
          <li>
            Karevo is new and still growing. We may add, change or remove features. If we plan to remove something
            important, we will tell you first where we can.
          </li>
          <li>
            We work to keep Karevo running, but it may sometimes be unavailable, for example during maintenance or when a
            company we rely on has a problem.
          </li>
          <li>If we ever introduce paid features, we will tell you the price before you are charged.</li>
        </ul>
      </section>

      <section>
        <h2>Closing an account</h2>
        <p>
          You can close your account at any time in the app. Closing it turns it off and signs out every device. You can
          also ask us to delete your information, as the{" "}
          <Link href="/privacy-policy" className="font-semibold text-accent hover:underline">
            privacy policy
          </Link>{" "}
          explains.
        </p>
        <p>
          We may suspend or close an account that breaks these terms or puts other people at risk. Where the law allows,
          we will tell you why.
        </p>
      </section>

      <section>
        <h2>Our responsibility</h2>
        <p>
          We take care in running Karevo, but we provide it as it is. As far as the law allows, we are not responsible
          for:
        </p>
        <ul>
          <li>decisions about your health made using records on Karevo;</li>
          <li>mistakes in records added by an organisation;</li>
          <li>what an organisation or person does with records you chose to share with them;</li>
          <li>problems caused by things outside our reasonable control.</li>
        </ul>
        <p>Nothing in these terms takes away rights that the law gives you and that can&apos;t be taken away.</p>
      </section>

      <section>
        <h2>Changes to these terms</h2>
        <p>
          When we change these terms, we update the date at the top of this page. If a change is important, the app will
          show you what changed and ask you to accept the new version before you carry on.
        </p>
      </section>

      <section>
        <h2>The law that applies</h2>
        <p>
          These terms are governed by the laws of the Federal Republic of Nigeria. If you have a problem, please contact
          us first so we can try to put it right. If we can&apos;t, the courts of Nigeria will decide.
        </p>
      </section>

      <section>
        <h2>Contact us</h2>
        <ContactDetails />
      </section>
    </LegalPage>
  );
}
