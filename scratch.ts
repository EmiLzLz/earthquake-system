import { payloadSchema } from "./shared/schema";

// Case 1:
const validResult = payloadSchema.safeParse({
  generatedAt: "2026-11-29T23:55:00Z",
  time: new Date().toISOString(),
  scope: "mexico"
});

if (validResult.success) {
  console.log("✅ OK:", validResult.data);
} else {
  console.error("❌ Error:", validResult.error.format());
}

// Case 2
const invalidResult = payloadSchema.safeParse({
  generatedAt: "2026-11-29T17:55:00-06:00",
  time: "2026-11-29",
});

if (!invalidResult.success) {
  console.log("❌ Errors: ", invalidResult.error.issues);
}

// Case: Invalid scope
const invalidScope = payloadSchema.safeParse({
  generatedAt: "2026-11-29T23:55:00Z",
  time: new Date().toISOString(),
  scope: "Mexico",
});

if (!invalidScope.success) {
  console.log("ERROR WITH SCOPE: ", invalidScope.error.issues);
}
