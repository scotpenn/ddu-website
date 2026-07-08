import { describe, expect, it } from "vitest";
import { metadata } from "@/app/layout";

describe("launch SEO metadata", () => {
  it("uses the DDU logo as icon and share image for launch", () => {
    expect(metadata.icons).toMatchObject({
      icon: "/ddu-logo.png",
      apple: "/ddu-logo.png"
    });
    expect(metadata.openGraph?.images).toEqual([
      {
        url: "/ddu-logo.png",
        width: 1200,
        height: 630,
        alt: "DDU MEDIA"
      }
    ]);
  });
});
