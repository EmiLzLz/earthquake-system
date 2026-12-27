import { z } from "zod";

const isoUtcSchema = z.iso.datetime({
  error: "must be an ISO 8601 UTC date (e.g. 2026-11-29T23:46:00Z)",
});

const latitudeSchema = z.number().min(-90).max(90);
const longitudeSchema = z.number().min(-180).max(180);

const scopeSchema = z.enum(["mexico", "world"]);

export const payloadSchema = z.object({
  generatedAt: isoUtcSchema,
  time: isoUtcSchema,
  scope: scopeSchema,
  latitude: latitudeSchema,
  longitude: longitudeSchema,
});
