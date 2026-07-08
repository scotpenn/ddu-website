import { afterEach, describe, expect, it, vi } from "vitest";
import { POST as postLead } from "@/app/api/leads/route";
import { POST as postResourceDownload } from "@/app/api/resource-downloads/route";
import { POST as postNewsletter } from "@/app/api/newsletter/route";

function jsonRequest(payload: Record<string, unknown>) {
  return new Request("https://ddumedia.com/api/test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.DDU_LEAD_WEBHOOK_URL;
  delete process.env.DDU_RESOURCE_WEBHOOK_URL;
  delete process.env.DDU_NEWSLETTER_WEBHOOK_URL;
  delete process.env.DDU_CRM_WEBHOOK_URL;
  delete process.env.LEAD_WEBHOOK_URL;
  delete process.env.RESOURCE_WEBHOOK_URL;
  delete process.env.NEWSLETTER_WEBHOOK_URL;
  delete process.env.RESOURCE_CHECKLIST_URL;
  delete process.env.NOTION_API_KEY;
  delete process.env.NOTION_TOKEN;
  delete process.env.NOTION_CRM_DATA_SOURCE_ID;
  delete process.env.NOTION_CRM_DATABASE_ID;
  delete process.env.NOTION_VERSION;
  delete process.env.RESEND_API_KEY;
  delete process.env.RESEND_FROM;
  delete process.env.DDU_NOTIFY_EMAIL;
  delete process.env.NOTIFY_EMAIL;
});

describe("lead capture API routes", () => {
  it("accepts lightweight newsletter subscriptions without a webhook in local mode", async () => {
    const response = await postNewsletter(jsonRequest({ email: "Owner@Example.com" }));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.delivery).toBe("skipped");
    expect(body.submissionId).toMatch(/^ddu_/);
  });

  it("returns the configured resource download URL after a valid resource signup", async () => {
    process.env.RESOURCE_CHECKLIST_URL = "https://cdn.example.com/checklist.pdf";

    const response = await postResourceDownload(jsonRequest({ email: "owner@example.com" }));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.downloadUrl).toBe("https://cdn.example.com/checklist.pdf");
  });

  it("does not report success when a configured assessment webhook fails", async () => {
    process.env.DDU_LEAD_WEBHOOK_URL = "https://crm.example/lead";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("bad gateway", { status: 502 })));

    const response = await postLead(
      jsonRequest({
        company: "DDU Test Co",
        industry: "Vancouver / Dental",
        name: "Scot",
        contact: "scot@example.com"
      })
    );
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.ok).toBe(false);
    expect(body.error).toBe("Lead delivery failed.");
  });

  it("writes assessment submissions to Notion CRM when configured", async () => {
    process.env.NOTION_API_KEY = "secret";
    process.env.NOTION_CRM_DATA_SOURCE_ID = "data-source-id";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "page-id" }), { status: 200 })));

    const response = await postLead(
      jsonRequest({
        company: "DDU Test Co",
        industry: "Vancouver / Dental",
        name: "Scot",
        contact: "scot@example.com"
      })
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.delivery).toBe("skipped");
    expect(body.crmDelivery).toBe("delivered");
    expect(fetch).toHaveBeenCalledWith(
      "https://api.notion.com/v1/pages",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer secret",
          "Notion-Version": "2026-03-11"
        })
      })
    );
  });

  it("sends an internal notification when Resend is configured", async () => {
    process.env.RESEND_API_KEY = "resend-key";
    process.env.RESEND_FROM = "DDU MEDIA <hello@ddumedia.com>";
    process.env.DDU_NOTIFY_EMAIL = "ops@ddumedia.com";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "email-id" }), { status: 200 })));

    const response = await postNewsletter(jsonRequest({ email: "owner@example.com" }));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.notificationDelivery).toBe("delivered");
  });
});
