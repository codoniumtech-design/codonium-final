import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marked } from "marked";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import { getAllPublishedSlugs, getBlogPost } from "@/lib/blog";
import { SITE_URL, ogDefaults } from "@/lib/site";

export async function generateStaticParams() {
  const slugs = await getAllPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};

  const title = `${post.title} | Codonium Blog`;
  return {
    title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}/` },
    openGraph: {
      title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}/`,
      type: "article",
      publishedTime: post.publishedAt,
      ...ogDefaults(),
    },
  };
}

function blogPostingJsonLd(post: { title: string; excerpt: string; slug: string; publishedAt: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    url: `${SITE_URL}/blog/${post.slug}/`,
    author: { "@type": "Organization", name: "Codonium" },
    publisher: { "@type": "Organization", name: "Codonium" },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const html = marked.parse(post.content, { async: false }) as string;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd(post)) }}
      />

      <Hero heading={post.title} compact>
        {post.excerpt}
      </Hero>

      <article className="mx-auto max-w-2xl px-5 py-20">
        <Reveal>
          <time dateTime={post.publishedAt} className="text-xs font-medium uppercase tracking-wide text-ink/40">
            {new Date(post.publishedAt).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <div
            className="prose-blog mt-6"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </Reveal>

        <Reveal>
          <div className="mt-14 rounded-xl border border-hairline bg-mist p-8">
            <h2 className="text-xl font-semibold text-navy">Need help with this?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Tell us about your business and we will suggest what you actually need.
            </p>
            <a
              href="/book/"
              className="mt-6 inline-block rounded-md bg-gold px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Book a free meeting
            </a>
          </div>
        </Reveal>
      </article>
    </>
  );
}
