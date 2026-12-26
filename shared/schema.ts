import { z } from "zod";

const isoUtcSchema = z.iso.datetime({
  error: "must be an ISO 8601 UTC date (e.g. 2026-11-29T23:46:00Z)",
});

const scopeSchema = z.enum(["mexico", "world"])

export const payloadSchema = z.object({
  generatedAt: isoUtcSchema,
  time: isoUtcSchema,
  scope: scopeSchema
});