import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import {
  ADDRESS_LINE,
  EMAIL,
  HOME_KEYWORDS,
  PHONE_DISPLAY,
  PHONE_E164,
  SITE_URL,
  faqJsonLd,
  howWeWork,
  ogDefaults,
  services,
} from "@/lib/site";

const title = "Codonium | Website Development, SEO and AI Automation in Lucknow";
const description =
  "Codonium builds websites, does local SEO, maintains sites and sets up AI automation for small businesses in Lucknow. Book a free meeting.";

export const metadata: Metadata = {
  title,
  description,
  keywords: HOME_KEYWORDS,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/`,
    type: "website",
    ...ogDefaults(),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />

      <Hero heading="Websites and automation for small businesses in Lucknow">
        Simple, affordable and delivered on time. You talk directly to the developer.
      </Hero>

      <section className="mx-auto max-w-5xl px-5 py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold text-navy">Services</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <Reveal key={service.slug}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-5xl px-5">
          <Reveal>
            <h2 className="text-2xl font-semibold text-navy">How we work</h2>
          </Reveal>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howWeWork.map((step, i) => (
              <Reveal key={step}>
                <li className="rounded-xl border border-hairline bg-white p-6">
                  <span className="text-sm font-semibold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{step}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold text-navy">Questions</h2>
        </Reveal>
        <div className="mt-8">
          <Faq />
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 md:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="text-2xl font-semibold text-navy">Contact</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">
                Tell us about your business and we will suggest what you actually
                need, or reach us directly.
              </p>
              <address className="mt-6 not-italic text-sm leading-relaxed text-ink/70">
                {ADDRESS_LINE}
                <br />
                <a href={`tel:${PHONE_E164}`} className="font-medium text-navy">
                  {PHONE_DISPLAY}
                </a>
                <br />
                <a href={`mailto:${EMAIL}`} className="font-medium text-navy">
                  {EMAIL}
                </a>
              </address>
            </div>
          </Reveal>
          <Reveal>
            <div className="rounded-xl border border-hairline bg-white p-6">
              <ContactForm source="home-contact" variant="compact" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
