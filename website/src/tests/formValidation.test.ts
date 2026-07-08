import { describe, expect, it } from "vitest";
import { isValidLeadPayload, isValidResourceSignupPayload } from "@/lib/formValidation";

describe("isValidLeadPayload", () => {
  it("accepts a complete assessment request", () => {
    expect(
      isValidLeadPayload({
        company: "DDU Test Co",
        industry: "Vancouver / Dental",
        name: "Scot",
        contact: "scot@example.com",
        link: "https://example.com",
        problem: "Need more stable leads."
      })
    ).toBe(true);
  });

  it("rejects an assessment request missing required contact fields", () => {
    expect(
      isValidLeadPayload({
        company: "DDU Test Co",
        industry: "Vancouver / Dental",
        name: "",
        contact: " "
      })
    ).toBe(false);
  });
});

describe("isValidResourceSignupPayload", () => {
  it("accepts an email-only resource download request", () => {
    expect(isValidResourceSignupPayload({ email: "owner@example.com" })).toBe(true);
  });

  it("rejects a resource download request without a usable email", () => {
    expect(isValidResourceSignupPayload({ email: "   " })).toBe(false);
  });

  it("rejects a malformed resource email", () => {
    expect(isValidResourceSignupPayload({ email: "not-an-email" })).toBe(false);
  });
});
