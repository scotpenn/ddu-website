# DDU MEDIA Website Launch Completion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Finish the current DDU MEDIA Chinese website MVP into a launchable lead-generation site with working notifications, a real downloadable resource, real blog/resource content, deployment readiness, and explicit QA.

**Architecture:** Keep the existing Next.js App Router project in `website/`. Do not rebuild the site. Add small focused modules for delivery, content, and launch checks; preserve the current Chinese-first positioning and keep future English/CMS/customer-dashboard work out of this launch pass.

**Tech Stack:** Next.js App Router, TypeScript, React, Vitest, existing CSS, Notion API, Resend API, Chatwoot widget, static public assets.

---

## Scope Check

This plan completes the launch-critical website system. It does not include the English version, public calendar booking, client dashboard, budget dashboard, ad API aggregation, full CMS, or advanced analytics automation.

The priority order is:

1. Make sure leads are not missed.
2. Make the lead magnet real.
3. Replace 占位文案 with useful content.
4. Confirm navigation, Chatwoot, SEO metadata, and mobile UX are launch-safe.
5. Commit the website as an intentional branch state.

## Current State

Already present:

- `website/` Next.js app with Home, Resources, Blog, Privacy, Terms.
- Chinese homepage copy and six-month scroll animation.
- Assessment, resource download, and newsletter API routes.
- Notion CRM integration via `website/src/lib/notionCrm.ts`.
- `Website Leads 官网线索` Notion database configured locally through `NOTION_CRM_DATA_SOURCE_ID`.
- Chatwoot widget component mounted through `Footer`.
- `npm test`, `npm run typecheck`, and `npm run build` were passing before this plan.

Known gaps:

- Blog article pages still show 占位文案.
- Resource download has no real default downloadable asset.
- Resend is configured in env but not used for internal lead notifications.
- Header CTA uses `#assessment`, which breaks on non-home pages.
- SEO metadata lacks launch-level favicon/OG image configuration.
- No documented real end-to-end form submission check.
- `website/` is still untracked and needs a deliberate commit.

## File Structure

Create:

- `website/src/lib/emailNotifications.ts`  
  Sends internal email notifications through Resend when configured. Returns skipped/delivered/failed and never exposes secrets.

- `website/src/tests/emailNotifications.test.ts`  
  Verifies notification config, Resend payload shape, skipped behavior, and failure behavior.

- `website/src/lib/siteRoutes.ts`  
  Centralizes common anchors such as `assessmentHref` so nav CTAs work from every page.

- `website/src/tests/siteRoutes.test.ts`  
  Verifies CTA anchors are absolute site paths where needed.

- `website/public/resources/smb-digital-marketing-asset-checklist.html`  
  First downloadable Chinese lead magnet.

- `website/src/tests/resourceDownload.test.ts`  
  Verifies the default resource URL and API response behavior.

- `website/src/tests/blogContent.test.ts`  
  Verifies all blog posts have real body content and no 占位文案.

- `website/src/tests/resourceContent.test.ts`  
  Verifies Resources has deeper methodology sections and DIY path content.

- `website/src/tests/seoAssets.test.ts`  
  Verifies launch metadata includes favicon and share image references.

- `website/scripts/smoke-local.mjs`  
  Local smoke script for checking key pages and optionally submitting real forms when explicitly enabled.

- `website/LAUNCH_CHECKLIST.md`  
  Human launch checklist covering Notion, email, Chatwoot, mobile, SEO, Vercel env, and domain.

Modify:

- `website/package.json`  
  Add a `smoke:local` script.

- `website/src/components/Header.tsx`  
  Use the shared assessment route so CTA works from Home, Resources, Blog, Privacy, and Terms.

- `website/src/app/api/leads/route.ts`  
  Send internal notification after valid lead submission.

- `website/src/app/api/resource-downloads/route.ts`  
  Send internal notification and return a default resource URL when env is empty.

- `website/src/app/api/newsletter/route.ts`  
  Send internal notification for lightweight subscription.

- `website/src/content/home.ts`  
  Add blog body content and deeper Resources content.

- `website/src/app/blog/[slug]/page.tsx`  
  Render real article body instead of 占位文案.

- `website/src/app/resources/page.tsx`  
  Render deeper methodology and DIY path sections.

- `website/src/app/layout.tsx`  
  Add launch-level icons and Open Graph image configuration.

- `website/.env.example`  
  Clarify notification and resource fallback variables.

---

