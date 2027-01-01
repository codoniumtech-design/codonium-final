import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import SocialIcons from "@/components/SocialIcons";
import {
  ADDRESS_LINE,
  BOOK_KEYWORDS,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_E164,
  SITE_URL,
  ogDefaults,
} from "@/lib/site";

const title = "Book a Free Meeting or Call | Codonium";
const description = "Choose a time slot for a free Google Meet, or call Codonium in Lucknow.";

export const metadata: Metadata = {
  title,
  description,
  keywords: BOOK_KEYWORDS,
  alternates: { canonical: `${SITE_URL}/book/` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/book/`,
    type: "website",
    ...ogDefaults(),
  },
};

const MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  ADDRESS_LINE
)}&output=embed`;

export default function BookPage() {
  return (
    <>
      <Hero heading="Contact Us" compact>
        Book a free 20 minute meeting, or reach us directly — whatever's easier for you.
      </Hero>

      <section className="mx-auto max-w-5xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div>
              <h2 className="text-2xl font-semibold text-navy">Get in touch</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                Share a few details in the form and we will get back to you to find a time
                that works, or reach us directly below.
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="font-medium text-ink/60">Phone</dt>
                  <dd>
                    <a href={`tel:${PHONE_E164}`} className="font-medium text-navy">
                      {PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-ink/60">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${EMAIL}?subject=Meeting%20request`}
                      className="font-medium text-navy"
                    >
                      {EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-ink/60">Address</dt>
                  <dd className="text-ink/80">{ADDRESS_LINE} (by appointment)</dd>
                </div>
              </dl>

              <SocialIcons className="mt-6" variant="light" />

              <div className="mt-8 overflow-hidden rounded-xl border border-hairline">
                <iframe
                  src={MAP_EMBED_SRC}
                  title="Codonium office location map"
                  width="100%"
                  height="260"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block"
                />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-xl border border-hairline p-6 md:p-8">
              <h2 className="text-xl font-semibold text-navy">Tell us about your business</h2>
              <p className="mt-1 mb-6 text-sm leading-relaxed text-ink/70">
                We usually reply within one business day.
              </p>
              <ContactForm source="book-page" variant="full" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
