"use client";

// Logo left, five links centred, log in and sign up on the right. It is not
// sticky: it scrolls away with the page. Over the home hero it is transparent
// with the white logo; elsewhere it has a surface background, a hairline
// border and the plum logo.
//
// On phones the bar holds only the logo and a round menu button. The menu
// fills the screen: a round close button where the menu button was, the links
// large in the middle, and log in and sign up at the bottom.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCalm } from "@/lib/calm";
import { cn } from "@/lib/cn";
import { REVEAL_STEP, SPRING, SPRING_FAST } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";
import { LOGIN_URL, NAV_LINKS, SIGNUP_URL } from "@/lib/site";
import { ButtonLink } from "./button";
import { Icon } from "./icons";
import { Logo, LogoWhite } from "./logo";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

const ROUND_BUTTON = "grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-[120ms] md:hidden";

export function SiteHeader() {
  const pathname = usePathname();
  const calm = useCalm();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // While the phone menu is open: no page scrolling (smooth scroll pauses
  // too), focus on the close button, and Escape closes it. Focus goes back to
  // the menu button afterwards.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const opener = menuButton.current;
    return () => {
      document.body.style.overflow = previous;
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  // The header sits at the top of the page and scrolls away with it. On the
  // home page it lies over the hero.
  const overHero = pathname === "/";
  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-[240ms] ease-kv",
        overHero ? "on-hero border-transparent bg-transparent text-on-hero" : "border-line bg-surface text-ink",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1248px] items-center justify-between gap-6 px-5 md:h-24 md:px-6">
        <Link href="/" aria-label="Karevo home" className="shrink-0 rounded-sm">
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

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href={LOGIN_URL} variant="ghost" size="sm">
            Log in
          </ButtonLink>
          <ButtonLink href={SIGNUP_URL} variant={overHero ? "hero" : "primary"} size="sm">
            Sign up
          </ButtonLink>
        </div>

        <button
          ref={menuButton}
          type="button"
          className={cn(ROUND_BUTTON, overHero ? "bg-white/15 hover:bg-white/25" : "bg-surface-muted hover:bg-line")}
          aria-expanded={open}
          aria-controls="phone-menu"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <Icon name="menu" className="size-6" />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="phone-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-surface-app px-5 pb-[max(2rem,env(safe-area-inset-bottom))] text-ink md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={SPRING_FAST}
          >
            <div className="flex h-[72px] shrink-0 items-center justify-end">
              <button
                ref={closeButton}
                type="button"
                className={cn(ROUND_BUTTON, "bg-surface-muted hover:bg-line")}
                aria-label="Close menu"
                onClick={close}
              >
                <Icon name="x" className="size-5" />
              </button>
            </div>

            <nav aria-label="Main" className="flex flex-1 flex-col justify-center py-10">
              <ul className="grid gap-1">
                {NAV_LINKS.map((link, index) => {
                  const current = isCurrent(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={calm ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...SPRING, delay: 0.04 + index * REVEAL_STEP * 0.6 }}
                    >
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "inline-block py-2 font-display text-[28px] font-medium leading-9 tracking-[-0.01em]",
                          current && "text-accent",
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              className="grid shrink-0 gap-3"
              initial={calm ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.04 + NAV_LINKS.length * REVEAL_STEP * 0.6 }}
            >
              <ButtonLink href={LOGIN_URL} variant="neutral" size="sm" className="w-full">
                Log in
              </ButtonLink>
              <ButtonLink href={SIGNUP_URL} size="sm" arrow className="w-full">
                Sign up
              </ButtonLink>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
