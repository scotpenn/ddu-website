# DDU MEDIA 官网进度记录

> 日期：2026-07-08  
> 分支：`ddu-website-nextjs-motion`  
> 当前阶段：第一版中文官网 MVP 已成型，进入人工内容与版式检查阶段。

## 当前判断

官网已经从“概念讨论”推进到“可本地验证、可线上访问、可继续人工打磨”的状态。现阶段不应该继续扩 SEO、Resend、英文版、CMS 或更复杂的自动化；更重要的是先把中文内容、版式节奏、客户理解成本和 CTA 密度人工过一轮。

## 已完成

- 建立 Next.js 官网项目：`website/`
- 完成首页中文第一版：
  - Hero：让客户更容易找到你、信任你、联系你
  - 6 个月数字营销资产积累动画
  - 痛点区
  - 普通零散营销 vs DDU 统一运营系统对比
  - 方法论区
  - 服务模块
  - 资料下载区
  - 脱敏案例区
  - 关于 DDU 区
  - Blog / Insights 区
  - 初步评估表单区
- 完成 Resources 页面：
  - 方法论介绍
  - DIY 学习路径
  - 下载清单入口
  - FAQ
- 完成 Blog 页面和 3 篇种子文章：
  - 为什么广告一停，客户就少了？
  - 小企业网站为什么有流量但没人联系？
  - Google 商家评价为什么比你想象中更重要？
- 完成 Privacy / Terms 页面。
- 完成 Chatwoot 常驻右下角 widget；不自动弹窗。
- 完成 Notion 线索写入：
  - `Website Leads 官网线索`
  - 本地和线上 smoke 都验证过 `crm=delivered`
- 完成资源下载默认 HTML 文件：
  - `website/public/resources/smb-digital-marketing-asset-checklist.html`
- 完成 Vercel 项目创建和部署：
  - 项目：`ddu-media-website`
  - 当前默认地址：https://ddu-media-website.vercel.app
  - Vercel deployment 状态曾验证为 `Ready`
- 完成一轮头部和移动端版式整理：
  - logo/header 高度压缩
  - 导航显示改成中文：`资料库`、`文章`
  - 移动端保留 `DDU MEDIA` 品牌文字
  - 移动端 Hero 标题断行改善

## 最近提交

- `ae78935` `Polish website header and Chinese navigation labels`
- `1e77030` `Ignore Vercel local project files`
- `3b8c5f0` `Polish mobile Chatwoot spacing`
- `c70eb2a` `Complete DDU MEDIA website launch foundation`

注意：`ae78935` 这一轮头部/导航版式整理目前只在本地提交，尚未部署线上。

## 已验证

最近一轮本地验证结果：

- `npm test` 通过
- `npm run typecheck` 通过
- `npm run build` 通过
- `npm run smoke:local` 通过
- Playwright 看过桌面和移动端首屏

线上曾验证：

- `https://ddu-media-website.vercel.app` 首页返回 200
- 线上 smoke 曾通过 `/`、`/resources`、`/blog`、`/privacy`、`/terms`
- 线上轻订阅 smoke 曾成功写入 Notion

## 当前明确暂停项

以下内容按 Scot 最新指示暂停，不继续推进：

- Resend 邮件通知
- SEO / sitemap / robots / JSON-LD 深化
- 正式域名绑定
- 英文版
- CMS 化
- 客户 dashboard
- 广告 API / budget dashboard

Resend 当前状态仅作为背景记录：API key 可用，但发件域验证没有完成，邮件通知失败；Notion 写入不受影响。

## 当前未完成和风险

- 内容仍需要人工精修：
  - 语气是否过于概念化
  - 是否足够像中小企业主能立刻理解的话
  - 每一屏是否都明确回答“能不能带来客户”
- 视觉素材仍偏 MVP：
  - logo 图片本身白边较多，实际显示时图形偏小
  - 案例区目前是抽象渐变占位图
  - 微信二维码仍是占位块
- 下载资料是 HTML 初版，不是正式 PDF/精美版。
- Blog 三篇是种子文章，可以作为占位内容，但还不够形成内容资产。
- 最新本地版式提交尚未部署到 Vercel。
- `docs/design/` 目前是未跟踪目录，里面有设计草图和截图，尚未决定是否纳入版本库。

## 人工检查重点

建议人工先按这个顺序过一轮：

1. 首页 Hero
   - 标题是否够直接
   - 副标题是否让客户马上知道 DDU 做什么
   - CTA 是否需要保留两个，还是只保留一个主 CTA

2. 6 个月动画区
   - 客户是否能看懂“持续动作带来积累”
   - 月份文案是否太抽象
   - 是否需要更明确地展示咨询、来电、到店、表单等结果变化

3. 痛点和对比区
   - 是否真正打中“做了推广但没效果”的感受
   - 对比表是否过度贬低普通服务，还是保持专业

4. 方法论和服务区
   - 是否把“统一运营”讲清楚
   - 是否需要减少术语，例如 SEO / GEO / asset 等

5. Resources 页面
   - 是否适合 DIY 型客户
   - 是否需要补充“从哪里开始做”的更具体步骤

6. Blog 三篇文章
   - 文章是否有真实观点
   - 是否需要加入本地服务型企业的具体例子

7. 表单和联系方式
   - 字段是否足够筛选客户
   - 是否太长
   - 微信二维码位置和表达是否合适

## 下一步建议

短期不要继续扩功能。下一步应该是：

1. Scot 人工通读并批注文案。
2. 根据人工反馈做一轮内容精修。
3. 再做一次桌面/手机视觉检查。
4. 确认是否部署 `ae78935` 之后的新版本到 Vercel。
5. 再回头处理正式域名、SEO 和邮件通知。
