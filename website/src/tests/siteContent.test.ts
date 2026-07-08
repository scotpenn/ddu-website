import { describe, expect, it } from "vitest";
import { aboutDdu, homepageFaqs, resourceFaqGroups } from "@/content/home";

describe("site content completeness", () => {
  it("includes the required about DDU homepage content", () => {
    expect(aboutDdu.title).toContain("DDU MEDIA");
    expect(aboutDdu.body.length).toBeGreaterThan(80);
  });

  it("includes lightweight homepage FAQs", () => {
    expect(homepageFaqs.length).toBeGreaterThanOrEqual(3);
    expect(homepageFaqs.every((faq) => faq.question && faq.answer)).toBe(true);
  });

  it("includes deeper Resources FAQ groups", () => {
    expect(resourceFaqGroups.length).toBeGreaterThanOrEqual(3);
    expect(resourceFaqGroups.every((group) => group.items.length >= 2)).toBe(true);
  });
});
