import { Router } from "express";
import { SubscriberModel } from "../models/Subscriber";
import { requireAdmin } from "../middleware/requireAdmin";
import { isEmail } from "../utils/validate";
import { parseListQuery, paginatedResponse } from "../utils/listQuery";

export const newsletterRouter = Router();

// POST /api/newsletter — public: lightweight email capture
newsletterRouter.post("/", async (req, res) => {
  const { email } = req.body ?? {};
  if (!isEmail(email)) return res.status(400).json({ error: "a valid email is required" });

  await SubscriberModel.updateOne(
    { email: email.trim().toLowerCase() },
    { $setOnInsert: { email: email.trim().toLowerCase() } },
    { upsert: true }
  );

  res.status(201).json({ ok: true });
});

// GET /api/newsletter — admin only: list subscribers
// Supports ?page=&limit=&search=&sort=field:asc|desc
newsletterRouter.get("/", requireAdmin, async (req, res) => {
  const { page, limit, skip, filter, sort } = parseListQuery(req.query, {
    searchFields: ["email"],
    allowedSort: ["createdAt", "email"],
    defaultSort: "createdAt",
  });

  const [subscribers, total] = await Promise.all([
    SubscriberModel.find(filter).sort(sort).skip(skip).limit(limit),
    SubscriberModel.countDocuments(filter),
  ]);
  res.json(paginatedResponse(subscribers, total, page, limit));
});
