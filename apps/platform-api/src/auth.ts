import type { MiddlewareHandler } from "hono";

// AUTH SEAM.
//
// v1 is token-gated: the proposal `ref` (hq-x public_token) is the capability
// credential, so portal routes are public and this middleware is a
// pass-through. The signed-in fast-follow ("hq-x issues auth") drops in here:
// verify hq-x's Supabase JWT via JWKS (jose.createRemoteJWKSet), require
// role=client, then call hq-x with HQ_X_SERVICE_TOKEN for client-scoped reads.
// Isolating the seam means route handlers don't change when login lands.
export const requireClient: MiddlewareHandler = async (_c, next) => {
  await next();
};
