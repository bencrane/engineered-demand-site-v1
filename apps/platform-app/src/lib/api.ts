import type { Mockup, Proposal } from "@engineered-demand/shared";

export const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`${path} failed: ${res.status}`);
  const json = (await res.json()) as { data: T };
  return json.data;
}

export function getProposal(ref: string): Promise<Proposal> {
  return getJson<Proposal>(`/api/v1/proposals/${encodeURIComponent(ref)}`);
}

export function getMockups(ref: string): Promise<Mockup[]> {
  return getJson<Mockup[]>(`/api/v1/proposals/${encodeURIComponent(ref)}/mockups`);
}
