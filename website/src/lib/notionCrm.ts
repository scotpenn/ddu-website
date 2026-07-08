import type {
  LeadCaptureEnv,
  NormalizedAssessmentPayload,
  NormalizedNewsletterPayload,
  NormalizedResourceSignupPayload,
  SubmissionEnvelope,
  SubmissionRecordType
} from "@/lib/leadCapture";

type CrmPayload =
  | NormalizedAssessmentPayload
  | NormalizedResourceSignupPayload
  | NormalizedNewsletterPayload;

type Fetcher = typeof fetch;

export type NotionCrmParentType = "data_source_id" | "database_id";

export type NotionCrmConfig = {
  token: string;
  parentType: NotionCrmParentType;
  parentId: string;
  notionVersion: string;
};

export type NotionCrmDeliveryResult =
  | { status: "skipped" }
  | { status: "delivered"; pageId?: string }
  | { status: "failed"; statusCode?: number; error?: string };

type RichTextProperty = {
  rich_text: Array<{ text: { content: string } }>;
};

type NotionCrmPageProperties = {
  Name: { title: Array<{ text: { content: string } }> };
  Type: { select: { name: string } };
  Stage: { select: { name: string } };
  SubmittedAt: { date: { start: string } };
  Source: RichTextProperty;
  Company?: RichTextProperty;
  Industry?: RichTextProperty;
  ContactName?: RichTextProperty;
  Email: { email: string | null };
  Contact?: RichTextProperty;
  Link?: { url: string };
};

export type NotionCrmPagePayload = {
  parent:
    | { data_source_id: string }
    | { database_id: string };
  properties: NotionCrmPageProperties;
  children?: Array<Record<string, unknown>>;
};

const defaultNotionVersion = "2026-03-11";
const notionPagesEndpoint = "https://api.notion.com/v1/pages";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getNotionCrmConfig(env: LeadCaptureEnv = process.env): NotionCrmConfig | undefined {
  const token = env.NOTION_API_KEY || env.NOTION_TOKEN;
  const dataSourceId = cleanText(env.NOTION_CRM_DATA_SOURCE_ID);
  const databaseId = cleanText(env.NOTION_CRM_DATABASE_ID);
  const notionVersion = cleanText(env.NOTION_VERSION) || defaultNotionVersion;

  if (!token) {
    return undefined;
  }

  if (dataSourceId) {
    return {
      token,
      parentType: "data_source_id",
      parentId: dataSourceId,
      notionVersion
    };
  }

  if (databaseId) {
    return {
      token,
      parentType: "database_id",
      parentId: databaseId,
      notionVersion
    };
  }

  return undefined;
}

export function buildNotionCrmPagePayload(
  envelope: SubmissionEnvelope<CrmPayload>,
  config: NotionCrmConfig
): NotionCrmPagePayload {
  const payload = envelope.payload;
  const title = buildTitle(envelope);
  const email = getEmail(payload);
  const company = "company" in payload ? payload.company : undefined;
  const industry = "industry" in payload ? payload.industry : undefined;
  const contactName = "name" in payload ? payload.name : undefined;
  const contact = "contact" in payload ? payload.contact : undefined;
  const link = "link" in payload ? payload.link : undefined;

  return stripUndefined({
    parent:
      config.parentType === "data_source_id"
        ? { data_source_id: config.parentId }
        : { database_id: config.parentId },
    properties: stripUndefined({
      Name: titleProperty(title),
      Type: { select: { name: typeLabel(envelope.recordType) } },
      Stage: { select: { name: "New" } },
      SubmittedAt: { date: { start: envelope.submittedAt } },
      Source: richTextProperty(envelope.source),
      Company: company ? richTextProperty(company) : undefined,
      Industry: industry ? richTextProperty(industry) : undefined,
      ContactName: contactName ? richTextProperty(contactName) : undefined,
      Email: { email: email ?? null },
      Contact: contact ? richTextProperty(contact) : undefined,
      Link: link ? { url: link } : undefined
    }),
    children: buildChildren(envelope)
  });
}

