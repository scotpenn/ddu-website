# DDU MEDIA Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first DDU MEDIA website as a Chinese-first, SEO/GEO-friendly lead-generation site with Home, Resources, Blog, Privacy, Terms, FAQ, forms, Chatwoot, and a six-month scroll animation.

**Architecture:** Create a new `website/` Next.js App Router project inside the existing repository so the marketing site is isolated from project docs and client materials. Keep page copy and navigation data in typed content modules, render pages through focused components, and implement forms through one API route that can forward to a webhook when configured.

**Tech Stack:** Next.js App Router, TypeScript, React, CSS modules/global CSS, Vitest, Testing Library, Playwright, JSON-LD structured data, Noto Sans SC / Inter font strategy.

---

## Scope Check

The approved spec is one coherent website project. It includes Home, Resources, Blog, Privacy, Terms, SEO/GEO, FAQ, forms, and Chatwoot. These are not independent products; they should be implemented as one Next.js site with shared content, layout, and design system.

Implementation should not include:

- English pages.
- A full CMS.
- Public calendar scheduling.
- A complex budget dashboard.
- A guaranteed-results growth calculator.

## File Structure

Create this structure:

```text
website/
├── package.json
├── next.config.mjs
├── tsconfig.json
├── eslint.config.mjs
├── vitest.config.ts
├── playwright.config.ts
├── public/
│   └── ddu-logo.png
├── src/
│   ├── app/
│   │   ├── api/leads/route.ts
│   │   ├── blog/[slug]/page.tsx
│   │   ├── blog/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── resources/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── AssessmentForm.tsx
│   │   ├── BlogCard.tsx
│   │   ├── ChatwootWidget.tsx
│   │   ├── ComparisonTable.tsx
│   │   ├── DownloadForm.tsx
│   │   ├── FAQList.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSystemVisual.tsx
│   │   ├── JsonLd.tsx
│   │   ├── SectionHeading.tsx
│   │   └── SixMonthSystemAnimation.tsx
│   ├── content/
│   │   ├── blog.ts
│   │   ├── home.ts
│   │   ├── legal.ts
│   │   ├── resources.ts
│   │   └── site.ts
│   ├── lib/
│   │   ├── leadValidation.ts
│   │   ├── seo.ts
│   │   └── structuredData.ts
│   └── tests/
│       ├── leadValidation.test.ts
│       ├── seo.test.ts
│       └── structuredData.test.ts
└── tests/
    └── ddu-site.spec.ts
```

File responsibilities:

- `src/content/*`: exact Chinese website copy, FAQ data, blog seed posts, legal copy.
- `src/components/*`: reusable presentational components with minimal business logic.
- `src/lib/leadValidation.ts`: form payload validation used by UI and API route.
- `src/lib/seo.ts`: canonical URL and metadata helpers.
- `src/lib/structuredData.ts`: JSON-LD builders for Organization, WebSite, BreadcrumbList, and BlogPosting.
- `src/app/*`: routes, metadata, sitemap, robots, API endpoint.
- `src/tests/*`: unit tests for data and utilities.
- `tests/ddu-site.spec.ts`: Playwright smoke tests for key pages and responsive behavior.

---

### Task 1: Bootstrap the Next.js Website Project

**Files:**
- Create: `website/package.json`
- Create: `website/next.config.mjs`
- Create: `website/tsconfig.json`
- Create: `website/eslint.config.mjs`
- Create: `website/vitest.config.ts`
- Create: `website/playwright.config.ts`
- Create: `website/src/app/globals.css`
- Create: `website/src/app/layout.tsx`
- Create: `website/src/app/page.tsx`
- Copy: `marketing/DDU-LOGO.png` to `website/public/ddu-logo.png`

- [ ] **Step 1: Create the project configuration files**

Create `website/package.json`:

```json
{
  "name": "ddu-media-website",
  "private": true,
  "version": "0.1.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {
    "@playwright/test": "latest",
    "@testing-library/jest-dom": "latest",
    "@testing-library/react": "latest",
    "@types/node": "latest",
    "@types/react": "latest",
    "@types/react-dom": "latest",
    "eslint": "latest",
    "eslint-config-next": "latest",
    "jsdom": "latest",
    "typescript": "latest",
    "vitest": "latest"
  }
}
```

Create `website/next.config.mjs`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true
};

export default nextConfig;
```

Create `website/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "es2022"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `website/eslint.config.mjs`:

```js
import nextVitals from "eslint-config-next/core-web-vitals";

const config = [...nextVitals];

export default config;
```

Create `website/vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/tests/**/*.test.ts", "src/tests/**/*.test.tsx"]
  },
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname
    }
  }
});
```

