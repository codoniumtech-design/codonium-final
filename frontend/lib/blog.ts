import { SITE_URL } from "./site";

// Build-time only (never shipped to the browser — no NEXT_PUBLIC_ prefix).
// Lets a local `npm run build` fetch from a local backend instead of the
// live production domain while testing; defaults to the real public site.
const BLOG_API_BASE = process.env.BLOG_API_BASE || SITE_URL;

export type BlogPostSummary = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  keywords: string[];
  publishedAt: string;
};

export type BlogPost = BlogPostSummary & { content: string };

// Fetched at BUILD TIME (this is a static export — there is no server at
// request time). The backend's public blog API is reached over the real
// public domain, which is already live and serving the previous deploy while
// this new build runs. If the backend is unreachable during a build (e.g.
// the very first deploy, before any posts exist), fail soft with an empty
// list rather than breaking the whole site build.
async function fetchBlogJson<T>(path: string): Promise<T | null> {
  try {
    // No explicit `cache` option: `no-store` would mark this page as needing
    // dynamic/per-request rendering, which `output: "export"` can't do. Each
    // Docker build is a fresh container anyway, so there's no stale-cache
    // risk — this always runs fresh per build.
    const res = await fetch(`${BLOG_API_BASE}${path}`);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getAllPublishedSlugs(): Promise<string[]> {
  const slugs: string[] = [];
  let page = 1;
  for (;;) {
    const data = await fetchBlogJson<{ items: BlogPostSummary[]; pages: number }>(
      `/api/blog?page=${page}&limit=50`
    );
    if (!data) break;
    slugs.push(...data.items.map((p) => p.slug));
    if (page >= data.pages) break;
    page += 1;
  }
  return slugs;
}

export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  const data = await fetchBlogJson<{ items: BlogPostSummary[] }>("/api/blog?limit=50");
  return data?.items ?? [];
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const data = await fetchBlogJson<{ post: BlogPost }>(`/api/blog/${slug}`);
  return data?.post ?? null;
}
