import { describe, expect, it } from "vitest";
import { getSubmissionContext } from "@/lib/submissionContext";

describe("getSubmissionContext", () => {
  it("extracts the source page and campaign parameters from the current URL", () => {
    expect(
      getSubmissionContext(
        "https://ddumedia.com/resources?utm_source=google&utm_medium=cpc&utm_campaign=launch",
        "https://google.com/search"
      )
    ).toEqual({
      sourcePage: "/resources?utm_source=google&utm_medium=cpc&utm_campaign=launch",
      referrer: "https://google.com/search",
      utmSource: "google",
      utmMedium: "cpc",
      utmCampaign: "launch"
    });
  });

  it("omits empty attribution fields", () => {
    expect(getSubmissionContext("https://ddumedia.com/blog", "")).toEqual({
      sourcePage: "/blog"
    });
  });
});