### Task 1: Normalize Navigation CTA

**Files:**

- Create: `website/src/lib/siteRoutes.ts`
- Create: `website/src/tests/siteRoutes.test.ts`
- Modify: `website/src/components/Header.tsx`

- [ ] **Step 1: Write the failing route test**

Create `website/src/tests/siteRoutes.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { assessmentHref } from "@/lib/siteRoutes";

describe("site routes", () => {
  it("uses a homepage-qualified assessment anchor for cross-page CTAs", () => {
    expect(assessmentHref).toBe("/#assessment");
  });
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```bash
cd website
npm test -- siteRoutes.test.ts
```

Expected: FAIL because `@/lib/siteRoutes` does not exist.

- [ ] **Step 3: Add the route helper**

Create `website/src/lib/siteRoutes.ts`:

```ts
export const assessmentHref = "/#assessment";
export const resourcesHref = "/resources";
export const blogHref = "/blog";
```

- [ ] **Step 4: Update Header**

Modify `website/src/components/Header.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/content/home";
import { assessmentHref } from "@/lib/siteRoutes";

export function Header() {
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link className="brand-link" href="/" aria-label="DDU MEDIA 首页">
          <Image src="/ddu-logo.png" alt="" width={112} height={112} priority />
          <span>DDU MEDIA</span>
        </Link>

        <nav className="nav-links" aria-label="主导航">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button button-primary nav-cta" href={assessmentHref}>
          数字营销评估
        </Link>
      </div>
    </header>
  );
}
```

- [ ] **Step 5: Verify GREEN**

Run:

```bash
cd website
npm test -- siteRoutes.test.ts
npm run typecheck
```

Expected: PASS.

---

### Task 2: Add Internal Email Notifications

**Files:**

- Create: `website/src/lib/emailNotifications.ts`
- Create: `website/src/tests/emailNotifications.test.ts`
- Modify: `website/src/app/api/leads/route.ts`
- Modify: `website/src/app/api/resource-downloads/route.ts`
- Modify: `website/src/app/api/newsletter/route.ts`
- Modify: `website/.env.example`

- [ ] **Step 1: Write failing tests for email notification config and delivery**

Create `website/src/tests/emailNotifications.test.ts`:

```ts
import { describe, expect, it, vi } from "vitest";
import { buildSubmissionEnvelope } from "@/lib/leadCapture";
import {
  buildLeadNotificationEmail,
  getEmailNotificationConfig,
  sendLeadNotification
} from "@/lib/emailNotifications";

const envelope = buildSubmissionEnvelope({
  recordType: "assessment",
  source: "ddu-media-website",
  submittedAt: new Date("2026-07-08T12:00:00.000Z"),
  payload: {
    company: "DDU Test Co",
    industry: "Vancouver / Dental",
    name: "Scot",
    contact: "scot@example.com",
    problem: "Need more stable leads."
  }
});

