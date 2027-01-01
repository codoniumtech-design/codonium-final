import { Router } from "express";
import bcrypt from "bcryptjs";
import { rateLimit } from "express-rate-limit";
import { env } from "../config/env";
import { ADMIN_COOKIE_NAME, signAdminToken } from "../utils/jwt";
import { requireAdmin } from "../middleware/requireAdmin";

export const adminRouter = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

const isProd = env.nodeEnv === "production";

adminRouter.post("/login", loginLimiter, async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!env.adminEmail || !env.adminPasswordHash) {
    return res.status(503).json({ error: "Admin login is not configured" });
  }
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "email and password are required" });
  }

  const emailMatches = email.trim().toLowerCase() === env.adminEmail.trim().toLowerCase();
  const passwordMatches = await bcrypt.compare(password, env.adminPasswordHash);

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = signAdminToken(env.adminEmail);
  res.cookie(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    maxAge: 12 * 60 * 60 * 1000,
  });
  res.json({ ok: true });
});

adminRouter.post("/logout", (_req, res) => {
  res.clearCookie(ADMIN_COOKIE_NAME);
  res.json({ ok: true });
});

adminRouter.get("/me", requireAdmin, (_req, res) => {
  res.json({ ok: true });
});
