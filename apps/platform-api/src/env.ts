import { z } from "zod";

// Runtime settings for platform-api. Injected via Doppler in deployed
// environments; copy .env.example to .env for local dev.
const envSchema = z.object({
  HQX_API_BASE_URL: z.string().default("http://localhost:8000"),
  HQ_X_SERVICE_TOKEN: z.string().optional(),
  ANVIL_API_KEY: z.string().optional(),
  ALLOWED_ORIGINS: z.string().default("http://localhost:5173"),
  APP_ENV: z.enum(["dev", "stg", "prd"]).default("dev"),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error("platform-api: env validation failed");
  console.error(parsed.error.issues);
  process.exit(1);
}

export const env = parsed.data;

export const allowedOrigins: string[] = env.ALLOWED_ORIGINS.split(",")
  .map((o) => o.trim())
  .filter(Boolean);

// PORT is set by the platform layer (Railway), not Doppler.
// hq-x occupies :8000 locally, so platform-api defaults to :8787.
export const PORT = process.env.PORT ? Number.parseInt(process.env.PORT, 10) : 8787;
