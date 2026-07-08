export type SubmissionRecordType = "assessment" | "resource-download" | "newsletter";

type UnknownPayload = Record<string, unknown>;

export type NormalizedAssessmentPayload = {
  company: string;
  industry: string;
  name: string;
  contact: string;
  link?: string;
  problem?: string;
  sourcePage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

export type NormalizedResourceSignupPayload = {
  email: string;
  company?: string;
  industry?: string;
  subscribe: boolean;
  sourcePage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

export type NormalizedNewsletterPayload = {
  email: string;
  sourcePage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

export type NormalizeResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type SubmissionEnvelope<T extends UnknownPayload> = {
  submissionId: string;
  recordType: SubmissionRecordType;
  source: string;
  submittedAt: string;
  payload: T;
};

export type DeliveryResult =
  | { status: "skipped" }
  | { status: "delivered"; statusCode: number }
  | { status: "failed"; statusCode?: number };

export type BuildSubmissionEnvelopeInput<T extends UnknownPayload> = {
  recordType: SubmissionRecordType;
  source: string;
  submittedAt?: Date;
  payload: T;
};

export type LeadCaptureEnv = Partial<Record<string, string | undefined>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(value: unknown) {
  const trimmed = text(value);
  return trimmed.length > 0 ? trimmed : undefined;
}

function normalizeEmail(value: unknown) {
  return text(value).toLowerCase();
}

function isEmail(value: string) {
  return emailPattern.test(value);
}

function isSpam(payload: UnknownPayload) {
  return text(payload.website).length > 0;
}

function boolFromCheckbox(value: unknown) {
  return value === true || value === "true" || value === "yes" || value === "on";
}

function metadata(payload: UnknownPayload) {
  return stripUndefined({
    sourcePage: optionalText(payload.sourcePage),
    referrer: optionalText(payload.referrer),
    utmSource: optionalText(payload.utmSource),
    utmMedium: optionalText(payload.utmMedium),
    utmCampaign: optionalText(payload.utmCampaign)
  });
}

function stripUndefined<T extends UnknownPayload>(payload: T) {
  return Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined)
  ) as T;
}

function requiredFields(fields: Record<string, string>) {
  return Object.entries(fields)
    .filter(([, value]) => value.length === 0)
    .map(([key]) => key);
}

export function normalizeAssessmentPayload(payload: UnknownPayload): NormalizeResult<NormalizedAssessmentPayload> {
  if (isSpam(payload)) {
    return { ok: false, error: "Spam submission." };
  }

  const required = {
    company: text(payload.company),
    industry: text(payload.industry),
    name: text(payload.name),
    contact: text(payload.contact)
  };
  const missing = requiredFields(required);

  if (missing.length > 0) {
    return { ok: false, error: `Missing required fields: ${missing.join(", ")}.` };
  }

  return {
    ok: true,
    data: stripUndefined({
      ...required,
      link: optionalText(payload.link),
      problem: optionalText(payload.problem),
      ...metadata(payload)
    })
  };
}

export function normalizeResourceSignupPayload(
  payload: UnknownPayload
): NormalizeResult<NormalizedResourceSignupPayload> {
  if (isSpam(payload)) {
    return { ok: false, error: "Spam submission." };
  }

  const email = normalizeEmail(payload.email);

  if (!isEmail(email)) {
    return { ok: false, error: "A valid email is required." };
  }

  return {
    ok: true,
    data: stripUndefined({
      email,
      company: optionalText(payload.company),
      industry: optionalText(payload.industry),
      subscribe: boolFromCheckbox(payload.subscribe),
      ...metadata(payload)
    })
  };
}

export function normalizeNewsletterPayload(payload: UnknownPayload): NormalizeResult<NormalizedNewsletterPayload> {
  if (isSpam(payload)) {
    return { ok: false, error: "Spam submission." };
  }

  const email = normalizeEmail(payload.email);

  if (!isEmail(email)) {
    return { ok: false, error: "A valid email is required." };
  }

  return {
    ok: true,
    data: stripUndefined({
      email,
      ...metadata(payload)
    })
  };
}

export function buildSubmissionEnvelope<T extends UnknownPayload>({
  recordType,
  source,
  submittedAt = new Date(),
  payload
}: BuildSubmissionEnvelopeInput<T>): SubmissionEnvelope<T> {
  return {
    submissionId: createSubmissionId(),
    recordType,
    source,
    submittedAt: submittedAt.toISOString(),
    payload
  };
}

export function getWebhookUrl(recordType: SubmissionRecordType, env: LeadCaptureEnv = process.env) {
  const modernKeyByType: Record<SubmissionRecordType, string> = {
    assessment: "DDU_LEAD_WEBHOOK_URL",
    "resource-download": "DDU_RESOURCE_WEBHOOK_URL",
    newsletter: "DDU_NEWSLETTER_WEBHOOK_URL"
  };
  const legacyKeyByType: Record<SubmissionRecordType, string> = {
    assessment: "LEAD_WEBHOOK_URL",
    "resource-download": "RESOURCE_WEBHOOK_URL",
    newsletter: "NEWSLETTER_WEBHOOK_URL"
  };

  return (
    env[modernKeyByType[recordType]] ||
    env[legacyKeyByType[recordType]] ||
    env.DDU_CRM_WEBHOOK_URL ||
    undefined
  );
}

export async function deliverSubmission<T extends UnknownPayload>(
  envelope: SubmissionEnvelope<T>,
  env: LeadCaptureEnv = process.env
): Promise<DeliveryResult> {
  const webhookUrl = getWebhookUrl(envelope.recordType, env);

  if (!webhookUrl) {
    return { status: "skipped" };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(envelope)
    });

    if (!response.ok) {
      return { status: "failed", statusCode: response.status };
    }

    return { status: "delivered", statusCode: response.status };
  } catch {
    return { status: "failed" };
  }
}

function createSubmissionId() {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().replaceAll("-", "")
      : Math.random().toString(36).slice(2);

  return `ddu_${random.slice(0, 18)}`;
}