Create `website/playwright.config.ts`:

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry"
  },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3000",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: true,
    timeout: 120_000
  },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-safari", use: { ...devices["iPhone 13"] } }
  ]
});
```

- [ ] **Step 2: Create minimal app files**

Create `website/src/app/globals.css`:

```css
:root {
  --color-navy: #0b1464;
  --color-orange: #ff5a1f;
  --color-black: #111111;
  --color-white: #ffffff;
  --color-ink: #172033;
  --color-muted: #647084;
  --color-line: #e6e9f0;
  --color-soft: #f7f8fb;
  --radius: 8px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  color: var(--color-ink);
  background: var(--color-white);
  font-family: "Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
select,
textarea {
  font: inherit;
}

.page-shell {
  min-height: 100vh;
}

.container {
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
}
```

Create `website/src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DDU MEDIA | 持续获客的数字营销系统",
  description: "DDU MEDIA 帮助中小企业统一管理网站、搜索、评价、内容、广告和数据，把零散推广转化为持续获客。"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hans">
      <body>{children}</body>
    </html>
  );
}
```

Create `website/src/app/page.tsx`:

```tsx
export default function HomePage() {
  return <main className="page-shell">DDU MEDIA website scaffold</main>;
}
```

- [ ] **Step 3: Copy the logo asset**

Run:

```bash
cp ../marketing/DDU-LOGO.png public/ddu-logo.png
```

Expected: `website/public/ddu-logo.png` exists.

- [ ] **Step 4: Install dependencies**

Run from `website/`:

```bash
npm install
```

Expected: `node_modules/` and `package-lock.json` are created.

- [ ] **Step 5: Verify the scaffold builds**

Run:

```bash
npm run build
```

Expected: Next.js production build completes without TypeScript errors.

- [ ] **Step 6: Commit**

```bash
git add website
git commit -m "Initialize DDU MEDIA website"
```

---

### Task 2: Add Typed Content Modules

**Files:**
- Create: `website/src/content/site.ts`
- Create: `website/src/content/home.ts`
- Create: `website/src/content/resources.ts`
- Create: `website/src/content/blog.ts`
- Create: `website/src/content/legal.ts`
- Create: `website/src/tests/content.test.ts`

- [ ] **Step 1: Write content tests**

Create `website/src/tests/content.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { homeContent } from "@/content/home";
import { resourceFaqGroups } from "@/content/resources";
import { blogPosts } from "@/content/blog";

describe("site content", () => {
  it("keeps the hero to one primary CTA", () => {
    expect(homeContent.hero.primaryCta.label).toBe("数字营销评估");
    expect(homeContent.hero.secondaryCta).toBeUndefined();
  });

  it("keeps homepage FAQ lightweight", () => {
    expect(homeContent.faq.items.length).toBeLessThanOrEqual(5);
  });

  it("uses Resources as the main FAQ library", () => {
    expect(resourceFaqGroups.length).toBeGreaterThanOrEqual(5);
    expect(resourceFaqGroups.flatMap((group) => group.items).length).toBeGreaterThanOrEqual(12);
  });

  it("has seed blog posts for the insights section", () => {
    expect(blogPosts.length).toBeGreaterThanOrEqual(3);
    expect(blogPosts.every((post) => post.slug && post.title && post.excerpt)).toBe(true);
  });
});
```

- [ ] **Step 2: Run tests to verify imports fail**

Run:

```bash
npm run test -- content.test.ts
```

Expected: FAIL because `@/content/home`, `@/content/resources`, and `@/content/blog` do not exist yet.

- [ ] **Step 3: Create shared site content**

Create `website/src/content/site.ts`:

```ts
export const siteConfig = {
  name: "DDU MEDIA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddumedia.com",
  email: "hello@ddumedia.com",
  nav: [
    { label: "首页", href: "/" },
    { label: "Resources", href: "/resources" },
    { label: "Blog", href: "/blog" }
  ],
  primaryCta: { label: "数字营销评估", href: "/#assessment" },
  footerLinks: [
    { label: "隐私政策", href: "/privacy" },
    { label: "使用条款", href: "/terms" }
  ]
} as const;
```

- [ ] **Step 4: Create homepage content**

Create `website/src/content/home.ts` with the exact section copy from `docs/superpowers/specs/2026-07-07-ddu-media-website-design.md`:

```ts
export const homeContent = {
  hero: {
    title: "让客户更容易找到你、信任你、联系你",
    subtitle:
      "DDU MEDIA 帮助中小企业统一管理网站、搜索、评价、内容、广告和数据，把零散的线上推广转化为持续获客。",
    primaryCta: { label: "数字营销评估", href: "#assessment" },
    visualNote:
      "你的所有数字资产散落各处，它们本应组成整体，为你的业务带来更多曝光、更多信任和更多有效咨询。"
  },
  sixMonth: {
    title: "6个月，你的数字营销系统开始持续获客",
    subtitle:
      "持续运营不是每个月多做几个零散动作，而是让网站、搜索、评价、内容、广告和数据慢慢联动起来，为你的业务持续积累线上资产。",
    stages: [
      { month: "Month 1", text: "诊断现状，找出获客断点" },
      { month: "Month 2", text: "统一网站、Google、社媒和基础信息" },
      { month: "Month 3-4", text: "内容、评价和搜索开始持续积累" },
      { month: "Month 4-5", text: "广告、内容、网站和数据开始联动" },
      { month: "Month 6", text: "从临时推广，逐步形成持续获客系统" }
    ],
    disclaimer: "这是资产建设过程示意，不是结果承诺。实际效果取决于行业、竞争、现有基础和执行周期。",
    cta: { label: "看看你的线上资产现在在哪个阶段", href: "#assessment" }
  },
  pain: {
    title: "明明推广了，感觉没效果？",
    body:
      "很多中小企业并不是没有做营销，而是做得太零散。网站没人维护，社媒断断续续，广告一停就没流量，Google 商家和评价没人管理，内容做了却没有沉淀到搜索和品牌信任里。",
    cards: [
      "网站像名片，但没有真正帮你转化客户",
      "社媒有更新，但没有形成清晰的内容方向",
      "广告能带来短期曝光，但停止后效果很快下降",
      "Google 商家和评价影响客户决策，却长期没人维护",
      "没有月度复盘，不知道哪些动作真的有用"
    ],
    cta: { label: "帮我解决", href: "#assessment" }
  },
  comparison: {
    title: "零散营销动作 vs 统一运营系统",
    rows: [
      ["发海报、发帖子、发视频，建一个网站", "围绕持续获客目标统一管理线上资产"],
      ["各个渠道分散各做各的", "网站、Google、评价、社媒、内容、广告联动"],
      ["停止投放后效果快速下降", "内容、搜索、评价和品牌信任持续沉淀"],
      ["客户自己协调不同供应商", "DDU 作为外包营销运营团队统一负责"],
      ["汇报做了什么", "复盘哪些动作正在帮助你获得客户"]
    ],
    closing:
      "我们不是帮你完成一堆零散任务，而是围绕获客与品牌，建立一个更清楚、更稳定、更可持续的线上获客系统。"
  },
  methodology: {
    title: "统一管理你的线上营销资产",
    steps: [
      ["诊断现状", "详细评估你的网站、Google、社媒、评价、广告和内容基础。"],
      ["制定方向", "明确目标客户、核心卖点、渠道优先级和阶段目标。"],
      ["统一运营", "持续管理内容、SEO、社媒、广告、评价和转化路径。"],
      ["每月复盘", "判断哪些动作有效，哪些需要调整，下一步应该怎么做。"],
      ["长期沉淀", "把推广投入沉淀成网站内容、搜索曝光、评价、品牌信任和数据资产。"]
    ],
    cta: { label: "了解 DDU 如何统一管理你的线上营销", href: "#services" }
  },
  faq: {
    title: "常见问题",
    items: [
      ["DDU MEDIA 和普通营销服务有什么不同？", "普通营销服务往往完成单点任务；DDU 更关注网站、Google、评价、内容、广告和数据是否围绕持续获客一起工作。"],
      ["你们会直接帮我带来客户吗？", "我们的目标是帮你建立更清晰、更稳定的获客系统，但不会承诺具体客户数量、排名或广告回报。"],
      ["为什么网站、Google、评价、内容和广告要一起管理？", "客户从看到你到信任你再到联系你，通常会经过多个触点。单点动作容易断开，统一运营才能减少流失。"],
      ["如果我想先自己做，可以从哪里开始？", "建议先检查网站、Google 商家、评价、内容和联系路径是否完整，再决定要不要投广告或加大社媒投入。"],
      ["数字营销评估会看哪些内容？", "我们会先看你公开可见的网站、Google、社媒、内容、评价和基础转化路径，再联系你做初步沟通。"]
    ],
    resourceLink: { label: "想看更系统的方法论和自检清单，可以进入 Resources。", href: "/resources" }
  }
} as const;
```

- [ ] **Step 5: Create Resources, Blog, and Legal content**

Create `website/src/content/resources.ts`:

```ts
export const resourcesContent = {
  title: "中小企业线上获客与营销资产管理资料库",
  subtitle:
    "这里整理 DDU MEDIA 的方法论、清单、指南和实用工具。适合想先自己理解、自己尝试，或者准备外包前想看清楚问题的企业主。",
  modules: ["什么是线上营销资产", "为什么零散推广很难持续获客", "网站、搜索、评价、内容、社媒、广告如何联动", "常见问题 / FAQ", "DIY 学习路径", "下载清单与指南"],
  downloads: [
    "中小企业线上营销资产自检清单",
    "在线媒体矩阵搭建指南",
    "小红书本地获客入门",
    "Google 商家页面优化清单",
    "广告投放前的网站检查清单"
  ]
} as const;

