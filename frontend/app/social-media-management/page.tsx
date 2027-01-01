import type { Metadata } from "next";
import ServicePageBody from "@/components/ServicePageBody";
import { SITE_URL, ogDefaults, services } from "@/lib/site";

const service = services.find((s) => s.slug === "social-media-management")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
  keywords: service.keywords,
  alternates: { canonical: `${SITE_URL}/${service.slug}/` },
  openGraph: {
    title: service.title,
    description: service.description,
    url: `${SITE_URL}/${service.slug}/`,
    type: "website",
    ...ogDefaults(),
  },
};

export default function Page() {
  return <ServicePageBody service={service} />;
}
