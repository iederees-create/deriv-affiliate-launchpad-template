import { describe, expect, it } from "vitest";
import { isStarterGuideEmail, starterGuideMailto } from "./starterGuide";

describe("starter guide email capture", () => {
  it("accepts a simple email and rejects junk", () => {
    expect(isStarterGuideEmail("reader@example.com")).toBe(true);
    expect(isStarterGuideEmail("not-an-email")).toBe(false);
  });

  it("opens a mailto to Iederees with only the visitor email", () => {
    const href = starterGuideMailto("reader@example.com");
    expect(href.startsWith("mailto:iedereesfrancis@gmail.com?")).toBe(true);
    expect(href).toContain(encodeURIComponent("reader@example.com"));
    expect(href).not.toMatch(/phone|password|deriv.?id/i);
  });
});
