import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { SITE_URL, SERVICES_KEYWORDS, ogDefaults, services } from "@/lib/site";

const title = "Our Services | Codonium";
const description =
  "Website development, SEO, maintenance, AI automation and social media management for small businesses in Lucknow.";

export const metadata: Metadata = {
  title,
  description,
  keywords: SERVICES_KEYWORDS,
  alternates: { canonical: `${SITE_URL}/services/` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/services/`,
    type: "website",
    ...ogDefaults(),
  },
};

export default function ServicesPage() {
  return (
    <>
      <Hero heading="Our services" compact>
        Everything a small business needs online, under one roof — pick what you need, or
        ask us what fits your business.
      </Hero>

      <section className="mx-auto max-w-5xl px-5 py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Reveal key={service.slug}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
