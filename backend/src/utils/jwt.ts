import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const ADMIN_COOKIE_NAME = "codonium_admin";

export function signAdminToken(email: string): string {
  return jwt.sign({ role: "admin", email }, env.jwtSecret, { expiresIn: "12h" });
}

export function verifyAdminToken(token: string): { role: string; email: string } | null {
  try {
    return jwt.verify(token, env.jwtSecret) as { role: string; email: string };
  } catch {
    return null;
  }
}