export const resourceFaqGroups = [
  {
    title: "获客与转化",
    items: [
      ["为什么我做了推广，客户还是不稳定？", "很多推广动作只解决短期曝光，没有把网站、搜索、评价、内容和转化路径接起来，所以客户来源仍然容易波动。"],
      ["网站为什么有流量但没人联系？", "常见原因包括服务表达不清、信任信息不足、联系入口不明显、移动端体验差，或页面没有回答客户真正关心的问题。"],
      ["广告一停，客户就变少，正常吗？", "如果获客主要依赖广告，停止投放后曝光下降是正常的。DDU 的工作是让内容、搜索、评价和品牌信任逐渐承担更多长期价值。"]
    ]
  },
  {
    title: "数字营销资产",
    items: [
      ["什么是线上营销资产？", "线上营销资产包括网站内容、服务页面、Google 商家信息、评价、社媒内容、数据追踪和可复用素材。它们会影响客户能否找到你、信任你、联系你。"],
      ["为什么评价、内容和搜索会长期产生价值？", "评价影响信任，内容帮助客户理解服务，搜索让潜在客户在有需求时找到你。这些不是一次性消耗品。"],
      ["社媒内容算不算资产？", "有方向、可复用、能沉淀到品牌认知和搜索入口的社媒内容算资产；临时凑数的发帖通常只是一次性动作。"]
    ]
  },
  {
    title: "统一运营",
    items: [
      ["为什么网站、Google、社媒、广告不能各做各的？", "客户会在多个渠道之间切换。如果信息不一致、路径断裂，推广带来的注意力就很容易流失。"],
      ["DDU 每个月具体会复盘什么？", "我们会复盘线索、流量、内容、搜索、评价、广告和转化路径，判断哪些动作要继续，哪些需要调整。"],
      ["小企业自己协调多个供应商有什么问题？", "多个供应商容易各做各的，没人对最终获客路径负责。DDU 的定位是统一管理这套系统。"]
    ]
  },
  {
    title: "DIY 与外包",
    items: [
      ["如果我想自己做，应该从哪里开始？", "先检查网站、Google 商家、评价、基础内容和联系路径，再决定是否投入社媒和广告。"],
      ["什么时候应该找外包营销团队？", "当你发现持续内容、技术优化、广告测试、数据复盘和渠道管理占用太多精力时，就应该考虑外包。"],
      ["自己做小红书、Google 商家和网站维护需要哪些成本？", "成本不只是工具费，还包括内容策划、拍摄剪辑、写作、发布、追踪、复盘和持续执行时间。"]
    ]
  },
  {
    title: "服务边界",
    items: [
      ["DDU 是否保证客户数量？", "不保证。我们会帮助建立更清晰、更稳定的获客系统，但实际结果取决于行业、竞争、基础、预算和执行周期。"],
      ["数字营销评估包含什么？", "初步评估会查看公开可见的网站、Google、社媒、评价、内容和联系路径，并判断获客断点。"],
      ["第一次提交信息后，下一步是什么？", "我们先做初步查看，再联系你沟通。如果匹配度合适，会发送更详细的评估表，然后再安排会议。"]
    ]
  }
] as const;
```

Create `website/src/content/blog.ts`:

```ts
export const blogPosts = [
  {
    slug: "why-ads-stop-working",
    title: "为什么广告一停，客户就少了？",
    excerpt: "如果客户来源主要依赖广告，投放停止后曝光自然会下降。问题不在广告本身，而在有没有同步建设长期资产。",
    category: "广告与自然流量",
    date: "2026-07-07"
  },
  {
    slug: "website-traffic-no-inquiries",
    title: "小企业网站为什么有流量但没人联系？",
    excerpt: "流量不是结果。服务表达、信任信息、移动端体验和联系路径，都会决定访客是否愿意咨询。",
    category: "本地获客",
    date: "2026-07-07"
  },
  {
    slug: "google-business-reviews-matter",
    title: "Google 商家评价为什么比你想象中更重要？",
    excerpt: "本地服务行业里，Google 商家和评价往往是客户建立第一层信任的关键入口。",
    category: "Google 商家与评价",
    date: "2026-07-07"
  }
] as const;
```

Create `website/src/content/legal.ts`:

```ts
export const privacyContent = {
  title: "隐私政策",
  sections: [
    ["我们收集哪些信息", "我们可能收集姓名、公司名称、城市/行业、电话、邮箱、网站或社媒链接、表单备注、Chatwoot 留言和订阅信息。"],
    ["我们为什么收集", "我们使用这些信息回复咨询、提供数字营销评估、发送下载资料、发送已同意订阅的 DDU Insights，并改进网站和服务。"],
    ["第三方服务", "网站可能使用表单后端、邮件服务、Chatwoot、网站分析工具，以及未来可能的 CRM 或 Notion 工作流。"],
    ["你的权利", "你可以要求删除或更正自己的联系信息。订阅邮件必须支持退订。"],
    ["信息出售", "我们不会出售客户信息。"]
  ]
} as const;

