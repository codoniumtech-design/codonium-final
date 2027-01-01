import type { NextFunction, Request, Response } from "express";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "../utils/jwt";

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.[ADMIN_COOKIE_NAME];
  const payload = token ? verifyAdminToken(token) : null;

  if (!payload || payload.role !== "admin") {
    return res.status(401).json({ error: "Unauthorized" });
  }

  next();
}
