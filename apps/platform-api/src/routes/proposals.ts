import { signerInputSchema } from "@engineered-demand/shared";
import { Hono } from "hono";
import { anvilConfigured } from "../anvil.ts";
import { fetchProposalByToken } from "../hqx.ts";

export const proposalRoutes = new Hono();

// GET /api/v1/proposals/:ref — proxy hq-x's token-gated proposal.
proposalRoutes.get("/:ref", async (c) => {
  const ref = c.req.param("ref");
  try {
    const proposal = await fetchProposalByToken(ref);
    if (!proposal) return c.json({ error: "not_found" }, 404);
    return c.json({ data: proposal });
  } catch {
    return c.json({ error: "upstream_unreachable" }, 502);
  }
});

// POST /api/v1/proposals/:ref/packet — create an Anvil Etch packet.
proposalRoutes.post("/:ref/packet", async (c) => {
  if (!anvilConfigured()) return c.json({ error: "esign_not_configured" }, 501);
  const body = await c.req.json().catch(() => ({}));
  const parsed = signerInputSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: "invalid_signer", detail: parsed.error.issues[0]?.message }, 400);
  }
  // TODO(anvil): build the Etch packet from the proposal and return its eids.
  return c.json({ error: "not_implemented", detail: "Anvil packet wiring pending" }, 501);
});

// POST /api/v1/proposals/:ref/sign-url — embedded signing URL for a signer.
proposalRoutes.post("/:ref/sign-url", async (c) => {
  if (!anvilConfigured()) return c.json({ error: "esign_not_configured" }, 501);
  // TODO(anvil): generateEtchSignUrl for the signerEid.
  return c.json({ error: "not_implemented", detail: "Anvil sign-url wiring pending" }, 501);
});
