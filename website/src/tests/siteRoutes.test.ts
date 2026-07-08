import { describe, expect, it } from "vitest";
import { assessmentHref } from "@/lib/siteRoutes";

describe("site routes", () => {
  it("uses a homepage-qualified assessment anchor for cross-page CTAs", () => {
    expect(assessmentHref).toBe("/#assessment");
  });
});
