import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import { getBlogPosts } from "@/lib/blog";
import { SITE_URL, ogDefaults } from "@/lib/site";

const title = "Blog | Codonium";
const description =
  "Guides on websites, local SEO and automation for small businesses in Lucknow.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/blog/` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/blog/`,
    type: "website",
    ...ogDefaults(),
  },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <Hero heading="Blog" compact>
        Plain-language guides on websites, local SEO and automation for small businesses.
      </Hero>

      <section className="mx-auto max-w-3xl px-5 py-20">
        {posts.length === 0 ? (
          <p className="text-sm leading-relaxed text-ink/70">
            We&apos;re working on guides for small businesses in Lucknow. Check back soon, or{" "}
            <Link href="/book/" className="font-medium text-navy underline">
              book a free call
            </Link>{" "}
            if you have a question now.
          </p>
        ) : (
          <div className="divide-y divide-hairline">
            {posts.map((post) => (
              <Reveal key={post.slug}>
                <article className="py-7">
                  <h2 className="text-xl font-semibold text-navy">
                    <Link href={`/blog/${post.slug}/`} className="hover:text-navy-light">
                      {post.title}
                    </Link>
                  </h2>
                  <time
                    dateTime={post.publishedAt}
                    className="mt-1 block text-xs font-medium uppercase tracking-wide text-ink/40"
                  >
                    {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-navy"
                  >
                    Read more
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
