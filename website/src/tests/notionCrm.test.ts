import { describe, expect, it, vi } from "vitest";
import { buildSubmissionEnvelope } from "@/lib/leadCapture";
import { buildNotionCrmPagePayload, createNotionCrmPage, getNotionCrmConfig } from "@/lib/notionCrm";

const assessmentEnvelope = buildSubmissionEnvelope({
  recordType: "assessment",
  source: "ddu-media-website",
  submittedAt: new Date("2026-07-08T12:00:00.000Z"),
  payload: {
    company: "DDU Test Co",
    industry: "Vancouver / Dental",
    name: "Scot",
    contact: "scot@example.com",
    problem: "Need more stable leads.",
    sourcePage: "/?utm_source=google"
  }
});

describe("Notion CRM integration", () => {
  it("prefers a Notion data source id while keeping database id as a fallback", () => {
    expect(
      getNotionCrmConfig({
        NOTION_API_KEY: "secret",
        NOTION_CRM_DATA_SOURCE_ID: "data-source-id",
        NOTION_CRM_DATABASE_ID: "database-id"
      })
    ).toMatchObject({
      parentType: "data_source_id",
      parentId: "data-source-id",
      notionVersion: "2026-03-11"
    });

    expect(
      getNotionCrmConfig({
        NOTION_API_KEY: "secret",
        NOTION_CRM_DATABASE_ID: "database-id"
      })
    ).toMatchObject({
      parentType: "database_id",
      parentId: "database-id"
    });
  });

  it("builds a CRM page payload with a small stable property schema", () => {
    const payload = buildNotionCrmPagePayload(assessmentEnvelope, {
      token: "secret",
      parentType: "data_source_id",
      parentId: "data-source-id",
      notionVersion: "2026-03-11"
    });

    expect(payload.parent).toEqual({ data_source_id: "data-source-id" });
    expect(payload.properties.Name.title[0].text.content).toContain("DDU Test Co");
    expect(payload.properties.Type.select.name).toBe("Assessment");
    expect(payload.properties.Stage.select.name).toBe("New");
    expect(payload.properties.Email.email).toBe("scot@example.com");
    expect(payload.children?.[0]).toMatchObject({ type: "heading_2" });
  });

  it("posts the CRM page to the Notion pages endpoint", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "page-id" }), { status: 200 }));
    const result = await createNotionCrmPage(
      assessmentEnvelope,
      {
        NOTION_API_KEY: "secret",
        NOTION_CRM_DATA_SOURCE_ID: "data-source-id"
      },
      fetcher
    );

    expect(result.status).toBe("delivered");
    expect(fetcher).toHaveBeenCalledWith(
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
});