describe("email notifications", () => {
  it("uses NOTIFY_EMAIL as fallback for DDU_NOTIFY_EMAIL", () => {
    expect(
      getEmailNotificationConfig({
        RESEND_API_KEY: "resend-key",
        RESEND_FROM: "DDU MEDIA <hello@ddumedia.com>",
        NOTIFY_EMAIL: "ops@ddumedia.com"
      })
    ).toMatchObject({
      apiKey: "resend-key",
      from: "DDU MEDIA <hello@ddumedia.com>",
      to: "ops@ddumedia.com"
    });
  });

  it("builds a useful Chinese lead notification email", () => {
    const email = buildLeadNotificationEmail(envelope, {
      apiKey: "resend-key",
      from: "DDU MEDIA <hello@ddumedia.com>",
      to: "ops@ddumedia.com"
    });

    expect(email.subject).toContain("DDU Test Co");
    expect(email.html).toContain("新的官网线索");
    expect(email.html).toContain("Need more stable leads.");
  });

  it("skips delivery when Resend config is missing", async () => {
    await expect(sendLeadNotification(envelope, {})).resolves.toEqual({ status: "skipped" });
  });

  it("posts notification email to Resend when configured", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "email-id" }), { status: 200 }));

    const result = await sendLeadNotification(
      envelope,
      {
        RESEND_API_KEY: "resend-key",
        RESEND_FROM: "DDU MEDIA <hello@ddumedia.com>",
        DDU_NOTIFY_EMAIL: "ops@ddumedia.com"
      },
      fetcher
    );

    expect(result).toEqual({ status: "delivered", messageId: "email-id" });
    expect(fetcher).toHaveBeenCalledWith(
      "https://api.resend.com/emails",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer resend-key",
          "Content-Type": "application/json"
        })
      })
    );
  });
});
```

- [ ] **Step 2: Run tests and verify RED**

Run:

```bash
cd website
npm test -- emailNotifications.test.ts
```

Expected: FAIL because `@/lib/emailNotifications` does not exist.

- [ ] **Step 3: Implement email notification module**

Create `website/src/lib/emailNotifications.ts`:

```ts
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
  const from = clean(env.RESEND_FROM);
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

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
```

- [ ] **Step 4: Wire notifications into API routes**

In each of these files:

- `website/src/app/api/leads/route.ts`
- `website/src/app/api/resource-downloads/route.ts`
- `website/src/app/api/newsletter/route.ts`

Add:

```ts
import { sendLeadNotification } from "@/lib/emailNotifications";
```

After `createNotionCrmPage(envelope)`, add:

```ts
const notificationDelivery = await sendLeadNotification(envelope);
```

In each JSON success response, include:

```ts
notificationDelivery: notificationDelivery.status
```

Do not fail the visitor-facing request when notification email fails and Notion or webhook delivery succeeded. Keep failure behavior conservative: if webhook and Notion are both unavailable and notification fails, return the existing 502 shape.

- [ ] **Step 5: Add API route coverage**

Modify `website/src/tests/apiRoutes.test.ts` and add:

```ts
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
```

Add these cleanup lines to `afterEach`:

```ts
delete process.env.RESEND_API_KEY;
delete process.env.RESEND_FROM;
delete process.env.DDU_NOTIFY_EMAIL;
delete process.env.NOTIFY_EMAIL;
```

- [ ] **Step 6: Update env example**

In `website/.env.example`, keep:

```env
RESEND_API_KEY=
RESEND_FROM=
RESEND_DOMAIN=
DDU_NOTIFY_EMAIL=
NOTIFY_EMAIL=
```

Add this comment above them:

```env
# Internal lead notification. DDU_NOTIFY_EMAIL is preferred; NOTIFY_EMAIL is fallback.
```

- [ ] **Step 7: Verify GREEN**

Run:

```bash
cd website
npm test -- emailNotifications.test.ts apiRoutes.test.ts
npm run typecheck
```

Expected: PASS.

---

### Task 3: Add Real Downloadable Resource

**Files:**

- Create: `website/public/resources/smb-digital-marketing-asset-checklist.html`
- Create: `website/src/tests/resourceDownload.test.ts`
- Modify: `website/src/app/api/resource-downloads/route.ts`
- Modify: `website/.env.example`

- [ ] **Step 1: Write failing resource URL tests**

Create `website/src/tests/resourceDownload.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { getResourceChecklistUrl } from "@/app/api/resource-downloads/route";

