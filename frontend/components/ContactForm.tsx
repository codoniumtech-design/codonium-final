"use client";

import { FormEvent, useState } from "react";
import { API_URL } from "@/lib/site";
import Toast, { useToast } from "./Toast";

type Status = "idle" | "loading";

export default function ContactForm({
  source,
  variant = "full",
}: {
  source: string;
  variant?: "full" | "compact";
}) {
  const [status, setStatus] = useState<Status>("idle");
  const { toast, showToast, clearToast } = useToast();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setStatus("loading");
    const formData = new FormData(formEl);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(`${API_URL}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source }),
      });
      if (!res.ok) throw new Error("request failed");
      formEl.reset();
      showToast("Thanks — we've received your details and will get back to you shortly.", "success");
    } catch {
      showToast("Something went wrong. Please try again, or email us directly.", "error");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="name" required />
          <Field label="Phone" name="phone" type="tel" required />
        </div>
        <Field label="Email" name="email" type="email" required />
        {variant === "full" && (
          <Field label="Preferred time to call" name="preferredTime" placeholder="e.g. weekday mornings" />
        )}
        <div>
          <label className="mb-1 block text-sm font-medium text-ink/80" htmlFor={`${source}-message`}>
            {variant === "full" ? "Tell us about your business" : "Message"}
          </label>
          <textarea
            id={`${source}-message`}
            name="message"
            rows={variant === "full" ? 4 : 3}
            required
            className="w-full rounded-md border border-hairline px-3 py-2 text-sm outline-none focus:border-navy"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-md bg-gold px-5 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Send"}
        </button>
      </form>
      <Toast toast={toast} onClose={clearToast} />
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-ink/80" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-md border border-hairline px-3 py-2 text-sm outline-none focus:border-navy"
      />
    </div>
  );
}