export const termsContent = {
  title: "使用条款",
  sections: [
    ["一般信息", "网站内容仅用于一般信息和业务沟通，不构成保证结果的承诺。"],
    ["结果边界", "DDU 不保证具体客户数量、搜索排名、广告回报或固定周期内的增长结果。"],
    ["资源使用", "Resources、Blog、清单和指南可供学习和内部参考，未经允许不得复制后作为商业产品转售。"],
    ["第三方平台", "网站可能链接第三方平台，第三方平台由其自身条款和隐私政策约束。"],
    ["正式合作", "服务合作以正式 proposal、合同或书面确认内容为准。"]
  ]
} as const;
```

- [ ] **Step 6: Run content tests**

Run:

```bash
npm run test -- content.test.ts
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add website/src/content website/src/tests/content.test.ts
git commit -m "Add DDU website content model"
```

---

### Task 3: Add SEO and Structured Data Utilities

**Files:**
- Create: `website/src/lib/seo.ts`
- Create: `website/src/lib/structuredData.ts`
- Create: `website/src/components/JsonLd.tsx`
- Create: `website/src/tests/seo.test.ts`
- Create: `website/src/tests/structuredData.test.ts`
- Modify: `website/src/app/layout.tsx`
- Create: `website/src/app/sitemap.ts`
- Create: `website/src/app/robots.ts`

- [ ] **Step 1: Write utility tests**

Create `website/src/tests/seo.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { absoluteUrl, pageTitle } from "@/lib/seo";

describe("seo helpers", () => {
  it("creates absolute URLs from paths", () => {
    expect(absoluteUrl("/resources")).toMatch(/^https?:\/\/.+\/resources$/);
  });

  it("formats page titles with the DDU brand", () => {
    expect(pageTitle("Resources")).toBe("Resources | DDU MEDIA");
  });
});
```

Create `website/src/tests/structuredData.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structuredData";

