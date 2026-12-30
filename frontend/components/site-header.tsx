"use client";

// Logo left, five links centred, log in and sign up on the right. It is not
// sticky: it scrolls away with the page. Over the home hero it is transparent
// with the white logo; elsewhere it has a surface background, a hairline
// border and the plum logo. On phones the links move into a menu button.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { SPRING_FAST } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";
import { LOGIN_URL, NAV_LINKS, SIGNUP_URL } from "@/lib/site";
import { ButtonLink } from "./button";
import { Icon } from "./icons";
import { Logo, LogoWhite } from "./logo";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // While the phone menu is open: no page scrolling (smooth scroll pauses
  // too), and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The header sits at the top of the page and scrolls away with it. On the
  // home page it lies over the hero. While the phone menu is open it pins to
  // the top of the screen, so the menu always fills it.
  const overHero = pathname === "/" && !open;
  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-[240ms] ease-kv",
        open ? "fixed" : "absolute",
        overHero ? "on-hero border-transparent bg-transparent text-on-hero" : "border-line bg-surface text-ink",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1248px] items-center justify-between gap-6 px-5 md:h-24 md:px-6">
        <Link href="/" aria-label="Karevo home" className="shrink-0 rounded-sm" onClick={close}>
          {overHero ? (
            <LogoWhite priority className="h-8 md:h-9" />
          ) : (
            <Logo priority className="h-8 md:h-9" />
          )}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const current = isCurrent(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "type-nav border-b-2 py-2 transition-colors duration-[120ms]",
                  current ? "border-current" : "border-transparent hover:border-current/30",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href={LOGIN_URL} variant="ghost" size="sm" className="hidden md:inline-flex">
            Log in
          </ButtonLink>
          <ButtonLink href={SIGNUP_URL} variant={overHero ? "hero" : "primary"} size="sm" className="max-md:h-10! max-md:px-4!">
            Sign up
          </ButtonLink>
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="phone-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "x" : "menu"} className="size-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="phone-menu"
            data-lenis-prevent
            className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-surface px-5 pb-8 pt-2 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={SPRING_FAST}
          >
            <nav aria-label="Main">
              <ul>
                {NAV_LINKS.map((link) => {
                  const current = isCurrent(pathname, link.href);
                  return (
                    <li key={link.href} className="border-b border-line">
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "flex h-16 items-center justify-between text-[18px] font-semibold leading-7",
                          current && "text-accent",
                        )}
                      >
                        {link.label}
                        <Icon name="chevronRight" className="size-5 text-ink-muted" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-8 grid gap-3">
              <ButtonLink href={SIGNUP_URL} arrow>
                Sign up
              </ButtonLink>
              <ButtonLink href={LOGIN_URL} variant="neutral">
                Log in
              </ButtonLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
