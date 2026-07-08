import {
  normalizeAssessmentPayload,
  normalizeResourceSignupPayload
} from "@/lib/leadCapture";

export type LeadPayload = {
  company?: unknown;
  industry?: unknown;
  name?: unknown;
  contact?: unknown;
  link?: unknown;
  problem?: unknown;
};

export type ResourceSignupPayload = {
  email?: unknown;
  company?: unknown;
  industry?: unknown;
  subscribe?: unknown;
};

export function isValidLeadPayload(payload: LeadPayload) {
  return normalizeAssessmentPayload(payload as Record<string, unknown>).ok;
}

export function isValidResourceSignupPayload(payload: ResourceSignupPayload) {
  return normalizeResourceSignupPayload(payload as Record<string, unknown>).ok;
}
