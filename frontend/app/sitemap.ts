import type { MetadataRoute } from "next";
import { SITE_URL, services } from "@/lib/site";
import { getBlogPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "/",
    "/services/",
    ...services.map((s) => `/${s.slug}/`),
    "/book/",
    "/blog/",
  ];
  const lastModified = new Date();
  const staticEntries = paths.map((path) => ({ url: `${SITE_URL}${path}`, lastModified }));

  const posts = await getBlogPosts();
  const postEntries = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: new Date(post.publishedAt),
  }));

  return [...staticEntries, ...postEntries];
}
