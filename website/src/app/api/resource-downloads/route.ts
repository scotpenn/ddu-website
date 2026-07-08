import { NextResponse } from "next/server";
import type { LeadCaptureEnv } from "@/lib/leadCapture";
import {
  buildSubmissionEnvelope,
  deliverSubmission,
  normalizeResourceSignupPayload
} from "@/lib/leadCapture";
import { sendLeadNotification } from "@/lib/emailNotifications";
import { createNotionCrmPage } from "@/lib/notionCrm";

export function getResourceChecklistUrl(env: LeadCaptureEnv = process.env) {
  return (
    env.RESOURCE_CHECKLIST_URL ||
    env.NEXT_PUBLIC_RESOURCE_CHECKLIST_URL ||
    "/resources/smb-digital-marketing-asset-checklist.html"
  );
}

export async function POST(request: Request) {
  const payload = (await request.json()) as Record<string, unknown>;
  const normalized = normalizeResourceSignupPayload(payload);

  if (!normalized.ok) {
    return NextResponse.json(
      { ok: false, error: normalized.error },
      { status: 400 }
    );
  }

  const envelope = buildSubmissionEnvelope({
    recordType: "resource-download",
    source: "ddu-media-resource-download",
    payload: normalized.data
  });
  const delivery = await deliverSubmission(envelope);

  if (delivery.status === "failed") {
    return NextResponse.json(
      { ok: false, error: "Lead delivery failed.", submissionId: envelope.submissionId },
      { status: 502 }
    );
  }

  const crmDelivery = await createNotionCrmPage(envelope);
  const notificationDelivery = await sendLeadNotification(envelope);

  const delivered =
    delivery.status === "delivered" ||
    crmDelivery.status === "delivered" ||
    notificationDelivery.status === "delivered";

  if ((crmDelivery.status === "failed" || notificationDelivery.status === "failed") && !delivered) {
    return NextResponse.json(
      { ok: false, error: "Lead delivery failed.", submissionId: envelope.submissionId },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    submissionId: envelope.submissionId,
    delivery: delivery.status,
    crmDelivery: crmDelivery.status,
    notificationDelivery: notificationDelivery.status,
    downloadUrl: getResourceChecklistUrl()
  });
}
