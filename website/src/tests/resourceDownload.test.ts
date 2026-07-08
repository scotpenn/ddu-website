import { describe, expect, it } from "vitest";
import { getResourceChecklistUrl } from "@/app/api/resource-downloads/route";

describe("resource download URL", () => {
  it("uses configured resource URL first", () => {
    expect(
      getResourceChecklistUrl({
        RESOURCE_CHECKLIST_URL: "https://cdn.example.com/checklist.pdf",
        NEXT_PUBLIC_RESOURCE_CHECKLIST_URL: "/resources/local.html"
      })
    ).toBe("https://cdn.example.com/checklist.pdf");
  });

  it("falls back to the local launch checklist asset", () => {
    expect(getResourceChecklistUrl({})).toBe("/resources/smb-digital-marketing-asset-checklist.html");
  });
});