export async function createNotionCrmPage(
  envelope: SubmissionEnvelope<CrmPayload>,
  env: LeadCaptureEnv = process.env,
  fetcher: Fetcher = fetch
): Promise<NotionCrmDeliveryResult> {
  const config = getNotionCrmConfig(env);

  if (!config) {
    return { status: "skipped" };
  }

  try {
    const response = await fetcher(notionPagesEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
        "Notion-Version": config.notionVersion
      },
      body: JSON.stringify(buildNotionCrmPagePayload(envelope, config))
    });

    if (!response.ok) {
      return { status: "failed", statusCode: response.status };
    }

    const body = await response.json().catch(() => ({}));
    const pageId = typeof body.id === "string" ? body.id : undefined;
    return pageId ? { status: "delivered", pageId } : { status: "delivered" };
  } catch (error) {
    return {
      status: "failed",
      error: error instanceof Error ? error.message : "Unknown Notion delivery error."
    };
  }
}

function buildTitle(envelope: SubmissionEnvelope<CrmPayload>) {
  const payload = envelope.payload;

  if ("company" in payload && payload.company) {
    return `${payload.company} - ${typeLabel(envelope.recordType)}`;
  }

  return `${getEmail(payload) || envelope.submissionId} - ${typeLabel(envelope.recordType)}`;
}

function buildChildren(envelope: SubmissionEnvelope<CrmPayload>) {
  const payload = envelope.payload;
  const summaryLines = [
    ["提交类型", typeLabel(envelope.recordType)],
    ["提交来源", envelope.source],
    ["提交时间", envelope.submittedAt],
    ["公司", "company" in payload ? payload.company : undefined],
    ["行业", "industry" in payload ? payload.industry : undefined],
    ["联系人", "name" in payload ? payload.name : undefined],
    ["联系方式", "contact" in payload ? payload.contact : undefined],
    ["网站或社媒", "link" in payload ? payload.link : undefined],
    ["问题", "problem" in payload ? payload.problem : undefined],
    ["来源页面", "sourcePage" in payload ? payload.sourcePage : undefined],
    ["Referrer", "referrer" in payload ? payload.referrer : undefined],
    ["UTM Source", "utmSource" in payload ? payload.utmSource : undefined],
    ["UTM Medium", "utmMedium" in payload ? payload.utmMedium : undefined],
    ["UTM Campaign", "utmCampaign" in payload ? payload.utmCampaign : undefined]
  ]
    .filter(([, value]) => typeof value === "string" && value.length > 0)
    .map(([label, value]) => `${label}: ${value}`);

  return [
    {
      object: "block",
      type: "heading_2",
      heading_2: {
        rich_text: [{ type: "text", text: { content: "提交摘要" } }]
      }
    },
    {
      object: "block",
      type: "paragraph",
      paragraph: {
        rich_text: [
          {
            type: "text",
            text: {
              content: summaryLines.join("\n")
            }
          }
        ]
      }
    }
  ];
}

function typeLabel(recordType: SubmissionRecordType) {
  const labels: Record<SubmissionRecordType, string> = {
    assessment: "Assessment",
    "resource-download": "Resource Download",
    newsletter: "Newsletter"
  };

  return labels[recordType];
}

function getEmail(payload: CrmPayload) {
  if ("email" in payload && payload.email) {
    return payload.email;
  }

  if ("contact" in payload && emailPattern.test(payload.contact)) {
    return payload.contact;
  }

  return undefined;
}

function titleProperty(content: string) {
  return { title: [{ text: { content } }] };
}

function richTextProperty(content: string) {
  return { rich_text: [{ text: { content } }] };
}

function cleanText(value: string | undefined) {
  return typeof value === "string" ? value.trim() : "";
}

function stripUndefined<T extends Record<string, unknown>>(value: T) {
  return Object.fromEntries(
    Object.entries(value).filter(([, item]) => item !== undefined)
  ) as T;
}
