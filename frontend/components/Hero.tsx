import type { ReactNode } from "react";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/site";

export default function Hero({
  heading,
  children,
  compact = false,
}: {
  heading: string;
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <section
      className="bg-navy text-white"
      style={{
        backgroundImage:
          "radial-gradient(900px 420px at 85% 0%, #1b3d6e, #0f2545 70%)",
      }}
    >
      <div
        className={`mx-auto max-w-5xl px-5 ${compact ? "py-16 md:py-20" : "py-20 md:py-28"}`}
      >
        <h1 className="max-w-2xl text-[clamp(28px,5vw,44px)] font-semibold leading-tight tracking-tight">
          {heading}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
          {children}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/book/"
            className="rounded-md bg-gold px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Book a free meeting
          </a>
          <a
            href={`tel:${PHONE_E164}`}
            className="rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
