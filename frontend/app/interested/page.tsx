import type { Metadata } from "next";
import { Suspense } from "react";
import InterestedForm from "@/components/InterestedForm";
import { SITE_URL } from "@/lib/site";

const title = "Interested in Codonium? | Codonium";

export const metadata: Metadata = {
  title,
  alternates: { canonical: `${SITE_URL}/interested/` },
  // Email-campaign landing page only — not meant to be found via search.
  robots: { index: false, follow: false },
};

export default function InterestedPage() {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="mx-auto max-w-md px-5 text-center">
        <h1 className="text-2xl font-semibold leading-tight md:text-3xl">
          Want us to call you about your website?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/75">
          Leave your number below and we&apos;ll call you back to talk it through — no
          commitment.
        </p>
      </div>
      <div className="mx-auto mt-10 max-w-md px-5">
        <Suspense fallback={null}>
          <InterestedForm />
        </Suspense>
      </div>
    </section>
  );
}
