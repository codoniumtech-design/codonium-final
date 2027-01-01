import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Faq from "@/components/Faq";
import AboutUs from "@/components/AboutUs";
import OurPromise from "@/components/OurPromise";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import {
  HOME_KEYWORDS,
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

      <Hero
        heading="Websites and automation for small businesses in Lucknow"
        showIllustration
      >
        Simple, affordable and delivered on time. You talk directly to the developer.
      </Hero>

      <AboutUs />

      <section className="mx-auto max-w-5xl px-5 py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold text-navy">What we offer</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
            {howWeWork.map((step) => (
              <Reveal key={step.title} className="h-full">
                <li className="flex h-full flex-col rounded-xl border border-hairline bg-white p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15 text-navy">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </div>
                  <p className="text-sm leading-relaxed text-ink/80">{step.title}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <OurPromise />

      <section className="mx-auto max-w-3xl px-5 py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold text-navy">Questions</h2>
        </Reveal>
        <div className="mt-8">
          <Faq />
        </div>
      </section>
    </>
  );
}
