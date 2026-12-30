"use client";

// Fully rounded buttons. Use one main button per section, with at most one
// second button beside it; the arrow goes on the main one only.

import Link from "next/link";
import { motion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SPRING_FAST } from "@/lib/motion";
import { Icon } from "./icons";

type Variant = "primary" | "neutral" | "hero" | "hero-secondary" | "ghost";
type Size = "lg" | "sm" | "xs";

const VARIANTS: Record<Variant, string> = {
  // On a surface.
  primary: "bg-action text-on-action hover:bg-action-hover",
  neutral: "bg-surface-muted text-ink hover:bg-line",
  // On the gradient: white main button, dark plum second button.
  hero: "bg-white text-plum-900 hover:bg-rose-100",
  "hero-secondary": "bg-pill-on-hero text-white hover:bg-plum-800 dark:hover:bg-wine-700",
  ghost: "bg-transparent text-current hover:bg-current/10 px-3!",
};

const SIZES: Record<Size, string> = {
  lg: "h-14 px-8 type-label",
  sm: "h-12 px-6 type-label-sm",
  xs: "h-10 px-[18px] type-label-sm",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "lg", className?: string) {
  return cn(
    "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full",
    "transition-colors duration-[120ms] select-none",
    "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-muted",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

function Arrow() {
  return (
    <Icon
      name="arrowRight"
      className="size-5 transition-transform duration-[240ms] ease-kv group-hover:translate-x-0.5"
    />
  );
}

const MotionLink = motion.create(Link);
const press = { whileTap: { scale: 0.97 }, transition: SPRING_FAST };

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

/** A link that looks like a button. Pages inside the site use client routing. */
export function ButtonLink({ href, variant, size, arrow, className, children }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const external = /^(https?:|tel:|mailto:)/.test(href);
  const content = (
    <>
      {children}
      {arrow ? <Arrow /> : null}
    </>
  );
  if (external) {
    const newTab = href.startsWith("https://chat.whatsapp.com");
    return (
      <motion.a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...press}
      >
        {content}
      </motion.a>
    );
  }
  return (
    <MotionLink href={href} className={classes} {...press}>
      {content}
    </MotionLink>
  );
}

type ButtonProps = Omit<ComponentProps<typeof motion.button>, "children"> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
};

export function Button({ variant, size, arrow, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <motion.button
      type={type}
      className={buttonClasses(variant, size, typeof className === "string" ? className : undefined)}
      {...press}
      {...rest}
    >
      {children}
      {arrow ? <Arrow /> : null}
    </motion.button>
  );
}