describe("resource download URL", () => {
  it("uses configured resource URL first", () => {
    expect(
      getResourceChecklistUrl({
        RESOURCE_CHECKLIST_URL: "https://cdn.example.com/checklist.pdf",
        NEXT_PUBLIC_RESOURCE_CHECKLIST_URL: "/resources/local.html"
      })
    ).toBe("https://cdn.example.com/checklist.pdf");
  });

  it("falls back to the local launch checklist asset", () => {
    expect(getResourceChecklistUrl({})).toBe("/resources/smb-digital-marketing-asset-checklist.html");
  });
});
```

- [ ] **Step 2: Run tests and verify RED**

Run:

```bash
cd website
npm test -- resourceDownload.test.ts
```

Expected: FAIL because `getResourceChecklistUrl` is not exported.

- [ ] **Step 3: Add the local resource asset**

Create `website/public/resources/smb-digital-marketing-asset-checklist.html`:

```html
<!doctype html>
<html lang="zh-Hans">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>中小企业线上营销资产自检清单 | DDU MEDIA</title>
    <style>
      body {
        margin: 0;
        color: #111827;
        background: #ffffff;
        font-family: Inter, "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", Arial, sans-serif;
        line-height: 1.75;
      }
      main {
        max-width: 840px;
        margin: 0 auto;
        padding: 48px 24px;
      }
      h1,
      h2 {
        color: #0b1464;
        line-height: 1.2;
      }
      h1 {
        font-size: 36px;
      }
      h2 {
        margin-top: 36px;
        font-size: 22px;
      }
      ul {
        padding-left: 1.2em;
      }
      li {
        margin: 8px 0;
      }
      .note {
        border-left: 4px solid #ff5a1f;
        padding: 12px 16px;
        background: #fff7ed;
      }
    </style>
  </head>
  <body>
    <main>
      <p><strong>DDU MEDIA</strong></p>
      <h1>中小企业线上营销资产自检清单</h1>
      <p class="note">
        这份清单不是广告投放指南，而是帮助你判断：客户是否更容易找到你、信任你、联系你。
      </p>

      <h2>1. 网站与转化路径</h2>
      <ul>
        <li>首页是否在 5 秒内说明你服务谁、解决什么问题、为什么可信。</li>
        <li>手机端是否能快速找到电话、表单、地址或其他联系入口。</li>
        <li>每个核心服务是否有独立页面，而不是全部塞在一个页面。</li>
        <li>网站是否有 FAQ、案例、评价、团队或流程等信任内容。</li>
      </ul>

      <h2>2. Google 商家与本地搜索</h2>
      <ul>
        <li>Google 商家资料是否准确：名称、地址、电话、营业时间、网站。</li>
        <li>照片、服务分类、服务描述是否能帮助客户理解业务。</li>
        <li>评价是否有人持续回复和管理。</li>
        <li>客户搜索你的服务和城市时，是否能看到稳定入口。</li>
      </ul>

      <h2>3. 内容与社媒</h2>
      <ul>
        <li>内容是否围绕客户真实问题，而不是临时发图。</li>
        <li>社媒内容是否能反过来支持网站、搜索和品牌信任。</li>
        <li>是否有可持续的主题，而不是想到什么发什么。</li>
        <li>是否能复用为 FAQ、文章、短视频、邮件或销售话术。</li>
      </ul>

      <h2>4. 广告与自然流量</h2>
      <ul>
        <li>广告落地页是否能承接客户咨询，而不是只带来浏览。</li>
        <li>广告停止后，是否还有内容、搜索、评价和品牌信任继续产生价值。</li>
        <li>投放前是否已经检查网站、联系路径和追踪设置。</li>
      </ul>

      <h2>5. 数据与月度复盘</h2>
      <ul>
        <li>你是否知道每个月线索来自哪里。</li>
        <li>是否记录电话、表单、聊天、地图点击和核心页面表现。</li>
        <li>是否每月判断哪些动作要继续、暂停或调整。</li>
      </ul>

      <h2>下一步</h2>
      <p>
        如果你发现很多项目答不上来，问题通常不是“要不要多投广告”，而是线上营销资产没有统一管理。
        DDU MEDIA 可以先帮你做一次初步评估，找出获客断点。
      </p>
    </main>
  </body>
</html>
```

- [ ] **Step 4: Export and use resource URL helper**

Modify `website/src/app/api/resource-downloads/route.ts`:

```ts
import type { LeadCaptureEnv } from "@/lib/leadCapture";
```

Add:

```ts
export function getResourceChecklistUrl(env: LeadCaptureEnv = process.env) {
  return (
    env.RESOURCE_CHECKLIST_URL ||
    env.NEXT_PUBLIC_RESOURCE_CHECKLIST_URL ||
    "/resources/smb-digital-marketing-asset-checklist.html"
  );
}
```

Change success response:

```ts
downloadUrl: getResourceChecklistUrl()
```

- [ ] **Step 5: Update env example**

In `website/.env.example`, add:

```env
# Optional external file URL. If empty, the site uses /resources/smb-digital-marketing-asset-checklist.html.
RESOURCE_CHECKLIST_URL=
NEXT_PUBLIC_RESOURCE_CHECKLIST_URL=
```

- [ ] **Step 6: Verify GREEN**

Run:

```bash
cd website
npm test -- resourceDownload.test.ts apiRoutes.test.ts
npm run build
```

Expected: PASS.

---

### Task 4: Replace Blog Placeholder Pages With Real Articles

**Files:**

- Create: `website/src/tests/blogContent.test.ts`
- Modify: `website/src/content/home.ts`
- Modify: `website/src/app/blog/[slug]/page.tsx`
- Modify: `website/src/app/blog/page.tsx`

- [ ] **Step 1: Write failing blog content tests**

Create `website/src/tests/blogContent.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { posts } from "@/content/home";

