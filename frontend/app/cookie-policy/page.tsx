import type { Metadata } from "next";
import Link from "next/link";
import { ContactDetails, Key, LegalPage, LegalSummary, LegalTable } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "The cookies and browser storage Karevo uses, and why.",
  alternates: { canonical: "/cookie-policy" },
};

// The names and lifetimes below are the ones in the code (December 2026):
// the API's cookies, and the keys this website and the apps keep in the
// browser. Update the tables whenever one is added, renamed or removed.
export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie policy"
      updated="30 December 2026"
      intro={
        <p>
          Cookies are small files a website keeps in your browser. Browser storage is similar, but it stays on your
          device and isn&apos;t sent to us. This page lists every one Karevo uses and why.
        </p>
      }
    >
      <LegalSummary>
        <ul>
          <li>We use cookies only to keep you signed in and your account safe.</li>
          <li>Browser storage remembers small choices, such as light or dark theme.</li>
          <li>No advertising cookies, no analytics, and nothing that follows you around other websites.</li>
        </ul>
      </LegalSummary>

      <section>
        <h2>Cookies</h2>
        <p>
          These are set by the Karevo server (api.karevo.id). They are needed for Karevo to work, so they can&apos;t be
          turned off in Karevo. Scripts on the page can&apos;t read them, and they are only sent over secure
          connections to the parts of Karevo that handle signing in.
        </p>
        <LegalTable
          head={["Name", "What it does", "How long it lasts"]}
          rows={[
            [
              <Key key="karevo_rt">karevo_rt</Key>,
              "Keeps you signed in to the Karevo app on this device.",
              "Up to 30 days, renewed while you use Karevo. Removed when you sign out.",
            ],
            [
              <Key key="karevo_org_rt">karevo_org_rt</Key>,
              "Keeps staff signed in to the dashboard for organisations.",
              "Up to 7 days. It stops working after an hour without use, and is removed when you sign out.",
            ],
            [
              <Key key="karevo_dev">karevo_dev</Key>,
              "A random value that tells us this browser has signed in to your account before. When someone signs in from a browser we haven't seen, we email you.",
              "400 days, renewed each time you sign in.",
            ],
          ]}
        />
        <p>
          The Karevo team&apos;s own admin tool uses a similar sign-in cookie, <Key>karevo_admin_rt</Key>, for staff only.
        </p>
      </section>

      <section>
        <h2>Browser storage</h2>
        <p>These stay on your device. Karevo never sends them to our server.</p>
        <LegalTable
          head={["Where", "What it remembers", "How long it lasts"]}
          rows={[
            [
              "This website",
              <>
                <Key>karevo-theme</Key>: whether you chose the dark theme or your device&apos;s setting. Nothing is kept while you
                use the light theme.
              </>,
              "Until you change it or clear your browser.",
            ],
            [
              "This website",
              <>
                <Key>kv-seen</Key>: that you have already seen the opening screen, so it shows only on your first page.
              </>,
              "Until you close the tab.",
            ],
            [
              "Karevo app",
              <>
                <Key>theme</Key>, <Key>karevo-tour-done</Key>, <Key>karevo-hidden-announcements</Key>,{" "}
                <Key>kv-notifications-seen</Key> and <Key>karevo-install-dismissed</Key>: your theme, whether you finished
                the welcome tour, the announcements you closed, when you last opened your notifications, and whether you
                closed the install banner.
              </>,
              "Until you clear your browser.",
            ],
            [
              "Dashboard for organisations",
              <>
                <Key>theme</Key> and <Key>karevo-hidden-announcements</Key>: your theme and the announcements you closed.{" "}
                <Key>karevo-backup-sign-in</Key> and <Key>karevo-backup-reminder-hidden</Key>: that you signed in with a
                backup code, and that you put off the reminder to make new codes.
              </>,
              "The theme and announcements until you clear your browser. The backup code notes until you close the tab.",
            ],
          ]}
        />
      </section>

      <section>
        <h2>Other companies</h2>
        <p>
          This website loads no scripts from other companies. Its fonts and images come from Karevo itself.
        </p>
        <p>
          If you choose to sign in with Google in the Karevo app, Google&apos;s sign-in window may set its own cookies,
          under Google&apos;s privacy policy. We don&apos;t control those cookies.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can block or delete cookies and browser storage in your browser&apos;s settings. If you block Karevo&apos;s
          cookies, you won&apos;t be able to stay signed in. If you clear browser storage, Karevo forgets your choices,
          such as your theme, and nothing else changes.
        </p>
        <p>
          The{" "}
          <Link href="/privacy-policy" className="font-semibold text-accent hover:underline">
            privacy policy
          </Link>{" "}
          explains everything else we collect and your rights.
        </p>
      </section>

      <section>
        <h2>Contact us</h2>
        <ContactDetails />
      </section>
    </LegalPage>
  );
}
