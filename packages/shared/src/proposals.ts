import { z } from "zod";

// Status values mirror hq-x's proposals table (migrations/proposals.sql).
export const proposalStatusSchema = z.enum([
  "draft",
  "sent",
  "viewed",
  "audience_confirmed",
  "checkout_initiated",
  "paid",
  "expired",
  "cancelled",
]);
export type ProposalStatus = z.infer<typeof proposalStatusSchema>;

// The portal's view of a proposal. Narrowed from hq-x's token-gated
// ProposalPublic to the fields the client portal renders.
export const proposalSchema = z.object({
  ref: z.string(),
  id: z.string(),
  status: proposalStatusSchema,
  prospect_company_name: z.string(),
  prospect_contact_name: z.string().nullable(),
  prospect_contact_email: z.string().nullable(),
  proposed_total_cents: z.number(),
  created_at: z.string(),
});
export type Proposal = z.infer<typeof proposalSchema>;

// Anvil e-sign contract. Lives entirely in platform-api — hq-x has no
// e-sign. These shapes match Anvil's Etch packet + embedded sign URL.
export const signerInputSchema = z.object({
  signerName: z.string().min(1),
  signerEmail: z.string().optional(),
  signerTitle: z.string().optional(),
});
export type SignerInput = z.infer<typeof signerInputSchema>;

export const proposalPacketSchema = z.object({
  etchPacketEid: z.string(),
  documentGroupEid: z.string(),
  signerEid: z.string(),
});
export type ProposalPacket = z.infer<typeof proposalPacketSchema>;

export const signUrlSchema = z.object({ url: z.string() });
export type SignUrl = z.infer<typeof signUrlSchema>;

// Direct-mail mockups (DMAAS). previewUrl is null until a proof renders.
export const mockupPieceTypeSchema = z.enum([
  "postcard",
  "letter",
  "self_mailer",
  "snap_pack",
  "booklet",
]);
export type MockupPieceType = z.infer<typeof mockupPieceTypeSchema>;

export const mockupStatusSchema = z.enum(["draft", "proof_ready", "approved"]);
export type MockupStatus = z.infer<typeof mockupStatusSchema>;

export const mockupSchema = z.object({
  id: z.string(),
  title: z.string(),
  pieceType: mockupPieceTypeSchema,
  status: mockupStatusSchema,
  previewUrl: z.string().nullable(),
  thumbnailUrl: z.string().nullable(),
});
export type Mockup = z.infer<typeof mockupSchema>;

export const errorSchema = z.object({
  error: z.string(),
  detail: z.string().optional(),
});
export type ApiError = z.infer<typeof errorSchema>;

// platform-api wraps successful responses as { data: T }.
export function envelope<T extends z.ZodTypeAny>(schema: T) {
  return z.object({ data: schema });
}