describe("blog content", () => {
  it("has real body sections for every seed post", () => {
    expect(posts.length).toBeGreaterThanOrEqual(3);
    for (const post of posts) {
      expect(post.body.length).toBeGreaterThanOrEqual(4);
      expect(post.body.join("\n")).not.toContain("正式内容阶段扩写");
    }
  });

  it("keeps blog posts dated and categorized for SEO and editorial planning", () => {
    for (const post of posts) {
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.category.length).toBeGreaterThan(1);
    }
  });
});
```

- [ ] **Step 2: Run tests and verify RED**

Run:

```bash
cd website
npm test -- blogContent.test.ts
```

Expected: FAIL because current posts do not include `body`, `date`, and `category`.

- [ ] **Step 3: Expand `posts` content**

Modify each object in `website/src/content/home.ts` to this shape:

```ts
{
  slug: "why-leads-drop-after-ads-stop",
  title: "为什么广告一停，客户就少了？",
  excerpt: "很多企业主发现，只要广告预算暂停，询价立刻减少。这背后说明了什么问题？",
  category: "广告与自然流量",
  date: "2026-07-08",
  body: [
    "广告本身不是问题。问题在于很多企业把广告当成唯一获客来源，而没有同步建设网站内容、搜索入口、评价和品牌信任。",
    "客户看到广告之后，通常不会马上联系。他们会点进网站、看 Google 评价、搜索品牌名、比较服务内容。如果这些入口没有被管理好，广告带来的注意力很快就会流失。",
    "所以广告应该是加速器，不应该是地基。网站、搜索、评价和内容越清楚，广告越容易承接需求；这些基础越弱，广告越像一次性消耗。",
    "对中小企业来说，更稳妥的做法是先检查线上资产：服务页面是否清楚，联系入口是否顺畅，评价是否有人维护，内容是否能回答客户问题。然后再决定广告应该放大哪个入口。",
    "DDU MEDIA 的工作不是简单替你投广告，而是把广告、内容、网站和数据放在同一个获客目标下运营。"
  ]
}
```

Use the same structure for the other two posts:

```ts
{
  slug: "website-traffic-no-contact",
  title: "小企业网站为什么有流量但没人联系？",
  excerpt: "流量不等于客户。当网站缺少清晰转化路径时，访客会悄悄离开。",
  category: "网站与转化",
  date: "2026-07-08",
  body: [
    "网站有流量但没人联系，通常不是单一原因。访客可能看不懂你具体做什么，也可能找不到联系方式，或者没有看到足够的信任信息。",
    "很多小企业网站像一张在线名片：有公司介绍、有几张图片、有联系方式，但没有真正回答客户心里的问题。客户想知道你适不适合他、贵不贵、靠不靠谱、下一步怎么联系。",
    "移动端尤其关键。客户可能在手机上搜索你，如果按钮太小、表单太长、电话不明显，流量会在几秒钟内流失。",
    "网站要承担的不是展示任务，而是转化路径。服务页面、FAQ、案例、评价、联系入口和速度体验，都直接影响访客是否愿意咨询。",
    "DDU MEDIA 会把网站放进完整获客系统里看，而不是只看页面好不好看。"
  ]
}
```

```ts
{
  slug: "google-reviews-local-trust",
  title: "Google 商家评价为什么比你想象中更重要？",
  excerpt: "在本地搜索中，评价数量和质量直接影响你的展示频率和点击率。",
  category: "Google 商家与评价",
  date: "2026-07-08",
  body: [
    "对本地服务型企业来说，Google 商家往往是客户第一次认真判断你的地方。客户看到的不只是评分，还有照片、营业时间、服务分类、地址、回复和近期活跃度。",
    "评价不是装饰，它会影响信任。两个业务看起来差不多时，客户通常会选择信息更完整、评价更稳定、回复更专业的一方。",
    "很多企业忽略了评价管理：没人提醒满意客户留下反馈，也没人认真回复已有评价。结果是线下口碑没有沉淀到线上，客户搜索时看不到足够证据。",
    "管理 Google 商家不等于刷评价。正确做法是持续维护信息、鼓励真实反馈、及时回复，并把常见客户问题沉淀到网站和内容里。",
    "这也是 DDU MEDIA 把 Google、评价、网站和内容一起管理的原因。"
  ]
}
```

- [ ] **Step 4: Render article body**

Modify `website/src/app/blog/[slug]/page.tsx` article body:

```tsx
<article className="container">
  <span className="eyebrow">{post.category}</span>
  <h1>{post.title}</h1>
  <p className="article-meta">{post.date} · DDU Insights</p>
  <p>{post.excerpt}</p>
  <div className="article-body">
    {post.body.map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
  </div>
</article>
```

- [ ] **Step 5: Update Blog list metadata**

Modify `website/src/app/blog/page.tsx` post cards:

```tsx
<article key={post.slug}>
  <span className="eyebrow">{post.category}</span>
  <h2>
    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
  </h2>
  <p>{post.excerpt}</p>
  <small>{post.date}</small>
</article>
```

- [ ] **Step 6: Verify GREEN**

Run:

```bash
cd website
npm test -- blogContent.test.ts siteContent.test.ts
npm run build
```

Expected: PASS.

---

### Task 5: Deepen Resources Methodology and DIY Path

**Files:**

- Create: `website/src/tests/resourceContent.test.ts`
- Modify: `website/src/content/home.ts`
- Modify: `website/src/app/resources/page.tsx`

- [ ] **Step 1: Write failing Resources content tests**

Create `website/src/tests/resourceContent.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { diyPath, resourceMethodologySections } from "@/content/home";

describe("resources methodology content", () => {
  it("explains the DDU asset-operation methodology with enough depth", () => {
    expect(resourceMethodologySections.length).toBeGreaterThanOrEqual(4);
    expect(resourceMethodologySections.every((section) => section.title && section.body.length > 80)).toBe(true);
  });

  it("gives DIY-minded owners a concrete learning path", () => {
    expect(diyPath.length).toBeGreaterThanOrEqual(4);
    expect(diyPath[0].title).toContain("先检查");
  });
});
```

- [ ] **Step 2: Run tests and verify RED**

Run:

```bash
cd website
npm test -- resourceContent.test.ts
```

Expected: FAIL because `resourceMethodologySections` and `diyPath` do not exist.

- [ ] **Step 3: Add Resources content**

Append to `website/src/content/home.ts`:

```ts
export const resourceMethodologySections = [
  {
    title: "什么是线上营销资产",
    body:
      "线上营销资产不是单篇帖子或一次广告，而是客户在搜索、比较、判断和联系你时看到的全部可信入口。网站内容、Google 商家、评价、FAQ、社媒内容、广告数据和咨询路径，都会影响客户是否愿意联系你。"
  },
  {
    title: "为什么零散推广很难持续获客",
    body:
      "零散推广的问题不在于动作少，而在于动作之间没有互相支持。帖子没有沉淀到网站，广告没有承接页面，评价没有进入信任体系，数据没有进入复盘流程，最后每个月都像重新开始。"
  },
  {
    title: "网站、搜索、评价、内容和广告如何联动",
    body:
      "客户可能先看到广告，也可能先看到 Google，也可能先看朋友转发的内容。统一运营的目标，是让不同入口表达一致、互相补强，并把注意力导向清晰的咨询路径。"
  },
  {
    title: "为什么 DDU 鼓励企业主先理解方法论",
    body:
      "我们不怕客户先自己尝试。真正做过一轮内容、网站、评价和广告复盘后，企业主会更清楚这些工作需要持续时间、工具和判断力，也更容易判断哪些工作应该外包。"
  }
];

export const diyPath = [
  {
    title: "先检查线上入口",
    body: "看网站、Google 商家、评价和联系方式是否完整，先找出最明显的获客断点。"
  },
  {
    title: "再整理客户问题",
    body: "把客户最常问的问题整理成 FAQ、服务页面、小红书或短视频内容。"
  },
  {
    title: "建立基础追踪",
    body: "记录每个月电话、表单、聊天、Google 商家点击和核心页面流量。"
  },
  {
    title: "最后决定外包范围",
    body: "当你知道自己缺的是持续执行、专业判断还是工具系统时，再决定交给 DDU 的部分。"
  }
];
```

- [ ] **Step 4: Render methodology and DIY path**

Modify imports in `website/src/app/resources/page.tsx`:

```tsx
import { diyPath, resourceFaqGroups, resourceMethodologySections, resources } from "@/content/home";
```

Replace the current `resource-methodology` section with:

```tsx
<section className="resource-methodology">
  <span className="eyebrow">Methodology</span>
  <h2>网站、搜索、评价、内容、社媒、广告如何联动</h2>
  <div className="simple-list">
    {resourceMethodologySections.map((section) => (
      <article key={section.title}>
        <h3>{section.title}</h3>
        <p>{section.body}</p>
      </article>
    ))}
  </div>
</section>

<section className="resource-methodology">
  <span className="eyebrow">DIY Path</span>
  <h2>如果你想先自己做，可以按这个顺序开始</h2>
  <div className="simple-list">
    {diyPath.map((step) => (
      <article key={step.title}>
        <h3>{step.title}</h3>
        <p>{step.body}</p>
      </article>
    ))}
  </div>
</section>
```

- [ ] **Step 5: Verify GREEN**

Run:

```bash
cd website
npm test -- resourceContent.test.ts siteContent.test.ts
npm run build
```

Expected: PASS.

---

### Task 6: Add Launch-Level SEO Assets

**Files:**

- Create: `website/src/tests/seoAssets.test.ts`
- Modify: `website/src/app/layout.tsx`

- [ ] **Step 1: Write failing metadata test**

Create `website/src/tests/seoAssets.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { metadata } from "@/app/layout";

describe("launch SEO metadata", () => {
  it("uses the DDU logo as icon and share image for launch", () => {
    expect(metadata.icons).toMatchObject({
      icon: "/ddu-logo.png",
      apple: "/ddu-logo.png"
    });
    expect(metadata.openGraph?.images).toEqual([
      {
        url: "/ddu-logo.png",
        width: 1200,
        height: 630,
        alt: "DDU MEDIA"
      }
    ]);
  });
});
```

- [ ] **Step 2: Run tests and verify RED**

Run:

```bash
cd website
npm test -- seoAssets.test.ts
```

Expected: FAIL because `metadata.icons` and `metadata.openGraph.images` are missing.

- [ ] **Step 3: Update metadata**

Modify `website/src/app/layout.tsx` metadata:

```ts
export const metadata: Metadata = {
  title: {
    default: "DDU MEDIA | 中小企业数字营销资产运营",
    template: "%s | DDU MEDIA"
  },
  description:
    "DDU MEDIA 帮助中小企业统一管理网站、搜索、评价、内容、广告和数据，把零散推广转化为持续获客。",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddumedia.com"),
  icons: {
    icon: "/ddu-logo.png",
    apple: "/ddu-logo.png"
  },
  openGraph: {
    title: "DDU MEDIA",
    description:
      "让客户更容易找到你、信任你、联系你。DDU MEDIA 统一管理中小企业线上营销资产。",
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: "/ddu-logo.png",
        width: 1200,
        height: 630,
        alt: "DDU MEDIA"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "DDU MEDIA",
    description: "中小企业数字营销资产运营",
    images: ["/ddu-logo.png"]
  }
};
```

- [ ] **Step 4: Verify GREEN**

Run:

```bash
cd website
npm test -- seoAssets.test.ts
npm run build
```

Expected: PASS.

---

### Task 7: Add Local Smoke Script and Launch Checklist

**Files:**

- Create: `website/scripts/smoke-local.mjs`
- Create: `website/LAUNCH_CHECKLIST.md`
- Modify: `website/package.json`

- [ ] **Step 1: Add package script**

Modify `website/package.json` scripts:

```json
"smoke:local": "node scripts/smoke-local.mjs"
```

- [ ] **Step 2: Create local smoke script**

Create `website/scripts/smoke-local.mjs`:

```js
const baseUrl = process.env.SMOKE_BASE_URL || "http://127.0.0.1:3001";

const pages = [
  ["/", "让客户更容易找到你、信任你、联系你"],
  ["/resources", "中小企业线上获客与营销资产管理资料库"],
  ["/blog", "关于中小企业线上获客的实用观察"],
  ["/privacy", "隐私政策"],
  ["/terms", "使用条款"]
];

async function checkPage(path, expectedText) {
  const response = await fetch(`${baseUrl}${path}`);
  if (!response.ok) {
    throw new Error(`${path} returned ${response.status}`);
  }
  const html = await response.text();
  if (!html.includes(expectedText)) {
    throw new Error(`${path} missing text: ${expectedText}`);
  }
  console.log(`OK ${path}`);
}

for (const [path, expectedText] of pages) {
  await checkPage(path, expectedText);
}

if (process.env.SMOKE_SUBMIT_FORMS === "true") {
  const response = await fetch(`${baseUrl}/api/newsletter`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      email: `smoke+${Date.now()}@ddumedia.com`,
      sourcePage: "/smoke-local"
    })
  });

  if (!response.ok) {
    throw new Error(`newsletter smoke submission returned ${response.status}`);
  }

  const body = await response.json();
  if (!body.ok || !body.submissionId) {
    throw new Error("newsletter smoke submission returned invalid body");
  }

  console.log(`OK newsletter submission ${body.submissionId}`);
}
```

- [ ] **Step 3: Create launch checklist**

Create `website/LAUNCH_CHECKLIST.md`:

```md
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
```

- [ ] **Step 4: Verify smoke script**

Run with the production preview already running:

```bash
cd website
npm run smoke:local
```

Expected: all five page checks print `OK`.

---

### Task 8: Real Integration QA

**Files:**

- Modify only if real integration test exposes an issue.
- Update: `website/LAUNCH_CHECKLIST.md` if a launch check changes.

- [ ] **Step 1: Stop stale port 3000 process if still blocking dev**

If Next reports a stale process on port 3000 and it belongs to this website, stop it:

```bash
kill 49839
```

Expected: the stale Next process stops. If the PID has changed, identify the current Next PID before stopping it.

- [ ] **Step 2: Start production preview**

Run:

```bash
cd website
npm run start -- --hostname 127.0.0.1 --port 3001
```

Expected: site is available at `http://127.0.0.1:3001`.