describe("structured data", () => {
  it("builds organization JSON-LD for DDU MEDIA", () => {
    const data = organizationJsonLd();
    expect(data["@type"]).toBe("ProfessionalService");
    expect(data.name).toBe("DDU MEDIA");
  });

  it("builds website JSON-LD", () => {
    const data = websiteJsonLd();
    expect(data["@type"]).toBe("WebSite");
    expect(data.name).toBe("DDU MEDIA");
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```bash
npm run test -- seo.test.ts structuredData.test.ts
```

Expected: FAIL because utilities do not exist.

- [ ] **Step 3: Implement SEO helpers**

Create `website/src/lib/seo.ts`:

```ts
import { siteConfig } from "@/content/site";

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

export function pageTitle(title?: string) {
  return title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} | 持续获客的数字营销系统`;
}

export function pageDescription(description?: string) {
  return (
    description ??
    "DDU MEDIA 帮助中小企业统一管理网站、搜索、评价、内容、广告和数据，把零散推广转化为持续获客。"
  );
}
```

Create `website/src/lib/structuredData.ts`:

```ts
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: "DDU MEDIA 帮助中小企业统一管理数字营销资产，建立持续获客系统。",
    areaServed: "Canada"
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function blogPostingJsonLd(post: { title: string; excerpt: string; slug: string; date: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    url: absoluteUrl(`/blog/${post.slug}`),
    author: {
      "@type": "Organization",
      name: siteConfig.name
    }
  };
}
```

Create `website/src/components/JsonLd.tsx`:

```tsx
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

- [ ] **Step 4: Add sitemap and robots**

Create `website/src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/resources", "/blog", "/privacy", "/terms"];
  const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);

  return [...staticRoutes, ...blogRoutes].map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date()
  }));
}
```

Create `website/src/app/robots.ts`:

```ts
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/"
    },
    sitemap: absoluteUrl("/sitemap.xml")
  };
}
```

- [ ] **Step 5: Update root metadata**

Modify `website/src/app/layout.tsx` to use `pageTitle`, `pageDescription`, and global JSON-LD.

Expected shape:

```tsx
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structuredData";
import { pageDescription, pageTitle } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  title: pageTitle(),
  description: pageDescription(),
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddumedia.com"),
  openGraph: {
    title: pageTitle(),
    description: pageDescription(),
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hans">
      <body>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Verify**

Run:

```bash
npm run test -- seo.test.ts structuredData.test.ts
npm run build
```

Expected: tests pass and build succeeds.

- [ ] **Step 7: Commit**

```bash
git add website/src/lib website/src/components/JsonLd.tsx website/src/app website/src/tests
git commit -m "Add SEO and structured data foundation"
```

---

### Task 4: Build Layout, Navigation, Footer, and Chatwoot Shell

**Files:**
- Create: `website/src/components/Header.tsx`
- Create: `website/src/components/Footer.tsx`
- Create: `website/src/components/ChatwootWidget.tsx`
- Create: `website/src/components/SectionHeading.tsx`
- Modify: `website/src/app/layout.tsx`
- Modify: `website/src/app/globals.css`

- [ ] **Step 1: Create layout components**

Create `website/src/components/Header.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Header() {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="DDU MEDIA 首页">
          <Image src="/ddu-logo.png" alt="" width={40} height={40} priority />
          <span>DDU MEDIA</span>
        </Link>
        <nav className="main-nav" aria-label="主导航">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="nav-cta" href={siteConfig.primaryCta.href}>
          {siteConfig.primaryCta.label}
        </Link>
      </div>
    </header>
  );
}
```

Create `website/src/components/Footer.tsx`:

```tsx
import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>DDU MEDIA</strong>
          <p>帮助中小企业统一管理数字营销资产，建立持续获客系统。</p>
        </div>
        <div className="footer-links">
          {siteConfig.footerLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
```

Create `website/src/components/ChatwootWidget.tsx`:

```tsx
"use client";

import { useEffect } from "react";

export function ChatwootWidget() {
  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL;
    const websiteToken = process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN;

    if (!baseUrl || !websiteToken || document.getElementById("chatwoot-sdk")) {
      return;
    }

    window.chatwootSettings = { hideMessageBubble: false, position: "right", locale: "zh_CN" };

    const script = document.createElement("script");
    script.id = "chatwoot-sdk";
    script.src = `${baseUrl.replace(/\/$/, "")}/packs/js/sdk.js`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      window.chatwootSDK?.run({ websiteToken, baseUrl });
    };
    document.body.appendChild(script);
  }, []);

  return <div className="chatwoot-fallback" aria-hidden="true">有问题？先留言</div>;
}

