import { describe, expect, it } from "vitest";
import { diyPath, resourceMethodologySections } from "@/content/home";

describe("resources methodology content", () => {
  it("explains the DDU asset-operation methodology with enough depth", () => {
    expect(resourceMethodologySections.length).toBeGreaterThanOrEqual(4);
    expect(resourceMethodologySections.every((section) => section.title && section.body.length > 80)).toBe(true);
  });

  it("gives DIY-minded owners a concrete learning path", () => {
    expect(diyPath.length).toBeGreaterThanOrEqual(4);
    expect(diyPath[0].title).toContain("先检查");
  });
});
