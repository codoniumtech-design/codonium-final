import { Router } from "express";
import { LeadModel } from "../models/Lead";
import { requireAdmin } from "../middleware/requireAdmin";
import { isEmail, isNonEmptyString } from "../utils/validate";
import { parseListQuery, paginatedResponse } from "../utils/listQuery";

export const leadsRouter = Router();

// POST /api/leads — public: contact / booking form submissions
leadsRouter.post("/", async (req, res) => {
  const { name, email, phone, preferredTime, message, source } = req.body ?? {};

  if (!isNonEmptyString(name, 200)) return res.status(400).json({ error: "name is required" });
  if (!isEmail(email)) return res.status(400).json({ error: "a valid email is required" });
  if (!isNonEmptyString(phone, 40)) return res.status(400).json({ error: "phone is required" });
  if (!isNonEmptyString(message, 4000))
    return res.status(400).json({ error: "message is required" });
  if (!isNonEmptyString(source, 60)) return res.status(400).json({ error: "source is required" });

  const lead = await LeadModel.create({
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    preferredTime: isNonEmptyString(preferredTime, 200) ? preferredTime.trim() : undefined,
    message: message.trim(),
    source: source.trim(),
  });

  res.status(201).json({ id: lead._id });
});

// GET /api/leads — admin only: review submitted leads
// Supports ?page=&limit=&search=&status=new|contacted|closed&sort=field:asc|desc
leadsRouter.get("/", requireAdmin, async (req, res) => {
  const { page, limit, skip, filter, sort } = parseListQuery(req.query, {
    searchFields: ["name", "email", "phone", "message", "source"],
    allowedSort: ["createdAt", "name", "status"],
    defaultSort: "createdAt",
    allowedStatus: ["new", "contacted", "closed"],
  });

  const [leads, total] = await Promise.all([
    LeadModel.find(filter).sort(sort).skip(skip).limit(limit),
    LeadModel.countDocuments(filter),
  ]);
  res.json(paginatedResponse(leads, total, page, limit));
});

// PATCH /api/leads/:id — admin only: update status
leadsRouter.patch("/:id", requireAdmin, async (req, res) => {
  const { status } = req.body ?? {};
  if (!["new", "contacted", "closed"].includes(status)) {
    return res.status(400).json({ error: "invalid status" });
  }

  const lead = await LeadModel.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!lead) return res.status(404).json({ error: "not found" });
  res.json({ lead });
});
