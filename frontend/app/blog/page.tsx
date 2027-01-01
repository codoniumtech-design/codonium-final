import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { SITE_URL, ogDefaults } from "@/lib/site";

const title = "Blog | Codonium";
const description =
  "Guides on websites, local SEO and automation for small businesses in Lucknow — coming soon.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/blog/` },
  // Thin/empty page for now — keep it out of search results until there's
  // real content here, so it doesn't compete with the pages that matter.
  robots: { index: false, follow: true },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/blog/`,
    type: "website",
    ...ogDefaults(),
  },
};

export default function BlogPage() {
  return (
    <>
      <Hero heading="Blog" compact>
        Guides on websites, local SEO and automation for small businesses — coming soon.
      </Hero>

      <section className="mx-auto max-w-2xl px-5 py-24 text-center">
        <p className="text-sm leading-relaxed text-ink/70">
          We&apos;re working on plain-language guides on website development, SEO and
          automation for small businesses in Lucknow. Check back soon, or{" "}
          <a href="/book/" className="font-medium text-navy underline">
            book a free call
          </a>{" "}
          if you have a question now.
        </p>
      </section>
    </>
  );
}
