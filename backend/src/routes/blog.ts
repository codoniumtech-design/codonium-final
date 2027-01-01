import { Router } from "express";
import { BlogPostModel } from "../models/BlogPost";
import { requireAdmin } from "../middleware/requireAdmin";
import { isNonEmptyString } from "../utils/validate";
import { slugify } from "../utils/slugify";
import { parseListQuery, paginatedResponse } from "../utils/listQuery";

export const blogRouter = Router();

async function uniqueSlug(base: string, ignoreId?: string): Promise<string> {
  let slug = slugify(base) || "post";
  let n = 2;
  for (;;) {
    const existing = await BlogPostModel.findOne({ slug }).lean();
    if (!existing || String(existing._id) === ignoreId) return slug;
    slug = `${slugify(base)}-${n}`;
    n += 1;
  }
}

// ---------- Admin routes (registered before the public "/:slug" route) ----------

// GET /api/blog/admin/all — every post (draft + published), paginated/searchable
blogRouter.get("/admin/all", requireAdmin, async (req, res) => {
  const { page, limit, skip, filter, sort } = parseListQuery(req.query, {
    searchFields: ["title", "excerpt"],
    allowedSort: ["createdAt", "updatedAt", "title", "publishedAt"],
    defaultSort: "createdAt",
    allowedStatus: ["draft", "published"],
  });

  const [posts, total] = await Promise.all([
    BlogPostModel.find(filter).sort(sort).skip(skip).limit(limit),
    BlogPostModel.countDocuments(filter),
  ]);
  res.json(paginatedResponse(posts, total, page, limit));
});

// POST /api/blog/admin — create a post
blogRouter.post("/admin", requireAdmin, async (req, res) => {
  const { title, excerpt, content, keywords, status } = req.body ?? {};

  if (!isNonEmptyString(title, 200)) return res.status(400).json({ error: "title is required" });
  if (!isNonEmptyString(excerpt, 400))
    return res.status(400).json({ error: "excerpt is required" });
  if (!isNonEmptyString(content, 20000))
    return res.status(400).json({ error: "content is required" });

  const finalStatus = status === "published" ? "published" : "draft";
  const slug = await uniqueSlug(req.body?.slug || title);

  const post = await BlogPostModel.create({
    title: title.trim(),
    slug,
    excerpt: excerpt.trim(),
    content,
    keywords: Array.isArray(keywords)
      ? keywords.filter((k) => typeof k === "string" && k.trim()).map((k) => k.trim())
      : [],
    status: finalStatus,
    publishedAt: finalStatus === "published" ? new Date() : undefined,
  });

  res.status(201).json({ post });
});

// PATCH /api/blog/admin/:id — update a post (including publish/unpublish)
blogRouter.patch("/admin/:id", requireAdmin, async (req, res) => {
  const existing = await BlogPostModel.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: "not found" });

  const { title, excerpt, content, keywords, status, slug } = req.body ?? {};

  if (title !== undefined) {
    if (!isNonEmptyString(title, 200)) return res.status(400).json({ error: "invalid title" });
    existing.title = title.trim();
  }
  if (excerpt !== undefined) {
    if (!isNonEmptyString(excerpt, 400))
      return res.status(400).json({ error: "invalid excerpt" });
    existing.excerpt = excerpt.trim();
  }
  if (content !== undefined) {
    if (!isNonEmptyString(content, 20000))
      return res.status(400).json({ error: "invalid content" });
    existing.content = content;
  }
  if (Array.isArray(keywords)) {
    existing.keywords = keywords.filter((k) => typeof k === "string" && k.trim()).map((k) => k.trim());
  }
  if (typeof slug === "string" && slug.trim() && slugify(slug) !== existing.slug) {
    existing.slug = await uniqueSlug(slug, String(existing._id));
  }
  if (status === "published" || status === "draft") {
    if (status === "published" && existing.status !== "published") {
      existing.publishedAt = new Date();
    }
    existing.status = status;
  }

  await existing.save();
  res.json({ post: existing });
});

// DELETE /api/blog/admin/:id
blogRouter.delete("/admin/:id", requireAdmin, async (req, res) => {
  const deleted = await BlogPostModel.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "not found" });
  res.json({ ok: true });
});

// ---------- Public routes ----------

// GET /api/blog — published posts, paginated/searchable, for the blog listing page
blogRouter.get("/", async (req, res) => {
  const { page, limit, skip, filter, sort } = parseListQuery(req.query, {
    searchFields: ["title", "excerpt", "keywords"],
    allowedSort: ["publishedAt", "title"],
    defaultSort: "publishedAt",
  });
  filter.status = "published";

  const [posts, total] = await Promise.all([
    BlogPostModel.find(filter)
      .select("-content")
      .sort(sort)
      .skip(skip)
      .limit(limit),
    BlogPostModel.countDocuments(filter),
  ]);
  res.json(paginatedResponse(posts, total, page, limit));
});

// GET /api/blog/:slug — a single published post (registered last: generic catch-all)
blogRouter.get("/:slug", async (req, res) => {
  const post = await BlogPostModel.findOne({ slug: req.params.slug, status: "published" });
  if (!post) return res.status(404).json({ error: "not found" });
  res.json({ post });
});
