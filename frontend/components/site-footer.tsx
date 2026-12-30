// The dark plum footer, with the logo set huge and faint along the bottom.

import Image from "next/image";
import Link from "next/link";
import { LOCATION, PHONES, WHATSAPP_URL } from "@/lib/site";
import { ButtonLink } from "./button";
import { Icon } from "./icons";
import { Container } from "./layout";
import { LogoWhite } from "./logo";
import { ThemeSwitch } from "./theme";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Why Karevo", href: "/why-karevo" },
      { label: "Features", href: "/features" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", href: "/terms-of-service" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Cookie policy", href: "/cookie-policy" },
    ],
  },
];

const linkClass = "type-body-sm text-on-hero-muted transition-colors duration-[120ms] hover:text-white";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-hero relative overflow-hidden bg-footer-ground text-on-hero">
      <Container className="relative pt-14 pb-[max(120px,calc((100vw-80px)*0.16))]">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1.2fr]">
          <section className="grid content-start justify-items-start gap-4 sm:col-span-2 md:col-span-1">
            <LogoWhite className="h-9" />
            <p className="type-body-sm max-w-[300px] text-on-hero-muted">
              Secure, portable medical records that put patients in charge of their health history,
              across Nigeria.
            </p>
            <ButtonLink href={WHATSAPP_URL} variant="hero" size="sm" className="mt-2">
              Join on WhatsApp
              <Icon name="arrowUpRight" className="size-4" />
            </ButtonLink>
          </section>

          {COLUMNS.map((column) => (
            <section key={column.title}>
              <h2 className="mb-3 font-display text-[14px] font-bold leading-5">{column.title}</h2>
              <ul className="grid gap-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section>
            <h2 className="mb-3 font-display text-[14px] font-bold leading-5">Contact us</h2>
            <ul className="grid gap-2">
              {PHONES.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className={linkClass}>
                    {phone.label}
                  </a>
                </li>
              ))}
              <li className="type-body-sm text-on-hero-muted">{LOCATION}</li>
            </ul>
          </section>
        </div>

        <hr className="mt-10 mb-5 border-plum-800" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <p className="type-body-sm text-on-hero-muted">© {year} Karevo. All rights reserved.</p>
          <ThemeSwitch />
        </div>
      </Container>

      <Image
        src="/brand/karevo-logo-white.png"
        alt=""
        aria-hidden="true"
        width={942}
        height={248}
        className="pointer-events-none absolute left-10 bottom-[calc((100vw-80px)*-0.12)] w-[calc(100%-80px)] max-w-none opacity-[0.09]"
      />
    </footer>
  );
}
