import type { Metadata } from "next";
import Link from "next/link";
import { ContactDetails, ContactLink, LegalPage, LegalSummary } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Karevo collects, why, who can see it, and the choices you have.",
  alternates: { canonical: "/privacy-policy" },
};

// Every statement here was checked against the code of the apps and the API
// (December 2026). Keep it that way: if the product changes, change this page,
// and publish the same text in the super admin so the apps ask people to accept it.
export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="2 January 2027"
      intro={
        <p>
          Karevo keeps your health records in one place and lets you decide who sees them. This policy explains what we
          collect, why we need it, who can see it and the choices you have.
        </p>
      }
    >
      <LegalSummary>
        <ul>
          <li>Your records are yours. An organisation sees them only when you allow it, and only for as long as you allow.</li>
          <li>We encrypt the details of your health records, the files attached to them and your messages to our support team.</li>
          <li>We don&apos;t sell your information, and we don&apos;t use it for advertising.</li>
          <li>You can ask us for a copy of your information, ask us to correct it, or ask us to delete it.</li>
        </ul>
      </LegalSummary>

      <section>
        <h2>Who we are</h2>
        <p>
          Karevo is run by the Karevo team in Ogbomoso, Oyo State, Nigeria. We are not yet a registered company. When we
          register, we will update this policy with the company&apos;s name and address.
        </p>
        <p>
          In this policy, &ldquo;Karevo&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean the Karevo team.
          &ldquo;You&rdquo; means anyone who uses the Karevo website (www.karevo.id), the Karevo app (app.karevo.id) or
          the Karevo dashboard for organisations (org.karevo.id).
        </p>
        <p>
          We decide how Karevo handles personal information, so we are responsible for it under the Nigeria Data
          Protection Act 2023. An organisation that adds a record to your account, or opens your records with your
          permission, is also responsible for how it uses that information in its own work.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>

        <h3>When you create an account</h3>
        <ul>
          <li>Your name and email address, and the Karevo ID we give you.</li>
          <li>
            Your password. We store it only in a scrambled form (an Argon2 hash) that can&apos;t be turned back into the
            password.
          </li>
          <li>The avatar you pick from our set, if you pick one.</li>
          <li>
            If you sign up with Google: your Google account ID, name and email address. Google never tells us your
            Google password.
          </li>
          <li>
            Your agreement to these policies: which version you accepted and when.
          </li>
        </ul>

        <h3>When you use Karevo</h3>
        <ul>
          <li>
            <strong>Health records</strong> that verified organisations add to your account: the type of record, its
            date, a short summary, the details, notes and any file attached. The details, notes, form answers and files
            are encrypted. The type, date and summary are not, so the app can list your records.
          </li>
          <li>
            <strong>Access and sharing:</strong> requests from organisations and your answers, the visit QR codes you
            show, share links you create (what they show and when they end), and a log each time an
            organisation&apos;s staff open one of your records.
          </li>
          <li>
            <strong>Activity:</strong> a history of important events on your account, such as sign-ins, approvals and
            changes to your settings. You can see it in the app.
          </li>
          <li>
            <strong>Security settings</strong> you choose: two-step verification (its secret is stored encrypted) and a
            PIN (stored scrambled, like your password).
          </li>
          <li>
            <strong>Your choices,</strong> such as which alerts you want and when the app should sign you out.
          </li>
          <li>
            <strong>Messages to our support team.</strong> We store them encrypted.
          </li>
          <li>
            <strong>Push alerts:</strong> if you allow them, the address your browser gives us for alerts and a device
            name such as &ldquo;Chrome on Android&rdquo;.
          </li>
        </ul>

        <h3>From your device</h3>
        <ul>
          <li>
            For each device you sign in on: a device name, the browser and operating system, the IP address and when it
            was last used. You can see these devices in the app and sign any of them out.
          </li>
          <li>
            A random device cookie that tells us a browser has signed in to your account before, so we can email you when
            someone signs in from a new one. The <Link href="/cookie-policy" className="font-semibold text-accent hover:underline">cookie policy</Link> explains it.
          </li>
          <li>
            Security records of sign-ins and other sensitive actions: whether they worked, the IP address, browser
            details and a partly hidden email address.
          </li>
        </ul>
        <p>We don&apos;t use your IP address to work out where you are.</p>

        <h3>If you work for an organisation</h3>
        <ul>
          <li>
            The organisation&apos;s name, type and contact details, and the documents it sends so we can check it. The
            documents are stored encrypted.
          </li>
          <li>
            Staff names, email addresses and roles, their sign-in and two-step verification details, and their backup
            codes, stored scrambled.
          </li>
          <li>A log of what staff do, such as opening records and uploading new ones.</li>
        </ul>

        <h3>On this website</h3>
        <ul>
          <li>If you send us a message through the contact form: your name, email address and message.</li>
          <li>This website does not use analytics or advertising trackers.</li>
        </ul>
      </section>

      <section>
        <h2>Why we use it</h2>
        <ul>
          <li>To run your account and show you your records.</li>
          <li>To let organisations add records to your account, and see them only with your permission.</li>
          <li>
            To send you the emails Karevo needs: codes to sign up and sign in, password resets, alerts about new sign-ins,
            and alerts when an organisation asks to see your records. Push alerts are sent only if you turn them on.
          </li>
          <li>
            To keep accounts safe: limiting repeated attempts, spotting misuse, and looking into problems when they are
            reported.
          </li>
          <li>To answer your messages to our support team.</li>
          <li>To meet our duties under the law.</li>
        </ul>
        <p>We don&apos;t sell your information, and we don&apos;t use it for advertising.</p>
      </section>

      <section>
        <h2>The legal reasons we rely on</h2>
        <ul>
          <li>
            <strong>Your agreement with us.</strong> We need most of this information to give you the Karevo service you
            signed up for.
          </li>
          <li>
            <strong>Your consent.</strong> Health information needs extra care under the law. When you approve a request,
            show a visit QR or create a share link, you are giving your consent for that organisation or person to see
            those records for that time. You can withdraw it whenever you like by stopping the sharing in the app.
          </li>
          <li>
            <strong>Keeping Karevo safe.</strong> We keep security records because we have a legitimate interest in
            protecting your account and everyone else&apos;s.
          </li>
          <li>
            <strong>The law.</strong> Sometimes the law requires us to keep or share information.
          </li>
        </ul>
      </section>

      <section>
        <h2>Who can see your information</h2>
        <h3>Organisations you allow</h3>
        <p>
          An organisation sees your records only when you approve its request, or when you show it your visit QR. A
          visit QR works once and expires after five minutes. When the organisation scans it, it can see your records
          for 2 hours, and then its access ends by itself. Every time its staff open a record, we log it.
        </p>
        <p>
          Once an organisation has seen a record, it may have noted or saved what it saw under its own rules and the
          law. Stopping the sharing ends its access through Karevo, but it can&apos;t undo what was already seen.
        </p>

        <h3>People with a share link</h3>
        <p>
          A share link shows the records you choose to anyone who has the link, until it ends: after 1 hour, 24 hours,
          7 days or a single use. Send it only to people you trust.
        </p>

        <h3>Companies that run parts of Karevo for us</h3>
        <ul>
          <li>Vercel hosts this website, the Karevo app and the dashboard for organisations.</li>
          <li>Render runs the Karevo server, and Neon runs our database.</li>
          <li>Resend sends our emails.</li>
          <li>Slack, the team chat we use, receives the messages sent through this website&apos;s contact form.</li>
          <li>Google handles the sign-in step if you choose to sign in with Google.</li>
          <li>
            The push service of your browser&apos;s maker (such as Google, Apple, Mozilla or Microsoft) delivers push
            alerts if you turn them on. Each alert is encrypted on its way to your device.
          </li>
          <li>
            When you choose a password, we check it against Have I Been Pwned&apos;s list of leaked passwords. We send
            only the first five characters of a scrambled form of the password, never the password itself.
          </li>
        </ul>
        <p>
          These companies may store or process information outside Nigeria. When they do, we rely on the safeguards the
          Nigeria Data Protection Act 2023 allows for such transfers, such as the companies&apos; data protection terms.
        </p>

        <h3>When the law requires it</h3>
        <p>
          We share information when the law, a court or a regulator requires it, or when we must to protect someone from
          serious harm. If Karevo is ever joined with or sold to another organisation, your information would move with
          it under the same protections, and we would tell you first.
        </p>
      </section>

      <section>
        <h2>How we protect it</h2>
        <ul>
          <li>All traffic to Karevo is encrypted in transit (HTTPS).</li>
          <li>
            Record details, attached files, organisation documents and support messages are encrypted with AES-256-GCM
            before they are stored.
          </li>
          <li>Passwords, PINs and backup codes are stored only in scrambled form.</li>
          <li>Sign-in cookies can&apos;t be read by scripts on the page.</li>
          <li>We limit repeated attempts to sign in or guess codes.</li>
          <li>The app signs you out after a period without activity, which you can choose.</li>
        </ul>
        <p>
          No system is perfectly secure. If a breach puts your information at risk, we will tell you and the Nigeria
          Data Protection Commission as the law requires.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <ul>
          <li>Your account and records: for as long as your account is open.</li>
          <li>
            Closing your account turns it off and signs out every device. Your information is kept unless you ask us to
            delete it. When you ask, we delete it within 30 days, apart from anything the law requires us to keep.
          </li>
          <li>Codes sent by email: about a day.</li>
          <li>Share links and visit QR codes stop working when they end, even though the record of them stays in your history.</li>
          <li>Security records: for as long as we need them to keep Karevo safe and look into problems.</li>
          <li>Contact form messages: for as long as we need them to answer you.</li>
        </ul>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>Under the Nigeria Data Protection Act 2023, you have the right to:</p>
        <ul>
          <li>know what information we hold about you and get a copy of it;</li>
          <li>have information corrected if it is wrong;</li>
          <li>have your information deleted;</li>
          <li>ask us to limit how we use it, or object to how we use it;</li>
          <li>get your information in a format you can take elsewhere;</li>
          <li>withdraw your consent at any time, for example by stopping sharing in the app;</li>
          <li>
            complain to the Nigeria Data Protection Commission if you are unhappy with how we handle your information.
          </li>
        </ul>
        <p>
          Many of these you can do yourself in the app: stop sharing, sign out devices, change your details or close
          your account. For anything else, contact us through <ContactLink />. We may ask you to prove the account is
          yours. We will reply as soon as we can, and within 30 days at most.
        </p>
        <p>
          A record added by an organisation is that organisation&apos;s account of your care. If you think one is
          wrong, tell the organisation that added it, and tell us too.
        </p>
        <p>Karevo does not make decisions about you by automated means alone.</p>
      </section>

      <section>
        <h2>Age</h2>
        <p>
          Karevo is for people aged 18 and over, and each account is for the person who created it. Please don&apos;t
          create an account for someone else, including a child. If we learn that someone under 18 has an account, we
          will close it.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          When we change this policy, we update the date at the top of this page. If a change is important, the app will
          show you what changed and ask you to accept the new version before you carry on.
        </p>
      </section>

      <section>
        <h2>Contact us</h2>
        <p>For questions about your privacy or requests about your information:</p>
        <ContactDetails />
      </section>
    </LegalPage>
  );
}
