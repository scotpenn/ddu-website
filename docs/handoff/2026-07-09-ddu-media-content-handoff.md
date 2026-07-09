# Handoff: DDU MEDIA 内容生产与 Notion 内容库

> 日期：2026-07-09  
> 接手对象：新的内容生产 session  
> 当前目标：规划并启动 DDU MEDIA 官网的 Resource 与 Blog 内容准备。  
> 当前不要做：网站代码改造、SEO 深化、Resend、正式域名、自动化部署、复杂 CMS。

## 一句话判断

DDU MEDIA 官网结构已经基本成型，下一步不是继续做技术，而是开始准备内容资产。内容分两条线：

1. **Blog**：持续发布观点文章，用于教育客户、沉淀搜索和品牌信任。
2. **Resource**：可下载资料 / lead magnet，用于留资和筛选高意向客户。

这两条线不要混在一起。Blog 是文章；Resource 是“页面介绍 + 可下载文件 + 留资表单 + 文件版本管理”。

## 必读上下文

接手前先读：

- `.agent/AGENTS.md`
- `.agent/README.md`
- `.agent/PROJECT_INTENT.md`
- `.agent/MEMORY.md`
- `.agent/GLOBAL_STRUCTURE.md`
- `.agent/OPERATING_PRINCIPLES.md`
- `docs/progress/2026-07-08-ddu-media-website-progress.md`
- `docs/handoff/2026-07-08-ddu-media-website-handoff.md`

外部参考文件：

```text
/Users/scotpan/Documents/Claude/Projects/Sanmu Media Website/docs/content-ops/SOP_Notion博客发布与自动抓取.md
```

该文件是 Sanmu Media 的 Notion 博客发布 SOP。接手 session 如需读取，需要请求这个单文件权限。

## 当前决策

- 内容系统先简化，不要一上来做复杂 CMS。
- Notion 可以作为内容工作台和未来内容源。
- Blog 至少先准备 **5 到 8 篇**。
- Resource 和 Blog 分开设计。
- Blog 内容生成可以另开 session 做。
- Resource 生产也可以另开 session 做，因为它需要实际文件下载。
- 当前阶段先做内容规划、字段设计和生产清单，不要动网站发布系统。

## DDU 内容定位

DDU MEDIA 的核心表达：

- 不是传统广告公司。
- 不是零散做图、发帖、建站。
- 是中小企业的外包数字营销运营团队。
- 帮客户统一管理网站、搜索、评价、内容、广告和数据。
- 目标是让客户更容易找到你、信任你、联系你。
- 长期价值是把零散推广沉淀成可复利的线上营销资产。

文案要求：

- 用中小企业主听得懂的话。
- 少讲抽象概念，多讲具体场景。
- 避免过度承诺，不写“保证带来多少客户”。
- 不要把预算管理作为主卖点。
- 不要一开始就把 SEO / GEO 讲得太技术。

## Blog 工作流：简化版

### 目的

Blog 用来持续输出 DDU 的判断力，让潜在客户理解：

- 为什么自己做线上推广会分散失控。
- 为什么广告不是唯一答案。
- 为什么网站、Google 商家、评价、内容、数据要一起运营。
- 为什么 DIY 可以尝试，但长期执行通常需要外包团队。

### Notion Board 建议字段

Board 名称建议：

```text
DDU Insights / Blog 内容库
```

最小字段：

| 字段 | 类型 | 说明 |
|---|---|---|
| `Title CN` | Title | 中文标题 |
| `Slug` | Text | 英文小写连字符 URL |
| `Status` | Select | `Idea` / `Draft` / `Review` / `Ready` / `Published` / `Archived` |
| `Category` | Select | 内容分类 |
| `Excerpt CN` | Text | 列表摘要 |
| `Body CN` | Page Body | 正文 |
| `Tags` | Multi-select | 主题标签 |
| `Publish Date` | Date | 发布时间 |
| `Owner` | Person/Text | 作者或负责人 |
| `Notes` | Text | 内部备注 |

英文相关字段先不强制。可以后面再加：

- `Title EN`
- `Excerpt EN`
- `Body EN`

### 状态规则

网站未来只读取：

```text
Status = Published
```

当前阶段可以先人工管理，不需要自动抓取。

### 首批 Blog 选题建议

先准备 5 到 8 篇，建议从这些里面选：

