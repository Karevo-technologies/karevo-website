import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Curtain, CurtainScript } from "@/components/curtain";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { THEME_SCRIPT } from "@/components/theme";
import { SITE_URL } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

// Font files from the Karevo design kit, served from this site.
const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const DESCRIPTION =
  "Karevo Technologies makes healthcare simpler. Our first product, K-ID, keeps your health records safe on your phone, and only you decide who sees them.";
const TITLE = "Karevo Technologies: K-ID, your health records wherever you go";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Karevo Technologies",
  },
  description: DESCRIPTION,
  applicationName: "Karevo",
  openGraph: {
    type: "website",
    siteName: "Karevo Technologies",
    locale: "en_NG",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#530a39",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <Curtain />
        <noscript>
          <style>
            {
              "[data-reveal],.kv-piece,.kv-stack-art{opacity:1!important;transform:none!important;filter:none!important}.kv-stage::after{opacity:0!important}.kv-thread{transform:none!important}"
            }
          </style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-5 focus:py-3 focus:font-semibold focus:text-ink focus:shadow-float"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <SmoothScroll />
        <CurtainScript />
      </body>
    </html>
  );
}
