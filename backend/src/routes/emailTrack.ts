import { Router } from "express";
import { EmailRecipientModel } from "../models/EmailRecipient";
import { requireAdmin } from "../middleware/requireAdmin";
import { isEmail, isNonEmptyString } from "../utils/validate";
import { parseListQuery, paginatedResponse } from "../utils/listQuery";
import { env } from "../config/env";

export const emailTrackRouter = Router();

// 1x1 transparent GIF, served for every open — the "dead pixel".
const TRANSPARENT_GIF = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==",
  "base64"
);

// POST /api/email-track — admin only: register a business you're about to
// email, get back a pixel URL to paste into that email before sending.
emailTrackRouter.post("/", requireAdmin, async (req, res) => {
  const { businessName, email, phone, campaign } = req.body ?? {};

  if (!isNonEmptyString(businessName, 200))
    return res.status(400).json({ error: "businessName is required" });
  if (!isEmail(email)) return res.status(400).json({ error: "a valid email is required" });

  const recipient = await EmailRecipientModel.create({
    businessName: businessName.trim(),
    email: email.trim(),
    phone: isNonEmptyString(phone, 40) ? phone.trim() : undefined,
    campaign: isNonEmptyString(campaign, 100) ? campaign.trim() : undefined,
  });

  const pixelUrl = `${env.siteUrl}/api/email-track/pixel/${recipient._id}.gif`;
  res.status(201).json({
    recipient,
    pixelUrl,
    snippet: `<img src="${pixelUrl}" width="1" height="1" alt="" style="display:none" />`,
  });
});

// GET /api/email-track — admin only: list tracked recipients
// Supports ?page=&limit=&search=&opened=true|false&sort=field:asc|desc
emailTrackRouter.get("/", requireAdmin, async (req, res) => {
  const { page, limit, skip, filter, sort } = parseListQuery(req.query, {
    searchFields: ["businessName", "email", "campaign"],
    allowedSort: ["sentAt", "businessName", "lastOpenedAt"],
    defaultSort: "sentAt",
  });

  const opened = typeof req.query.opened === "string" ? req.query.opened : "";
  if (opened === "true") filter.opened = true;
  if (opened === "false") filter.opened = false;

  const [items, total] = await Promise.all([
    EmailRecipientModel.find(filter).sort(sort).skip(skip).limit(limit),
    EmailRecipientModel.countDocuments(filter),
  ]);
  res.json(paginatedResponse(items, total, page, limit));
});

// DELETE /api/email-track/:id — admin only
emailTrackRouter.delete("/:id", requireAdmin, async (req, res) => {
  const deleted = await EmailRecipientModel.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "not found" });
  res.json({ ok: true });
});

// GET /api/email-track/pixel/:id.gif — PUBLIC, no auth: loaded by the
// recipient's email client when they open the email and it renders images.
// Always returns the same tiny image regardless of whether the id is valid,
// so a broken/old link never shows as a broken image in someone's inbox.
emailTrackRouter.get("/pixel/:id.gif", async (req, res) => {
  const id = req.params.id;

  EmailRecipientModel.findById(id)
    .then((recipient) => {
      if (!recipient) return;
      const now = new Date();
      recipient.opened = true;
      recipient.openCount = (recipient.openCount ?? 0) + 1;
      recipient.firstOpenedAt = recipient.firstOpenedAt ?? now;
      recipient.lastOpenedAt = now;
      return recipient.save();
    })
    .catch(() => {
      // Never let a tracking failure surface as an error to the email client.
    });

  res.set({
    "Content-Type": "image/gif",
    "Cache-Control": "no-store, no-cache, must-revalidate, private",
    Pragma: "no-cache",
    Expires: "0",
    // Helmet's default CORP ("same-origin") would stop webmail UIs (Gmail,
    // Outlook web, etc. — all different origins from ours) from rendering
    // this image at all. Must be cross-origin for a tracking pixel to work.
    "Cross-Origin-Resource-Policy": "cross-origin",
  });
  res.send(TRANSPARENT_GIF);
});
