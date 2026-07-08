import type {
  LeadCaptureEnv,
  NormalizedAssessmentPayload,
  NormalizedNewsletterPayload,
  NormalizedResourceSignupPayload,
  SubmissionEnvelope,
  SubmissionRecordType
} from "@/lib/leadCapture";

type NotificationPayload =
  | NormalizedAssessmentPayload
  | NormalizedResourceSignupPayload
  | NormalizedNewsletterPayload;

type Fetcher = typeof fetch;

export type EmailNotificationConfig = {
  apiKey: string;
  from: string;
  to: string;
};

export type EmailNotificationResult =
  | { status: "skipped" }
  | { status: "delivered"; messageId?: string }
  | { status: "failed"; statusCode?: number; error?: string };

export function getEmailNotificationConfig(env: LeadCaptureEnv = process.env): EmailNotificationConfig | undefined {
  const apiKey = clean(env.RESEND_API_KEY);
  const from = normalizeSender(clean(env.RESEND_FROM));
  const to = clean(env.DDU_NOTIFY_EMAIL) || clean(env.NOTIFY_EMAIL);

  if (!apiKey || !from || !to) {
    return undefined;
  }

  return { apiKey, from, to };
}

export function buildLeadNotificationEmail(
  envelope: SubmissionEnvelope<NotificationPayload>,
  config: EmailNotificationConfig
) {
  const payload = envelope.payload;
  const company = "company" in payload ? payload.company : "";
  const email = "email" in payload ? payload.email : "";
  const contact = "contact" in payload ? payload.contact : "";
  const name = "name" in payload ? payload.name : "";
  const industry = "industry" in payload ? payload.industry : "";
  const problem = "problem" in payload ? payload.problem : "";
  const title = company || email || contact || envelope.submissionId;

  return {
    from: config.from,
    to: [config.to],
    subject: `新的官网线索：${title}`,
    html: `
      <h2>新的官网线索</h2>
      <p><strong>类型：</strong>${escapeHtml(typeLabel(envelope.recordType))}</p>
      <p><strong>公司：</strong>${escapeHtml(company || "-")}</p>
      <p><strong>行业：</strong>${escapeHtml(industry || "-")}</p>
      <p><strong>联系人：</strong>${escapeHtml(name || "-")}</p>
      <p><strong>联系方式：</strong>${escapeHtml(contact || email || "-")}</p>
      <p><strong>问题：</strong>${escapeHtml(problem || "-")}</p>
      <p><strong>来源：</strong>${escapeHtml(envelope.source)}</p>
      <p><strong>提交时间：</strong>${escapeHtml(envelope.submittedAt)}</p>
      <p><strong>提交 ID：</strong>${escapeHtml(envelope.submissionId)}</p>
    `
  };
}

export async function sendLeadNotification(
  envelope: SubmissionEnvelope<NotificationPayload>,
  env: LeadCaptureEnv = process.env,
  fetcher: Fetcher = fetch
): Promise<EmailNotificationResult> {
  const config = getEmailNotificationConfig(env);

  if (!config) {
    return { status: "skipped" };
  }

  try {
    const response = await fetcher("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(buildLeadNotificationEmail(envelope, config))
    });

    if (!response.ok) {
      return { status: "failed", statusCode: response.status };
    }

    const body = await response.json().catch(() => ({}));
    return typeof body.id === "string"
      ? { status: "delivered", messageId: body.id }
      : { status: "delivered" };
  } catch (error) {
    return {
      status: "failed",
      error: error instanceof Error ? error.message : "Unknown email notification error."
    };
  }
}

function typeLabel(recordType: SubmissionRecordType) {
  const labels: Record<SubmissionRecordType, string> = {
    assessment: "初步评估",
    "resource-download": "资料下载",
    newsletter: "轻订阅"
  };

  return labels[recordType];
}

function clean(value: string | undefined) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeSender(value: string) {
  const unquoted = value.replace(/^["']|["']$/g, "").trim();

  if (!unquoted) {
    return "";
  }

  if (/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(unquoted)) {
    return unquoted;
  }

  if (/^.+\s<[^<>@\s]+@[^<>@\s]+\.[^<>@\s]+>$/.test(unquoted)) {
    return unquoted;
  }

  const nameEmailMatch = unquoted.match(/^(.+?)\s+([^\s<>@]+@[^\s<>@]+\.[^\s<>@]+)$/);
  if (nameEmailMatch) {
    return `${nameEmailMatch[1].trim()} <${nameEmailMatch[2]}>`;
  }

  return unquoted;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