- [ ] **Step 3: Run local smoke check**

Run:

```bash
cd website
npm run smoke:local
```

Expected: all page checks pass.

- [ ] **Step 4: Submit real local form smoke**

Run:

```bash
cd website
SMOKE_SUBMIT_FORMS=true npm run smoke:local
```

Expected:

- Script prints a newsletter submission ID.
- A record appears in Notion `Website Leads 官网线索`.
- If email notification env is configured, internal notification is received.

- [ ] **Step 5: Manual Chatwoot check**

Open:

```text
http://127.0.0.1:3001
```

Expected:

- Chatwoot bubble is visible in the bottom-right.
- It does not open a chat panel automatically.
- On mobile width, it remains reachable and does not cover primary form fields.

---

### Task 9: Final Verification and Commit

**Files:**

- All files modified by Tasks 1-8.

- [ ] **Step 1: Run full automated verification**

Run:

```bash
cd website
npm test
npm run typecheck
npm run build
```

Expected: all pass.

- [ ] **Step 2: Check worktree**

Run:

```bash
git status --short
```

Expected: changed files are limited to the website launch work, `.agent` memory updates, `.gitignore`, and intentional design docs.

- [ ] **Step 3: Review diff**

Run:

```bash
git diff --stat
```

Expected: changes match this plan.

