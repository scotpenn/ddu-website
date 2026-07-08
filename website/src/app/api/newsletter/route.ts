import { NextResponse } from "next/server";
import {
  buildSubmissionEnvelope,
  deliverSubmission,
  normalizeNewsletterPayload
} from "@/lib/leadCapture";
import { sendLeadNotification } from "@/lib/emailNotifications";
import { createNotionCrmPage } from "@/lib/notionCrm";

export async function POST(request: Request) {
  const payload = (await request.json()) as Record<string, unknown>;
  const normalized = normalizeNewsletterPayload(payload);

  if (!normalized.ok) {
    return NextResponse.json(
      { ok: false, error: normalized.error },
      { status: 400 }
    );
  }

  const envelope = buildSubmissionEnvelope({
    recordType: "newsletter",
    source: "ddu-media-newsletter",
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
    notificationDelivery: notificationDelivery.status
  });
}
