import type { Mockup } from "@engineered-demand/shared";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMockups } from "../lib/api.ts";

export function Mockups() {
  const { ref = "" } = useParams();
  const [mockups, setMockups] = useState<Mockup[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getMockups(ref)
      .then((m) => {
        if (active) setMockups(m);
      })
      .catch((e: unknown) => {
        if (active) setError(String(e));
      });
    return () => {
      active = false;
    };
  }, [ref]);

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-6 py-16">
      <Link
        to={`/proposal/${ref}`}
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Proposal
      </Link>
      <h1 className="text-3xl">Direct-mail mockups</h1>
      {error && (
        <p className="rounded border border-destructive/40 bg-destructive/10 p-4 text-sm">
          Could not load mockups. The API may be offline.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {mockups.map((m) => (
          <div
            key={m.id}
            className="flex flex-col gap-3 rounded border border-border bg-card p-4"
          >
            <div className="flex aspect-[3/2] items-center justify-center rounded border border-dashed border-border bg-background text-xs text-muted-foreground">
              {m.previewUrl ? (
                <img
                  src={m.previewUrl}
                  alt={m.title}
                  className="h-full w-full rounded object-cover"
                />
              ) : (
                "proof preview pending"
              )}
            </div>
            <div className="flex items-center justify-between">
              <span>{m.title}</span>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {m.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