1. 为什么广告一停，客户就少了？
2. 小企业网站为什么有流量但没人联系？
3. Google 商家评价为什么比你想象中更重要？
4. 中小企业为什么线上推广越做越散？
5. 小企业自己做内容，最容易卡在哪里？
6. 什么是线上营销资产？为什么它比单次广告更重要？
7. 网站、社媒、Google、广告为什么不能各做各的？
8. 什么时候该自己做 marketing，什么时候该外包？

### 每篇文章建议结构

每篇不需要太长，第一批先控制在可读范围内：

```text
标题
一句话摘要
客户真实痛点
为什么会这样
错误做法
更好的做法
DDU 的观点
轻 CTA：如果你想先检查自己的情况，可以下载清单 / 提交初步评估
```

## Resource 工作流：简化版

### 目的

Resource 是 lead magnet，不是普通文章。它的目标是：

- 给客户一个实用工具。
- 让客户愿意留下邮箱或基本信息。
- 筛选有耐心、有实际需求的客户。
- 帮 DDU 判断客户目前的线上营销基础。

### 当前已有资源

已有 MVP 文件：

```text
website/public/resources/smb-digital-marketing-asset-checklist.html
```

标题：

```text
中小企业线上营销资产自检清单
```

当前状态：HTML 初版，可用但不够正式。后续应该做成更适合下载/分享的 PDF 或设计版。

### Notion Resource Board 建议字段

Board 名称建议：

```text
DDU Resources / 资料库
```

最小字段：

| 字段 | 类型 | 说明 |
|---|---|---|
| `Title CN` | Title | 资料名称 |
| `Slug` | Text | 资料页面或文件标识 |
| `Status` | Select | `Idea` / `Draft` / `Design` / `Ready` / `Published` / `Archived` |
| `Resource Type` | Select | Checklist / Guide / Template / Worksheet |
| `Gated` | Checkbox | 是否需要留资下载 |
| `File URL` | URL | Cloudinary 或网站 public 文件地址 |
| `Version` | Text | 例如 `v1.0` |
| `Excerpt CN` | Text | 资料说明 |
| `Landing Copy` | Page Body | 下载区或资源页介绍 |
| `Form Fields` | Multi-select/Text | 需要收集哪些字段 |
| `Owner` | Person/Text | 负责人 |
| `Notes` | Text | 内部备注 |

### 首批 Resource 建议

优先做 1 个，不要同时开太多：

1. **中小企业线上营销资产自检清单**
   - 类型：Checklist
   - 目标：让客户检查网站、Google、评价、内容、社媒、广告、数据是否形成系统。
   - 用途：首页和 Resources 页面主下载资料。

后续候选：

2. 小企业线上媒体矩阵搭建清单
3. 小红书账号启动检查表
4. Google 商家资料优化清单
5. 每月数字营销复盘模板

### Resource 交付物

每个 Resource 至少要有：

- 资料标题
- 资料说明
- 适合谁下载
- 下载前表单字段
- 文件正文
- 文件格式：PDF 优先
- 文件版本号
- 文件存放地址
- 对应 CTA 文案

## 自动化暂缓

Sanmu 的模式可以参考，但 DDU 先不要完整照搬。

暂不做：

- 每小时自动抓取
- Notion block 完整渲染
- 中英文双语自动发布
- Markdown 导入脚本
- 复杂 deploy hook

后续真正要做自动化时，再考虑：

- Next.js 通过 Notion API 读取 `Published` 内容
- `revalidate = 3600`
- Blog 和 Resource 分别读取不同数据库
- Resource 文件从 `File URL` 读取
- Notion 只管元数据和正文，不一定管文件存储

## 接手 session 的推荐任务

不要先写代码。建议按顺序做：

1. 确认 Blog 和 Resource 两个 Notion Board 的字段。
2. 输出首批 5 到 8 篇 Blog 的标题、摘要、目标读者和文章大纲。
3. 选定第一份 Resource：`中小企业线上营销资产自检清单`。
4. 把这份 Resource 扩成正式下载文件的大纲。
5. 再决定是否需要生成 PDF、Canva、HTML 或其他格式。

## 当前不要碰的事项

- 不要继续 Resend。
- 不要做 SEO 技术优化。
- 不要部署网站。
- 不要绑定正式域名。
- 不要改官网代码，除非 Scot 明确要求。
- 不要一次性设计太复杂的 CMS。

## 成功标准

这一阶段完成后，应该得到：

- 一个清晰的 Blog 内容库字段设计。
- 一个清晰的 Resource 内容库字段设计。
- 5 到 8 篇 Blog 选题和大纲。
- 第一份 Resource 的完整生产 brief。
- 下一步是否进入 Notion 建库 / 内容写作 / 文件设计的判断。
