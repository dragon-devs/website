"use client";

import { ArrowRight } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SERVICES } from "@/data/studio";
import { CONTACT_EMAIL } from "@/lib/seo";

const NEEDS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: s.name })),
  // Older links still point here with ?type=management-system.
  { value: "management-system", label: "Management system" },
  { value: "other", label: "Something else" },
];

const BUDGETS = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not sure yet",
];

const EMPTY = { name: "", email: "", projectType: "", budget: "", message: "" };
type Form = typeof EMPTY;
type Errors = Partial<Record<keyof Form, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(form: Form): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = "Add your name.";
  if (!EMAIL_RE.test(form.email.trim()))
    errors.email = "Add an email we can reply to.";
  if (!form.projectType) errors.projectType = "Pick the closest one.";
  if (form.message.trim().length < 10)
    errors.message = "Tell us a little more, a sentence is enough.";
  return errors;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  // People never see this field. Bots fill it in.
  const [website, setWebsite] = useState("");

  // "Ask about this" links arrive as /contact?type=mvp.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && NEEDS.some((n) => n.value === type))
      setForm((f) => ({ ...f, projectType: type }));
  }, []);

  /** Everything the inputs have in common. */
  const field = (key: keyof Form) => ({
    id: key,
    name: key,
    value: form[key],
    onChange: (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const { value } = e.target;
      setForm((f) => ({ ...f, [key]: value }));
      setErrors((old) => ({ ...old, [key]: undefined }));
    },
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    className: "field",
  });

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = check(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          projectType: NEEDS.find((n) => n.value === form.projectType)?.label,
          website,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message);
      }
      toast.success("Message sent. We'll reply within one business day.");
      setForm(EMPTY);
    } catch (err) {
      toast.error(
        (err instanceof Error && err.message) ||
          `Your message didn't send. Email us at ${CONTACT_EMAIL} instead.`,
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="space-y-5" onSubmit={send} noValidate>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input type="text" autoComplete="name" {...field("name")} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input type="email" autoComplete="email" {...field("email")} />
        </Field>
        <Field
          id="projectType"
          label="What do you need?"
          error={errors.projectType}
        >
          <select {...field("projectType")}>
            <option value="" disabled>
              Choose one
            </option>
            {NEEDS.map((n) => (
              <option key={n.value} value={n.value}>
                {n.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Budget (optional)">
          <select {...field("budget")}>
            <option value="">Choose one</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field
        id="message"
        label="What are you trying to build or fix?"
        error={errors.message}
      >
        <textarea rows={6} {...field("message")} />
      </Field>
      <button
        type="submit"
        disabled={sending}
        className="chamfer forge-fill flex w-full items-center justify-center gap-2.5 px-8 py-4 font-medium tracking-tight text-primary-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? (
          "Sending…"
        ) : (
          <>
            Send message <ArrowRight size={18} />
          </>
        )}
      </button>
      <p className="text-sm text-muted-foreground">
        We only use your details to reply.{" "}
        <a
          href="/privacy"
          className="underline underline-offset-4 hover:text-foreground"
        >
          Privacy policy
        </a>
      </p>
    </form>
  );
}