declare global {
  interface Window {
    chatwootSettings?: Record<string, unknown>;
    chatwootSDK?: {
      run: (config: { websiteToken: string; baseUrl: string }) => void;
    };
  }
}
```

Create `website/src/components/SectionHeading.tsx`:

```tsx
export function SectionHeading({ eyebrow, title, body }: { eyebrow?: string; title: string; body?: string }) {
  return (
    <div className="section-heading">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}
```

- [ ] **Step 2: Wire layout**

Modify `website/src/app/layout.tsx` so `Header`, `Footer`, and `ChatwootWidget` wrap every page.

Expected body shape:

```tsx
<body>
  <JsonLd data={organizationJsonLd()} />
  <JsonLd data={websiteJsonLd()} />
  <Header />
  {children}
  <Footer />
  <ChatwootWidget />
</body>
```

- [ ] **Step 3: Add layout CSS**

Append to `website/src/app/globals.css`:

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid var(--color-line);
  backdrop-filter: blur(12px);
}

.nav-inner {
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand,
.main-nav,
.footer-links {
  display: flex;
  align-items: center;
  gap: 16px;
}

.brand {
  font-weight: 700;
  color: var(--color-navy);
}

.main-nav {
  color: var(--color-muted);
}

.nav-cta,
.button-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 18px;
  border-radius: var(--radius);
  background: var(--color-orange);
  color: var(--color-white);
  font-weight: 700;
}

.site-footer {
  padding: 48px 0;
  background: var(--color-navy);
  color: var(--color-white);
}

.footer-grid {
  display: flex;
  justify-content: space-between;
  gap: 32px;
}

.section-heading {
  max-width: 720px;
  margin-bottom: 32px;
}

.section-heading h2 {
  margin: 0;
  font-size: clamp(28px, 4vw, 48px);
  line-height: 1.12;
}

.section-heading p {
  color: var(--color-muted);
  line-height: 1.8;
}

.eyebrow {
  color: var(--color-orange);
  font-weight: 700;
}

.chatwoot-fallback {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 30;
  padding: 12px 16px;
  border-radius: 999px;
  background: var(--color-navy);
  color: var(--color-white);
  box-shadow: 0 12px 36px rgba(11, 20, 100, 0.22);
  font-size: 14px;
}

@media (max-width: 760px) {
  .nav-inner {
    min-height: auto;
    padding: 14px 0;
    flex-wrap: wrap;
  }

  .main-nav {
    order: 3;
    width: 100%;
    justify-content: space-between;
  }

  .footer-grid {
    flex-direction: column;
  }
}
```

- [ ] **Step 4: Verify**

Run:

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 5: Commit**

```bash
git add website/src/components website/src/app/layout.tsx website/src/app/globals.css
git commit -m "Add DDU website layout shell"
```

---

### Task 5: Implement Homepage Sections and Static Hero Visual

**Files:**
- Create: `website/src/components/HeroSystemVisual.tsx`
- Create: `website/src/components/ComparisonTable.tsx`
- Create: `website/src/components/FAQList.tsx`
- Modify: `website/src/app/page.tsx`
- Modify: `website/src/app/globals.css`

- [ ] **Step 1: Create visual and content components**

Create `website/src/components/HeroSystemVisual.tsx`:

```tsx
const nodes = ["网站", "Google", "评价", "内容", "社媒", "广告", "数据"];

export function HeroSystemVisual() {
  return (
    <div className="hero-visual" aria-label="数字资产整合成持续获客系统示意图">
      <div className="hero-center">持续获客系统</div>
      <div className="hero-node-grid">
        {nodes.map((node) => (
          <span key={node} className="hero-node">{node}</span>
        ))}
      </div>
      <div className="hero-outcomes">
        <span>更多曝光</span>
        <span>更多信任</span>
        <span>更多有效咨询</span>
      </div>
    </div>
  );
}
```

Create `website/src/components/ComparisonTable.tsx`:

```tsx
export function ComparisonTable({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <div className="comparison-table">
      <div className="comparison-head">普通营销服务</div>
      <div className="comparison-head ddu">DDU MEDIA</div>
      {rows.map(([ordinary, ddu]) => (
        <div className="comparison-row" key={ordinary}>
          <p>{ordinary}</p>
          <p>{ddu}</p>
        </div>
      ))}
    </div>
  );
}
```

Create `website/src/components/FAQList.tsx`:

```tsx
export function FAQList({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="faq-list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Implement homepage**

Modify `website/src/app/page.tsx` to render:

- Hero.
- Pain cards.
- Comparison table.
- Methodology steps.
- Service modules.
- Resource download section with text and a link to `/resources`.
- Case block.
- About block.
- Blog teaser.
- FAQ.
- Final assessment section with the `id="assessment"` anchor and contact copy; Task 8 replaces the contact copy with the working form.

Use `homeContent` for all copy.

- [ ] **Step 3: Add homepage CSS**

Append CSS for:

- `.hero-section`
- `.hero-grid`
- `.hero-visual`
- `.hero-node`
- `.hero-outcomes`
- `.content-section`
- `.card-grid`
- `.method-grid`
- `.service-grid`
- `.faq-list`

Keep cards at `border-radius: var(--radius)`.

- [ ] **Step 4: Verify**

Run:

```bash
npm run build
```

Expected: build succeeds and homepage renders without missing imports.

- [ ] **Step 5: Commit**

```bash
git add website/src/app/page.tsx website/src/components website/src/app/globals.css
git commit -m "Build DDU homepage content sections"
```

---

### Task 6: Implement the Six-Month Scroll Animation

**Files:**
- Create: `website/src/components/SixMonthSystemAnimation.tsx`
- Modify: `website/src/app/page.tsx`
- Modify: `website/src/app/globals.css`

- [ ] **Step 1: Create animation component**

Create `website/src/components/SixMonthSystemAnimation.tsx`:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { homeContent } from "@/content/home";

const modules = ["网站", "Google", "评价", "内容", "社媒", "广告", "数据"];

export function SixMonthSystemAnimation() {
  const ref = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    function update() {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (viewport - rect.top) / (rect.height + viewport * 0.25)));
      const nextIndex = Math.min(homeContent.sixMonth.stages.length - 1, Math.floor(progress * homeContent.sixMonth.stages.length));
      setActiveIndex(nextIndex);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={ref} className="timeline-section" aria-labelledby="six-month-title">
      <div className="container timeline-grid">
        <div>
          <p className="eyebrow">6个月系统建设示意</p>
          <h2 id="six-month-title">{homeContent.sixMonth.title}</h2>
          <p>{homeContent.sixMonth.subtitle}</p>
          <p className="disclaimer">{homeContent.sixMonth.disclaimer}</p>
          <a className="button-primary" href={homeContent.sixMonth.cta.href}>
            {homeContent.sixMonth.cta.label}
          </a>
        </div>
        <div className="system-stage" data-stage={activeIndex + 1}>
          <div className="system-core">
            <span>{homeContent.sixMonth.stages[activeIndex].month}</span>
            <strong>{homeContent.sixMonth.stages[activeIndex].text}</strong>
          </div>
          <div className="system-modules">
            {modules.map((module, index) => (
              <span key={module} className={index <= activeIndex + 1 ? "is-active" : ""}>
                {module}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Insert homepage animation**

Modify `website/src/app/page.tsx`:

```tsx
import { SixMonthSystemAnimation } from "@/components/SixMonthSystemAnimation";
```

Render `<SixMonthSystemAnimation />` immediately after the hero section. This is the first time the animation component appears on the homepage.

- [ ] **Step 3: Add animation CSS**

Append to `website/src/app/globals.css`:

```css
.timeline-section {
  min-height: 160vh;
  padding: 96px 0;
  background: var(--color-soft);
}

.timeline-grid {
  position: sticky;
  top: 96px;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 48px;
  align-items: center;
}

.system-stage {
  min-height: 520px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-white);
  display: grid;
  place-items: center;
  padding: 32px;
}

