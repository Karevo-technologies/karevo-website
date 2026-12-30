"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { checkContact, LIMITS, type ContactErrors, type ContactInput } from "@/lib/contact";
import { SPRING_FAST } from "@/lib/motion";
import { Button } from "./button";
import { Icon } from "./icons";

const EMPTY: ContactInput = { name: "", email: "", message: "" };

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="type-label-sm">
        {label}
      </label>
      {children}
      {error ? (
        <small id={`${id}-error`} className="flex items-center gap-1.5 text-[13px] leading-[18px] text-danger">
          <Icon name="alert" className="size-3.5 shrink-0" />
          {error}
        </small>
      ) : null}
    </div>
  );
}

const inputClasses = (invalid: boolean) =>
  cn(
    "w-full rounded-sm border bg-surface-card px-4 text-[16px] leading-6 text-ink placeholder:text-ink-muted",
    invalid ? "border-danger" : "border-line-strong",
  );

export function ContactForm() {
  const id = useId();
  const reduce = useReducedMotion();
  const [form, setForm] = useState<ContactInput>(EMPTY);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  const update = (key: keyof ContactInput) => (value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = checkContact(form);
    setErrors(found);
    setStatus(null);
    const first = (Object.keys(found) as Array<keyof ContactInput>)[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (!response.ok) {
        if (result.errors) setErrors(result.errors);
        setStatus({ kind: "error", text: result.error ?? "Something went wrong. Please try again." });
        return;
      }
      setForm(EMPTY);
      setStatus({ kind: "success", text: "Thanks, your message is on its way. We'll reply by email." });
    } catch {
      setStatus({ kind: "error", text: "We couldn't reach our server. Check your connection and try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5">
      <Field id={`${id}-name`} label="Name" error={errors.name}>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          maxLength={LIMITS.name}
          value={form.name}
          onChange={(event) => update("name")(event.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          className={cn(inputClasses(!!errors.name), "h-12")}
          placeholder="Your full name"
        />
      </Field>
      <Field id={`${id}-email`} label="Email" error={errors.email}>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={LIMITS.email}
          value={form.email}
          onChange={(event) => update("email")(event.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
          className={cn(inputClasses(!!errors.email), "h-12")}
          placeholder="name@example.com"
        />
      </Field>
      <Field id={`${id}-message`} label="Message" error={errors.message}>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={6}
          maxLength={LIMITS.message}
          value={form.message}
          onChange={(event) => update("message")(event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={cn(inputClasses(!!errors.message), "resize-y py-3")}
          placeholder="How can we help?"
        />
      </Field>

      {/* Hidden from people; see the note in app/api/contact/route.ts. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
        </label>
      </div>

      <div aria-live="polite" className="empty:hidden">
        <AnimatePresence initial={false}>
          {status ? (
            <motion.p
              key={status.text}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={reduce ? { duration: 0 } : SPRING_FAST}
              className={cn(
                "flex items-start gap-2 rounded-md p-4 type-body-sm font-medium",
                status.kind === "success" ? "bg-success-soft text-success" : "bg-danger-soft text-danger",
              )}
            >
              <Icon name={status.kind === "success" ? "check" : "alert"} className="mt-0.5 size-4 shrink-0" />
              {status.text}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>

      <div>
        <Button type="submit" disabled={sending} arrow={!sending}>
          {sending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
