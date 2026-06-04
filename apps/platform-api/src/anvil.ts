import { env } from "./env.ts";

// Anvil e-sign lives entirely in platform-api (hq-x has no e-sign). The
// client is created lazily so the API boots without ANVIL_API_KEY; routes
// return 501 until the key + Etch template mapping are wired (next increment,
// via @anvilco/anvil).
export function anvilConfigured(): boolean {
  return Boolean(env.ANVIL_API_KEY);
}
