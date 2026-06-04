import type { Mockup } from "@engineered-demand/shared";
import { Hono } from "hono";

export const mockupRoutes = new Hono();

// GET /api/v1/proposals/:ref/mockups — direct-mail mockups for a proposal.
//
// hq-x has no mockup/preview API today (Lob's /v1/previews is unwrapped). v1
// returns a typed placeholder set; the real wiring calls Lob via a service
// token (DMAAS pieces) and returns rendered proof URLs.
mockupRoutes.get("/:ref/mockups", (c) => {
  const placeholders: Mockup[] = [
    {
      id: "mock_postcard_1",
      title: "6x9 Postcard — Front",
      pieceType: "postcard",
      status: "proof_ready",
      previewUrl: null,
      thumbnailUrl: null,
    },
    {
      id: "mock_letter_1",
      title: "Personalized Letter",
      pieceType: "letter",
      status: "draft",
      previewUrl: null,
      thumbnailUrl: null,
    },
  ];
  return c.json({ data: placeholders });
});
