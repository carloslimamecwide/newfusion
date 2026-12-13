"use client";

import { type FormEvent, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import type { ContactFormLabels } from "@/content/contact";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Attribution } from "@/lib/validations";
import styles from "@/app/[locale]/contacto/contact.module.css";

type Field = keyof ContactFormLabels["errors"];
type Status = "idle" | "sent" | "invalid" | "rate_limit" | "server";

type Props = {
  labels: ContactFormLabels;
  locale: Locale;
  choices: { value: string; label: string }[];
  selected: string;
  attribution: Attribution;
  initialStatus: Status;
};

export function ContactForm({ labels, locale, choices, selected, attribution, initialStatus }: Props) {
  const pending = useRef(false);
  const [status, setStatus] = useState<Status | "sending">(initialStatus);
  const [errors, setErrors] = useState<Field[]>([]);

  function field(name: Field) {
    const invalid = errors.includes(name);
    return {
      name,
      id: `contact-${name}`,
      required: true,
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? `error-${name}` : undefined,
      onChange() {
        setErrors((previous) => previous.filter((item) => item !== name));
        if (!pending.current) setStatus("idle");
      },
    };
  }

  function error(name: Field) {
    return errors.includes(name)
      ? <span id={`error-${name}`} className={styles.error}>{labels.errors[name]}</span>
      : null;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.has("from") && document.referrer) {
      const previous = new URL(document.referrer);
      if (previous.origin === location.origin) data.set("from", previous.pathname);
    }

    pending.current = true;
    setErrors([]);
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(20_000),
      });
      const result = await response.json().catch(() => null);
      if (response.status === 400 && result?.fieldErrors) {
        const fieldNames = Object.keys(labels.errors) as Field[];
        const invalid = fieldNames.filter((key) => key in result.fieldErrors);
        setErrors(invalid);
        setStatus("invalid");
        if (invalid.length) requestAnimationFrame(() => document.getElementById(`contact-${invalid[0]}`)?.focus());
      } else if (response.status === 429) {
        setStatus("rate_limit");
      } else if (!response.ok || result?.ok !== true) {
        setStatus("server");
      } else {
        form.reset();
        setStatus("sent");
      }
    } catch {
      setStatus("server");
    } finally {
      pending.current = false;
    }
  }

  return (
    <form
      action="/api/contact"
      method="post"
      className={styles.form}
      onSubmit={submit}
      onInvalid={(event) => {
        // Keep the translated message visible and the first error below the sticky header.
        event.preventDefault();
        const input = event.target as HTMLInputElement;
        if (input === event.currentTarget.querySelector(":invalid")) {
          requestAnimationFrame(() => {
            input.focus({ preventScroll: true });
            input.scrollIntoView({ block: "center", behavior: "instant" });
          });
        }
        const name = input.name as Field;
        setErrors((previous) => previous.includes(name) ? previous : [...previous, name]);
        setStatus("invalid");
      }}
    >
      <input type="hidden" name="locale" value={locale} />
      {Object.entries(attribution).map(([name, value]) => value && (
        <input type="hidden" name={name} value={value} key={name} />
      ))}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />

      <div className={styles.pair}>
        <label>
          {labels.name}
          <input {...field("name")} autoComplete="name" minLength={2} maxLength={100} />
          {error("name")}
        </label>
        <label>
          {labels.email}
          <input {...field("email")} type="email" autoComplete="email" maxLength={200} />
          {error("email")}
        </label>
      </div>
      <label>
        {labels.projectType}
        <span className={styles.select}>
          <select {...field("projectType")} defaultValue={selected}>
            {choices.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </span>
        {error("projectType")}
      </label>
      <label>
        {labels.message}
        <textarea {...field("message")} minLength={3} maxLength={5000} rows={5} />
        {error("message")}
      </label>

      <div className={styles.actions}>
        <p>{labels.privacyHint} <Link href="/privacidade">{labels.privacy}</Link></p>
        <button type="submit" disabled={status === "sending"} className="button-primary">
          {status === "sending" ? labels.sending : labels.submit}
          <span className="button-icon"><Icon name="arrow" size={20} /></span>
        </button>
      </div>
      <div id="contact-status" aria-live="polite" aria-atomic="true" className={styles.feedback}>
        {status !== "idle" && status !== "sending" && (
          <p role={status === "sent" ? "status" : "alert"} className={status === "sent" ? styles.success : styles.error}>
            {labels[status]}
          </p>
        )}
      </div>
    </form>
  );
}
