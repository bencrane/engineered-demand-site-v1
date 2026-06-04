import { Hono } from "hono";
import { cors } from "hono/cors";
import { requestId } from "hono/request-id";

import { allowedOrigins, env, PORT } from "./env.ts";
import { mockupRoutes } from "./routes/mockups.ts";
import { proposalRoutes } from "./routes/proposals.ts";

const app = new Hono();

app.use("*", requestId());
app.use(
  "*",
  cors({
    origin: allowedOrigins,
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Authorization", "Content-Type"],
  }),
);

app.get("/health", (c) =>
  c.json({ status: "ok", app_env: env.APP_ENV, ts: new Date().toISOString() }),
);

app.route("/api/v1/proposals", proposalRoutes);
app.route("/api/v1/proposals", mockupRoutes);

console.log(`platform-api listening on :${PORT} [${env.APP_ENV}]`);

export default { port: PORT, fetch: app.fetch };
