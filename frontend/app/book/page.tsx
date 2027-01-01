import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { ADDRESS_LINE, BOOK_KEYWORDS, EMAIL, SITE_URL, ogDefaults } from "@/lib/site";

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

export default function BookPage() {
  return (
    <>
      <Hero heading="Book a free 20 minute meeting" compact>
        Pick a time that suits you, or call us directly.
      </Hero>

      <section className="mx-auto max-w-2xl px-5 py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold text-navy">Tell us about your business</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            Share a few details and we will get back to you to find a time, or email{" "}
            <a href={`mailto:${EMAIL}?subject=Meeting%20request`} className="font-medium text-navy">
              {EMAIL}
            </a>{" "}
            directly with two times that suit you.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-8 rounded-xl border border-hairline p-6 md:p-8">
            <ContactForm source="book-page" variant="full" />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14">
            <h2 className="text-xl font-semibold text-navy">Visit or write</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              {ADDRESS_LINE} (by appointment)
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
