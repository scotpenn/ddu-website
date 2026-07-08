# Handoff: DDU MEDIA 官网内容与版式阶段

> 日期：2026-07-08  
> 接手目标：等待 Scot 人工检查后，继续做中文官网内容和版式打磨。  
> 当前不要推进：Resend、SEO、正式域名、英文版、CMS、dashboard。

## 必读上下文

开始前先读：

- `.agent/AGENTS.md`
- `.agent/README.md`
- `.agent/PROJECT_INTENT.md`
- `.agent/MEMORY.md`
- `.agent/GLOBAL_STRUCTURE.md`
- `.agent/OPERATING_PRINCIPLES.md`
- `docs/progress/2026-07-08-ddu-media-website-progress.md`

项目规则：

- 对外品牌是 **DDU MEDIA**。
- 正常沟通和官网第一版文案以中文为主。
- 不要把 DDU 讲成传统广告公司。
- 核心定位是：帮助中小企业统一运营数字营销资产，让线上推广从零散动作变成持续获客系统。
- 不要过度承诺结果，不写保证排名、保证客户量、保证转化。

## 当前工作区状态

- 分支：`ddu-website-nextjs-motion`
- 官网目录：`website/`
- 当前线上默认地址：https://ddu-media-website.vercel.app
- 最新本地提交：`ae78935 Polish website header and Chinese navigation labels`
- 最新本地提交尚未部署线上。
- `docs/design/` 是未跟踪目录，先不要处理，除非 Scot 明确要求。

## 主要文件地图

内容源：

- `website/src/content/home.ts`

页面：

- `website/src/app/page.tsx`
- `website/src/app/resources/page.tsx`
- `website/src/app/blog/page.tsx`
- `website/src/app/blog/[slug]/page.tsx`
- `website/src/app/privacy/page.tsx`
- `website/src/app/terms/page.tsx`

组件：

- `website/src/components/Header.tsx`
- `website/src/components/Footer.tsx`
- `website/src/components/SixMonthSystemAnimation.tsx`
- `website/src/components/HeroSystemVisual.tsx`
- `website/src/components/DownloadForm.tsx`
- `website/src/components/AssessmentForm.tsx`
- `website/src/components/NewsletterForm.tsx`
- `website/src/components/ChatwootWidget.tsx`

样式：

- `website/src/app/globals.css`

验证：

- `website/scripts/smoke-local.mjs`
- `website/LAUNCH_CHECKLIST.md`

## 当前功能状态

工作正常：

- 首页、Resources、Blog、Privacy、Terms
- 6 个月动画区
- Chatwoot 常驻右下角，不自动弹窗
- 下载表单
- 轻订阅表单
- 初步评估表单
- Notion 线索写入
- 本地构建与测试

有意暂缓：

- Resend 邮件通知
- SEO 深化
- 正式域名
- 英文版

## 最近一次验证记录

在 `website/` 下执行过：

```bash
npm test
npm run typecheck
npm run build
npm run smoke:local
```

结果均通过。

Playwright 检查过：

- 桌面首页首屏
- 手机首页首屏
- 手机端 Chatwoot 不遮挡关键 CTA

## 人工回来后的处理流程

Scot 人工检查后，优先按这个流程接：

1. 先收集 Scot 的逐段反馈，不急着改代码。
2. 把反馈归类为：
   - 文案语气
   - 信息层级
   - 版式/移动端
   - CTA 和表单
   - Resources / Blog 深度
3. 只改内容和格式，不碰 Resend/SEO/域名。
4. 优先修改 `website/src/content/home.ts`，再改页面或样式。
5. 每一轮改动后本地验证：

```bash
cd website
npm test
npm run typecheck
npm run build
npm run smoke:local
```

6. 用 Playwright 看：
   - 桌面首页首屏
   - 手机首页首屏
   - Resources 页面
   - Blog 列表和任意一篇文章
   - 评估表单区
7. 通过后再提交。
8. 不要部署线上，除非 Scot 明确说可以部署。

## 内容打磨重点

首页：

- Hero 要继续保持直接，不要回到抽象概念。
- “让客户更容易找到你、信任你、联系你”目前方向正确。
- 需要检查副标题是否太长，是否能更像企业主语言。

6 个月动画：

- 要让客户直观看到“持续动作产生积累”。
- 可以更明确地表达：
  - 曝光增加
  - 信任增加
  - 咨询入口更清晰
  - 来电/表单/到店机会增加
- 继续保留“不做结果承诺”的说明。

对比区：

- 保持差异化，但不要显得攻击同行。
- 重点是“零散动作”和“统一运营”的区别。

Resources：

- 这里可以更理论一点，但仍要落到企业主能执行。
- 适合 DIY 客户，所以要有检查清单、顺序、判断标准。

Blog：

- 三篇种子文章可以继续扩。
- 每篇最好加入更具体的小企业场景，而不是只讲原则。

表单：

- 当前策略是先收集初步信息，再由 DDU 主动联系。
- 不做公开 calendar 随便约。
- 微信二维码目前是占位，需要后续替换真实图。

## 已知注意事项

- 不要再继续 Resend，除非 Scot 明确恢复。
- 不要现在做 SEO 系统化处理；Scot 已明确说 SEO 最后搞。
- 不要直接部署线上。
- 不要把预算管理作为官网主要卖点。
- 不要把 DDU 写成“帮你发帖/做图/建站”的零散服务。
- 不要承诺“6 个月一定带来多少客户”。

## 如果需要本地预览

```bash
cd website
npm run build
npm run start -- --hostname 127.0.0.1 --port 3001
```

打开：

```text
http://127.0.0.1:3001
```

完成后记得停止本地服务。

## 如果未来要部署

部署前必须确认 Scot 同意。部署命令在 `website/` 下执行：

```bash
vercel --prod --yes
```

部署后检查：

```bash
SMOKE_BASE_URL=https://ddu-media-website.vercel.app npm run smoke:local
```

当前不建议自动部署，先完成人工内容确认。
