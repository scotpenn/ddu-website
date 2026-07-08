import { describe, expect, it, vi } from "vitest";
import { buildSubmissionEnvelope } from "@/lib/leadCapture";
import {
  buildLeadNotificationEmail,
  getEmailNotificationConfig,
  sendLeadNotification
} from "@/lib/emailNotifications";

const envelope = buildSubmissionEnvelope({
  recordType: "assessment",
  source: "ddu-media-website",
  submittedAt: new Date("2026-07-08T12:00:00.000Z"),
  payload: {
    company: "DDU Test Co",
    industry: "Vancouver / Dental",
    name: "Scot",
    contact: "scot@example.com",
    problem: "Need more stable leads."
  }
});

describe("email notifications", () => {
  it("uses NOTIFY_EMAIL as fallback for DDU_NOTIFY_EMAIL", () => {
    expect(
      getEmailNotificationConfig({
        RESEND_API_KEY: "resend-key",
        RESEND_FROM: "DDU MEDIA <hello@ddumedia.com>",
        NOTIFY_EMAIL: "ops@ddumedia.com"
      })
    ).toMatchObject({
      apiKey: "resend-key",
      from: "DDU MEDIA <hello@ddumedia.com>",
      to: "ops@ddumedia.com"
    });
  });

  it("normalizes a sender name followed by an email address", () => {
    expect(
      getEmailNotificationConfig({
        RESEND_API_KEY: "resend-key",
        RESEND_FROM: "DDU MEDIA hello@ddumedia.com",
        DDU_NOTIFY_EMAIL: "ops@ddumedia.com"
      })
    ).toMatchObject({
      from: "DDU MEDIA <hello@ddumedia.com>"
    });
  });

  it("builds a useful Chinese lead notification email", () => {
    const email = buildLeadNotificationEmail(envelope, {
      apiKey: "resend-key",
      from: "DDU MEDIA <hello@ddumedia.com>",
      to: "ops@ddumedia.com"
    });

    expect(email.subject).toContain("DDU Test Co");
    expect(email.html).toContain("新的官网线索");
    expect(email.html).toContain("Need more stable leads.");
  });

  it("skips delivery when Resend config is missing", async () => {
    await expect(sendLeadNotification(envelope, {})).resolves.toEqual({ status: "skipped" });
  });

  it("posts notification email to Resend when configured", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "email-id" }), { status: 200 }));

    const result = await sendLeadNotification(
      envelope,
      {
        RESEND_API_KEY: "resend-key",
        RESEND_FROM: "DDU MEDIA <hello@ddumedia.com>",
        DDU_NOTIFY_EMAIL: "ops@ddumedia.com"
      },
      fetcher
    );

    expect(result).toEqual({ status: "delivered", messageId: "email-id" });
    expect(fetcher).toHaveBeenCalledWith(
      "https://api.resend.com/emails",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer resend-key",
          "Content-Type": "application/json"
        })
      })
    );
  });
});
