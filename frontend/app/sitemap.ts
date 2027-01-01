import type { MetadataRoute } from "next";
import { SITE_URL, services } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    ...services.map((s) => `/${s.slug}/`),
    "/book/",
  ];
  const lastModified = new Date();
  return paths.map((path) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
