import path from "node:path";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import { env } from "./config/env";
import { leadsRouter } from "./routes/leads";
import { newsletterRouter } from "./routes/newsletter";
import { adminRouter } from "./routes/admin";
import { blogRouter } from "./routes/blog";
import { emailTrackRouter } from "./routes/emailTrack";
import { errorHandler } from "./middleware/errorHandler";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.allowedOrigins.length > 0 ? env.allowedOrigins : false,
      credentials: true,
    })
  );
  app.use(express.json({ limit: "200kb" }));
  app.use(cookieParser());

  const publicFormLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use(["/api/leads", "/api/newsletter"], publicFormLimiter);

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use("/api/leads", leadsRouter);
  app.use("/api/newsletter", newsletterRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api/blog", blogRouter);
  app.use("/api/email-track", emailTrackRouter);

  app.use("/admin", express.static(path.join(__dirname, "../public/admin")));

  app.use(errorHandler);

  return app;
}
