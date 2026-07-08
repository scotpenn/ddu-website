import { describe, expect, it } from "vitest";
import { posts } from "@/content/home";

describe("blog content", () => {
  it("has real body sections for every seed post", () => {
    expect(posts.length).toBeGreaterThanOrEqual(3);
    for (const post of posts) {
      expect(post.body.length).toBeGreaterThanOrEqual(4);
      expect(post.body.join("\n")).not.toContain("正式内容阶段扩写");
    }
  });

  it("keeps blog posts dated and categorized for SEO and editorial planning", () => {
    for (const post of posts) {
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.category.length).toBeGreaterThan(1);
    }
  });
});
