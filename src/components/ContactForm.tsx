"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "@/lib/locale-context";

type Status = "idle" | "sending" | "success" | "error";
type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const { t } = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function validate(formData: FormData): Errors {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = t.contact.form.nameRequired;
    if (!email) next.email = t.contact.form.emailRequired;
    else if (!EMAIL_RE.test(email)) next.email = t.contact.form.emailInvalid;
    if (!message) next.message = t.contact.form.messageRequired;
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("sending");

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      company: formData.get("company"), // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  function clearError(field: Field) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  const inputBase =
    "w-full border-b bg-transparent py-3 text-base sm:text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-b-2";
  const labelClasses =
    "mb-2 block font-mono text-xs text-ink-faint";

  function fieldClasses(field: Field) {
    return `${inputBase} ${
      errors[field]
        ? "border-red-400 focus:border-red-400"
        : "border-line-strong focus:border-accent"
    }`;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto mt-14 max-w-xl text-left">
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            {t.contact.form.nameLabel}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder={t.contact.form.namePlaceholder}
            onChange={() => clearError("name")}
            aria-invalid={!!errors.name}
            className={fieldClasses("name")}
          />
          {errors.name && (
            <p className="mt-2 text-sm text-red-400">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            {t.contact.form.emailLabel}
          </label>
          <input
            id="email"
            name="email"
            type="text"
            placeholder={t.contact.form.emailPlaceholder}
            onChange={() => clearError("email")}
            aria-invalid={!!errors.email}
            className={fieldClasses("email")}
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="message" className={labelClasses}>
          {t.contact.form.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder={t.contact.form.messagePlaceholder}
          onChange={() => clearError("message")}
          aria-invalid={!!errors.message}
          className={`${fieldClasses("message")} resize-none`}
        />
        {errors.message && (
          <p className="mt-2 text-sm text-red-400">{errors.message}</p>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-button px-7 text-sm font-semibold text-button-ink disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? t.contact.form.sending : t.contact.form.submit}
        </button>

        {status === "success" && (
          <p role="status" className="text-sm text-status">
            {t.contact.form.success}
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="text-sm text-red-400">
            {t.contact.form.error}
          </p>
        )}
      </div>
    </form>
  );
}
