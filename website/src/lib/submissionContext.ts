export type SubmissionContext = {
  sourcePage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

export function getSubmissionContext(href: string, referrer = ""): SubmissionContext {
  const url = new URL(href);

  return stripEmpty({
    sourcePage: `${url.pathname}${url.search}`,
    referrer,
    utmSource: url.searchParams.get("utm_source") || undefined,
    utmMedium: url.searchParams.get("utm_medium") || undefined,
    utmCampaign: url.searchParams.get("utm_campaign") || undefined
  });
}

function stripEmpty<T extends Record<string, string | undefined>>(value: T) {
  return Object.fromEntries(
    Object.entries(value).filter(([, item]) => item && item.trim().length > 0)
  ) as SubmissionContext;
}
