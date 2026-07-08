# DDU MEDIA Website Launch Checklist

## Required Before Launch

- [ ] `npm test` passes.
- [ ] `npm run typecheck` passes.
- [ ] `npm run build` passes.
- [ ] `npm run start -- --hostname 127.0.0.1 --port 3001` serves the built site.
- [ ] `npm run smoke:local` passes against the local production preview.
- [ ] Submit one real assessment form and confirm it appears in Notion `Website Leads 官网线索`.
- [ ] Submit one resource download form and confirm it appears in Notion.
- [ ] Submit one newsletter form and confirm it appears in Notion.
- [ ] Confirm Resend sends internal notification to `DDU_NOTIFY_EMAIL` or `NOTIFY_EMAIL`.
- [ ] Until Resend is fixed, monitor Notion `Website Leads 官网线索` directly for new website leads.
- [ ] Confirm Chatwoot bubble is visible on desktop and mobile, and does not auto-open a chat panel.
- [ ] Confirm `/resources/smb-digital-marketing-asset-checklist.html` opens.
- [ ] Check homepage, Resources, Blog, Privacy, and Terms on a mobile viewport.
- [ ] Confirm Vercel production env vars match `.env.example`.
- [ ] Confirm domain, SSL, sitemap, and robots are accessible in production.

## Keep Out Of First Launch

- English version.
- Public calendar scheduling.
- Customer dashboard.
- Budget management dashboard.
- Full CMS migration.
- Ad platform API aggregation.
