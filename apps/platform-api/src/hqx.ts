import type { Proposal } from "@engineered-demand/shared";
import { env } from "./env.ts";

function base(): string {
  return env.HQX_API_BASE_URL.replace(/\/+$/, "");
}

// Proxies hq-x's token-gated public proposal endpoint and maps the upstream
// ProposalPublic envelope to the portal's narrowed Proposal view. Returns
// null on 404 so callers can answer with a clean not_found.
export async function fetchProposalByToken(token: string): Promise<Proposal | null> {
  const res = await fetch(
    `${base()}/api/v1/proposals/by-token/${encodeURIComponent(token)}`,
    { headers: { "Content-Type": "application/json" } },
  );
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`hq-x proposal ${token} failed: ${res.status} ${await res.text()}`);
  }
  const p = (await res.json()) as Record<string, unknown>;
  return {
    ref: String(p.public_token ?? token),
    id: String(p.id ?? ""),
    status: (p.status as Proposal["status"]) ?? "sent",
    prospect_company_name: String(p.prospect_company_name ?? ""),
    prospect_contact_name: (p.prospect_contact_name as string | null) ?? null,
    prospect_contact_email: (p.prospect_contact_email as string | null) ?? null,
    proposed_total_cents: Number(p.proposed_total_cents ?? 0),
    created_at: String(p.created_at ?? ""),
  };
}
