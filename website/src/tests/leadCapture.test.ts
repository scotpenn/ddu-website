import { describe, expect, it } from "vitest";
import {
  buildSubmissionEnvelope,
  getWebhookUrl,
  normalizeAssessmentPayload,
  normalizeNewsletterPayload,
  normalizeResourceSignupPayload
} from "@/lib/leadCapture";

describe("lead capture normalization", () => {
  it("normalizes an assessment payload and removes blank optional fields", () => {
    const result = normalizeAssessmentPayload({
      company: "  DDU Test Co  ",
      industry: " Vancouver / Dental ",
      name: " Scot ",
      contact: " scot@example.com ",
      link: "   ",
      problem: " Need more stable leads. ",
      sourcePage: "/",
      referrer: "https://google.com"
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toEqual({
        company: "DDU Test Co",
        industry: "Vancouver / Dental",
        name: "Scot",
        contact: "scot@example.com",
        problem: "Need more stable leads.",
        sourcePage: "/",
        referrer: "https://google.com"
      });
    }
  });

  it("rejects submissions that fill the hidden website field", () => {
    const result = normalizeNewsletterPayload({
      email: "owner@example.com",
      website: "spam.example"
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe("Spam submission.");
    }
  });

  it("normalizes resource emails and rejects malformed emails", () => {
    const valid = normalizeResourceSignupPayload({
      email: " Owner@Example.COM ",
      company: " Local Service Co ",
      subscribe: "yes"
    });
    const invalid = normalizeResourceSignupPayload({ email: "not-an-email" });

    expect(valid.ok).toBe(true);
    if (valid.ok) {
      expect(valid.data.email).toBe("owner@example.com");
      expect(valid.data.subscribe).toBe(true);
    }
    expect(invalid.ok).toBe(false);
  });
});

describe("lead capture delivery metadata", () => {
  it("builds a webhook envelope with stable source and record type", () => {
    const envelope = buildSubmissionEnvelope({
      recordType: "newsletter",
      source: "ddu-media-newsletter",
      submittedAt: new Date("2026-07-08T12:00:00.000Z"),
      payload: { email: "owner@example.com" }
    });

    expect(envelope.recordType).toBe("newsletter");
    expect(envelope.source).toBe("ddu-media-newsletter");
    expect(envelope.submittedAt).toBe("2026-07-08T12:00:00.000Z");
    expect(envelope.submissionId).toMatch(/^ddu_[a-z0-9]{10,}$/);
  });

  it("resolves specific webhook URLs before falling back to the shared CRM webhook", () => {
    expect(
      getWebhookUrl("assessment", {
        DDU_CRM_WEBHOOK_URL: "https://crm.example/shared",
        DDU_LEAD_WEBHOOK_URL: "https://crm.example/lead"
      })
    ).toBe("https://crm.example/lead");

    expect(
      getWebhookUrl("newsletter", {
        DDU_CRM_WEBHOOK_URL: "https://crm.example/shared"
      })
    ).toBe("https://crm.example/shared");
  });
});
