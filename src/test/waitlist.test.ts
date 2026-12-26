import { describe, expect, it } from "vitest";

import { waitlistEmailSchema } from "@/lib/waitlist";

describe("waitlist email", () => {
  it("accepts a valid email and stores it trimmed and lowercase", () => {
    expect(waitlistEmailSchema.parse("  Selina@Example.com ")).toBe("selina@example.com");
  });

  it("rejects empty and malformed emails", () => {
    expect(waitlistEmailSchema.safeParse("").success).toBe(false);
    expect(waitlistEmailSchema.safeParse("not-an-email").success).toBe(false);
    expect(waitlistEmailSchema.safeParse(`${"a".repeat(250)}@example.com`).success).toBe(false);
  });
});