.system-core {
  width: 220px;
  min-height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 31, 0.18), rgba(11, 20, 100, 0.08));
  border: 2px solid var(--color-orange);
  display: grid;
  place-items: center;
  text-align: center;
  padding: 24px;
  color: var(--color-navy);
}

.system-core span {
  font-weight: 700;
  color: var(--color-orange);
}

.system-modules {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.system-modules span {
  padding: 10px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  color: var(--color-muted);
  transition: 220ms ease;
}

.system-modules span.is-active {
  border-color: var(--color-orange);
  color: var(--color-navy);
  background: rgba(255, 90, 31, 0.08);
}

.disclaimer {
  font-size: 14px;
  color: var(--color-muted);
}

@media (max-width: 760px) {
  .timeline-section {
    min-height: auto;
  }

  .timeline-grid {
    position: static;
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Verify**

Run:

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 5: Commit**

```bash
git add website/src/components/SixMonthSystemAnimation.tsx website/src/app/page.tsx website/src/app/globals.css
git commit -m "Add six-month marketing system animation"
```

---

### Task 7: Implement Resources, Blog, Privacy, and Terms Pages

**Files:**
- Create: `website/src/components/BlogCard.tsx`
- Modify: `website/src/app/resources/page.tsx`
- Modify: `website/src/app/blog/page.tsx`
- Modify: `website/src/app/blog/[slug]/page.tsx`
- Modify: `website/src/app/privacy/page.tsx`
- Modify: `website/src/app/terms/page.tsx`
- Modify: `website/src/app/globals.css`

- [ ] **Step 1: Create page route files**

Create `website/src/app/resources/page.tsx`, `website/src/app/blog/page.tsx`, `website/src/app/blog/[slug]/page.tsx`, `website/src/app/privacy/page.tsx`, and `website/src/app/terms/page.tsx`.

Each page must:

- Use one H1.
- Include metadata.
- Use content modules.
- Include breadcrumb JSON-LD on non-home pages.

- [ ] **Step 2: Implement BlogCard**

Create `website/src/components/BlogCard.tsx`:

```tsx
import Link from "next/link";

export function BlogCard({ post }: { post: { slug: string; title: string; excerpt: string; category: string } }) {
  return (
    <article className="blog-card">
      <p className="eyebrow">{post.category}</p>
      <h3>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p>{post.excerpt}</p>
    </article>
  );
}
```

- [ ] **Step 3: Verify routes**

Run:

```bash
npm run build
```

Expected: build generates `/`, `/resources`, `/blog`, `/blog/why-ads-stop-working`, `/blog/website-traffic-no-inquiries`, `/blog/google-business-reviews-matter`, `/privacy`, and `/terms`.

- [ ] **Step 4: Commit**

```bash
git add website/src/app website/src/components/BlogCard.tsx website/src/app/globals.css
git commit -m "Add DDU resources blog and legal pages"
```

---

### Task 8: Implement Forms and Lead API

**Files:**
- Create: `website/src/lib/leadValidation.ts`
- Create: `website/src/tests/leadValidation.test.ts`
- Create: `website/src/app/api/leads/route.ts`
- Create: `website/src/components/AssessmentForm.tsx`
- Create: `website/src/components/DownloadForm.tsx`
- Modify: `website/src/app/page.tsx`
- Modify: `website/src/app/resources/page.tsx`

- [ ] **Step 1: Write validation tests**

Create `website/src/tests/leadValidation.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { validateLeadPayload } from "@/lib/leadValidation";

describe("validateLeadPayload", () => {
  it("accepts a valid assessment payload", () => {
    const result = validateLeadPayload({
      type: "assessment",
      company: "Acme Dental",
      contactName: "Scot",
      email: "scot@example.com",
      phone: "604-000-0000",
      website: "https://example.com",
      message: "想改善线上获客"
    });

    expect(result.ok).toBe(true);
  });

  it("rejects missing contact channels", () => {
    const result = validateLeadPayload({
      type: "assessment",
      company: "Acme Dental",
      contactName: "Scot"
    });

    expect(result.ok).toBe(false);
  });
});
```

- [ ] **Step 2: Implement lead validation**

Create `website/src/lib/leadValidation.ts`:

```ts
export type LeadPayload = {
  type: "assessment" | "download" | "subscription";
  company?: string;
  cityIndustry?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  website?: string;
  problem?: string;
  message?: string;
  subscribe?: boolean;
};

export type LeadValidationResult =
  | { ok: true; data: LeadPayload }
  | { ok: false; error: string };

export function validateLeadPayload(payload: unknown): LeadValidationResult {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "提交内容格式不正确。" };
  }

  const data = payload as LeadPayload;

  if (!["assessment", "download", "subscription"].includes(data.type)) {
    return { ok: false, error: "提交类型不正确。" };
  }

  if (!data.email && !data.phone) {
    return { ok: false, error: "请至少留下邮箱或电话。" };
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, error: "邮箱格式不正确。" };
  }

  return { ok: true, data };
}
```

- [ ] **Step 3: Implement API route**

Create `website/src/app/api/leads/route.ts`:

```ts
import { NextResponse } from "next/server";
import { validateLeadPayload } from "@/lib/leadValidation";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const result = validateLeadPayload(payload);

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        error: "线索提交暂未配置。请通过邮箱或微信联系我们。"
      },
      { status: 503 }
    );
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...result.data, submittedAt: new Date().toISOString() })
  });

  if (!response.ok) {
    return NextResponse.json({ ok: false, error: "提交失败，请稍后再试。" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
```

- [ ] **Step 4: Implement forms**

Create `AssessmentForm.tsx` and `DownloadForm.tsx` as client components that:

- Submit JSON to `/api/leads`.
- Display success or error message.
- Include fallback copy for email / WeChat if API returns 503.
- Include the privacy hint: `提交即表示你同意我们根据隐私政策联系你。订阅邮件可随时退订。`

- [ ] **Step 5: Wire forms into Home and Resources**

Homepage:

- Put `AssessmentForm` in final `#assessment` section.
- Keep primary CTA anchors pointing to `#assessment`.

Resources:

- Put `DownloadForm` near the downloadable checklist section.

- [ ] **Step 6: Verify**

Run:

```bash
npm run test -- leadValidation.test.ts
npm run build
```

Expected: validation tests pass; build succeeds.

- [ ] **Step 7: Commit**

```bash
git add website/src/lib/leadValidation.ts website/src/tests/leadValidation.test.ts website/src/app/api/leads website/src/components website/src/app
git commit -m "Add DDU lead capture forms"
```

---

### Task 9: Add Playwright Smoke Tests and Final QA

**Files:**
- Create: `website/tests/ddu-site.spec.ts`
- Modify: any CSS or component files needed to fix QA issues

- [ ] **Step 1: Write Playwright tests**

Create `website/tests/ddu-site.spec.ts`:

```ts
import { expect, test } from "@playwright/test";

test("homepage has primary message and CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "让客户更容易找到你、信任你、联系你" })).toBeVisible();
  await expect(page.getByRole("link", { name: "数字营销评估" }).first()).toBeVisible();
  await expect(page.getByText("6个月，你的数字营销系统开始持续获客")).toBeVisible();
});

test("resources page exposes FAQ content", async ({ page }) => {
  await page.goto("/resources");
  await expect(page.getByRole("heading", { name: "中小企业线上获客与营销资产管理资料库" })).toBeVisible();
  await expect(page.getByText("为什么我做了推广，客户还是不稳定？")).toBeVisible();
});

test("blog page lists insight articles", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { name: "DDU Insights" })).toBeVisible();
  await expect(page.getByText("为什么广告一停，客户就少了？")).toBeVisible();
});

test("legal pages are reachable", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByRole("heading", { name: "隐私政策" })).toBeVisible();
  await page.goto("/terms");
  await expect(page.getByRole("heading", { name: "使用条款" })).toBeVisible();
});
```

- [ ] **Step 2: Run full verification**

Run:

```bash
npm run test
npm run build
npm run test:e2e
```

Expected:

- Vitest tests pass.
- Next.js build succeeds.
- Playwright tests pass on desktop and mobile projects.

- [ ] **Step 3: Capture manual QA notes**

Open local site and check:

- Hero has no animation.
- Six-month animation starts immediately after Hero.
- Chatwoot is bottom-right and does not pop up.
- Navigation CTA is visible.
- Subscription is lightweight and not in Hero.
- Privacy and Terms are in footer only.
- FAQ appears on Home and Resources.

- [ ] **Step 4: Commit**

```bash
git add website
git commit -m "Add DDU website smoke tests"
```

---

### Task 10: Final Readiness Pass

**Files:**
- Modify only files needed to fix final verification issues.
- Update: `docs/superpowers/specs/2026-07-07-ddu-media-website-design.md` only if implementation decisions materially change the approved spec.

- [ ] **Step 1: Run final status check**

```bash
git status --short
```

Expected: clean working tree before final handoff or only intentional final fixes.

- [ ] **Step 2: Run final commands**

```bash
cd website
npm run test
npm run build
npm run test:e2e
```

Expected: all pass.

- [ ] **Step 3: Start local dev server for user review**

```bash
cd website
npm run dev -- --hostname 127.0.0.1 --port 3000
```

Expected: site available at `http://127.0.0.1:3000`.

- [ ] **Step 4: Final commit if there are fixes**

```bash
git add website docs/superpowers/specs/2026-07-07-ddu-media-website-design.md
git commit -m "Polish DDU MEDIA website"
```

Skip this commit if there are no changes after Task 9.

---

## Plan Self-Review

Spec coverage:

- Home page: Tasks 2, 5, 6, 8.
- Resources page and FAQ: Tasks 2, 7.
- Blog / DDU Insights: Tasks 2, 7.
- Privacy and Terms: Tasks 2, 7.
- SEO / GEO: Tasks 3, 7, 9.
- Chatwoot: Task 4.
- Forms and two-step lead flow foundation: Task 8.
- Six-month scroll animation: Task 6.
- Noto Sans SC / Inter strategy: Task 1 and Task 4 CSS/font setup, with final font implementation during layout work.
- No public calendar: Task 8 and page copy preserve form-first flow.

Plan scan:

- Implementation decisions that depend on real credentials are handled through environment variables and graceful fallback behavior.

Type consistency:

- Content modules use `homeContent`, `resourcesContent`, `resourceFaqGroups`, `blogPosts`, `privacyContent`, and `termsContent`.
- SEO utilities use `absoluteUrl`, `pageTitle`, and `pageDescription`.
- Structured data utilities use `organizationJsonLd`, `websiteJsonLd`, `breadcrumbJsonLd`, and `blogPostingJsonLd`.
- Lead handling uses `LeadPayload` and `validateLeadPayload`.
