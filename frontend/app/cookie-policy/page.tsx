import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "How Karevo uses cookies and similar technologies.",
  alternates: { canonical: "/cookie-policy" },
};

// Text carried over word for word from the old website's cookie notice.
// The old notice showed the visitor's own date as "Last updated", so it
// has no real date; the team needs to set one when they review it.
export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie policy">
      <section>
        <p>
          Karevo uses cookies to support secure healthcare platform functionality, analyze how patients
          interact with our services, and continuously improve your healthcare experience. By continuing to
          use Karevo, you agree to our use of cookies in accordance with this policy.
        </p>
        <p>
          Karevo uses cookies and similar technologies to support the secure functionality of our
          healthcare platform and improve functionality.
        </p>
      </section>

      <section>
        <h2>Essential cookies</h2>
        <p>
          Essential cookies are required for Karevo to function properly. They enable critical features
          such as user authentication and account access.
        </p>
      </section>

      <section>
        <h2>Analytics cookies</h2>
        <p>
          Karevo uses analytics tools to understand how users interact with the platform, including page
          visits, feature usage, and overall performance.
        </p>
      </section>

      <section>
        <h2>Limited tracking</h2>
        <p>
          Karevo does not use cookies for aggressive tracking across third-party websites. Any tracking
          implemented is minimal and intended to improve user experience.
        </p>
      </section>

      <section>
        <p>
          Karevo may integrate trusted third-party services (such as authentication providers, analytics
          tools, or communication platforms) that may also use cookies.
        </p>
        <p>
          Karevo is committed to protecting user data in line with applicable data protection regulations.
          We do not sell personal information.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about cookies?{" "}
          <Link href="/contact" className="font-semibold text-accent hover:underline">
            Contact us
          </Link>
          .
        </p>
      </section>
    </LegalPage>
  );
}
