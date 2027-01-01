"use client";

import { FormEvent, useState } from "react";
import { API_URL } from "@/lib/site";
import Toast, { useToast } from "./Toast";

type Status = "idle" | "loading";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const { toast, showToast, clearToast } = useToast();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`${API_URL}/api/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("request failed");
      setEmail("");
      showToast("Thanks, you're on the list.", "success");
    } catch {
      showToast("Something went wrong, please try again.", "error");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="flex max-w-sm gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="you@business.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-gold"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="shrink-0 rounded-md bg-gold px-4 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Notify me"}
        </button>
      </form>
      <Toast toast={toast} onClose={clearToast} />
    </>
  );
}
