"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { API_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/site";

type Status = "idle" | "loading" | "done" | "error";

export default function InterestedForm() {
  const params = useSearchParams();
  const name = params.get("name")?.trim() || "";
  const email = params.get("email")?.trim() || "";
  const campaign = params.get("c")?.trim() || "";

  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(`${API_URL}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name || "Interested prospect (email campaign)",
          email: email || undefined,
          phone,
          message: `Clicked "interested" on the email campaign link and asked for a callback.${
            campaign ? ` Campaign: ${campaign}.` : ""
          }`,
          source: "email-campaign",
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-hairline bg-mist p-8 text-center">
        <p className="text-lg font-semibold text-navy">Thanks{name ? `, ${name}` : ""}!</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">
          We&apos;ve got your number and will call you soon. If it&apos;s urgent, call us
          directly at{" "}
          <a href={`tel:${PHONE_E164}`} className="font-medium text-navy">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto max-w-sm rounded-xl border border-hairline bg-white p-8 text-center text-ink"
    >
      <label className="mb-2 block text-sm font-medium text-ink/80" htmlFor="interested-phone">
        Your phone number
      </label>
      <input
        id="interested-phone"
        name="phone"
        type="tel"
        required
        autoFocus
        placeholder="98xxxxxxxx"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full rounded-md border border-hairline px-3 py-3 text-center text-base outline-none focus:border-navy"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-4 w-full rounded-md bg-gold px-5 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Yes, call me back"}
      </button>
      {status === "error" && (
        <p role="status" className="mt-3 text-sm text-red-700">
          Something went wrong. Please try again, or call us at {PHONE_DISPLAY}.
        </p>
      )}
      <p className="mt-4 text-xs text-ink/50">
        No spam — just a call from the developer, at a time that works for you.
      </p>
    </form>
  );
}