- [ ] **Step 4: Commit website launch work**

Run:

```bash
git add website docs/superpowers/plans/2026-07-08-ddu-media-website-launch-completion.md .agent/MEMORY.md .agent/GLOBAL_STRUCTURE.md .gitignore
git commit -m "Complete DDU MEDIA website launch foundation"
```

Expected: commit succeeds on branch `ddu-website-nextjs-motion`.

Do not include `.env.local`.

---

## Plan Self-Review

Spec coverage:

- Lead capture: Tasks 2, 3, 8.
- Notion retention: already implemented; Task 8 verifies real behavior.
- Email notification: Task 2.
- Downloadable lead magnet: Task 3.
- Resources methodology: Task 5.
- Blog article bodies: Task 4.
- Chatwoot non-popup check: Task 8.
- SEO launch basics: Task 6.
- Mobile/manual QA: Task 8.
- Deployment readiness and commit: Tasks 7, 9.

Out-of-scope items are intentionally excluded:

- English pages.
- Public calendar scheduling.
- Budget management dashboard.
- Customer dashboard.
- Full CMS.
- Ad API aggregation.

Placeholder scan:

- The plan contains no `TBD`.
- The plan contains no `TODO`.
- Every production-code task has a failing test step first, except static asset and manual QA tasks where the output is a file or external integration check.

Type consistency:

- `LeadCaptureEnv` remains the shared env type.
- `SubmissionEnvelope` remains the shared delivery payload.
- `notificationDelivery`, `crmDelivery`, and `delivery` use the existing response style.
- `posts` gains `category`, `date`, and `body`, and all route updates reference those exact properties.

## Execution Choice

Plan complete and saved to `docs/superpowers/plans/2026-07-08-ddu-media-website-launch-completion.md`.

Two execution options:

1. **Subagent-Driven (recommended)** - dispatch a fresh subagent per task, review between tasks, fastest for parallel work.
2. **Inline Execution** - execute tasks in this session using `executing-plans`, with checkpoints after each task group.

For this Codex desktop session, inline execution is the practical default unless subagent tools are explicitly enabled and available.
