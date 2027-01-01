import { Router } from "express";
import { SubscriberModel } from "../models/Subscriber";
import { requireAdmin } from "../middleware/requireAdmin";
import { isEmail } from "../utils/validate";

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
newsletterRouter.get("/", requireAdmin, async (_req, res) => {
  const subscribers = await SubscriberModel.find().sort({ createdAt: -1 }).limit(1000);
  res.json({ subscribers });
});
