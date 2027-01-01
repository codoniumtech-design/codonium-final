import { createApp } from "./app";
import { connectToDatabase } from "./db/mongoose";
import { env } from "./config/env";

async function main() {
  await connectToDatabase();
  const app = createApp();
  app.listen(env.port, () => {
    console.log(`[server] listening on http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  console.error("[server] failed to start", err);
  process.exit(1);
});
