import type { Proposal as ProposalT } from "@engineered-demand/shared";
import { FileSignature } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProposal } from "../lib/api.ts";

function formatUsd(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function Proposal() {
  const { ref = "" } = useParams();
  const [proposal, setProposal] = useState<ProposalT | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getProposal(ref)
      .then((p) => {
        if (active) setProposal(p);
      })
      .catch((e: unknown) => {
        if (active) setError(String(e));
      });
    return () => {
      active = false;
    };
  }, [ref]);

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-6 py-16">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
        ← Portal
      </Link>
      <h1 className="text-3xl">Proposal</h1>

      {error && (
        <p className="rounded border border-destructive/40 bg-destructive/10 p-4 text-sm">
          Could not load proposal <code>{ref}</code>. The API may be offline or
          the link invalid.
        </p>
      )}

      {proposal && (
        <div className="flex flex-col gap-4 rounded border border-border bg-card p-6">
          <div className="flex items-baseline justify-between">
            <span className="text-lg">{proposal.prospect_company_name}</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {proposal.status}
            </span>
          </div>
          <div className="text-3xl text-primary">
            {formatUsd(proposal.proposed_total_cents)}
          </div>
          <button
            type="button"
            className="mt-2 flex items-center justify-center gap-2 rounded bg-primary px-4 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <FileSignature className="size-4" />
            Sign proposal
          </button>
          <Link
            to={`/proposal/${ref}/mockups`}
            className="text-center text-sm text-muted-foreground hover:text-foreground"
          >
            View direct-mail mockups →
          </Link>
          <p className="text-xs text-muted-foreground">
            Embedded Anvil signing wires in here (platform-api /packet →
            /sign-url).
          </p>
        </div>
      )}

      {!proposal && !error && <p className="text-muted-foreground">Loading…</p>}
    </div>
  );
}
