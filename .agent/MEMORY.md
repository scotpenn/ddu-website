# DDU MEDIA Memory

> Current as of 2026-07-06.

## Current Decisions

| Topic | Decision |
|---|---|
| Customer-facing brand | **DDU MEDIA** |
| Legacy brand wording | `Expectation System · 数字营销` is historical/internal unless explicitly requested. |
| First client | Sasamat Dental |
| Richmond | Same client, new clinic. Not a separate client. |
| Appointment system | Client uses **Tracker**. |
| Notion role | Project management, customer management, and content management. |
| Notion operating page | `DDU MEDIA Operating System` at https://app.notion.com/p/scotpan/DDU-MEDIA-Operating-System-395c4735c23681c89a16ed2dbc9fa3a2?source=copy_link |
| Notion website page | `DDU MEDIA 官网建设` at https://app.notion.com/p/DDU-MEDIA-397c4735c23681198001c2541aaf6bfd |
| Notion website leads database | `Website Leads 官网线索` under `DDU MEDIA 官网建设`; local env uses `NOTION_CRM_DATA_SOURCE_ID`. |
| Final pricing source | `Sasamat-Dental-Pitch(yangyang).pptx` |
| One-time build | **$3,500 CAD** |
| Essential | **$900/month CAD** |
| Growth | **$1,500/month CAD** |
| Leading | **$2,800/month CAD** |
| Add-on campaign | From **$2,000 + ad spend** |
| Growth minimum term | Only 3 months when the client confirms campaign / activity planning. |

## Known Client Facts

- Sasamat Dental is located in West Point Grey / UBC area.
- The clinic has real offline credibility and existing reviews.
- Current materials use a Google rating baseline of about 4.2/5 with 71 reviews.
- Dr. Bin / Sean Xie is bilingual in English and Mandarin.
- The clinic's positioning opportunity is not just "Chinese dentist"; it is the combination of Point Grey / UBC location, Chinese communication, 7-day availability, and family/general dental services.
- Current website is a weak digital front door: title/meta issues, template traces, sitemap pollution, missing schema, limited service page structure, and unclear booking path.
- Tracker integration must be researched before finalizing booking UX.

## Notion Operating System

Created on 2026-07-06 under the DDU MEDIA Notion page.

Main page:

- `DDU MEDIA Operating System`: https://app.notion.com/p/scotpan/DDU-MEDIA-Operating-System-395c4735c23681c89a16ed2dbc9fa3a2?source=copy_link
- `DDU MEDIA 官网建设`: https://app.notion.com/p/DDU-MEDIA-397c4735c23681198001c2541aaf6bfd
- `Website Leads 官网线索`: lead-capture database under `DDU MEDIA 官网建设`.

Core databases:

- `Clients 客户`
- `Clinics / Locations 诊所地点`
- `Projects 项目`
- `Tasks 任务`
- `Campaigns 活动策划`
- `Content Calendar 内容日历`
- `Assets 资产库`
- `Research / Evidence 研究与证据`
- `SOP Library 标准流程`
- `Meetings / Decisions 会议与决策`

Dashboard views added:

- Current Tasks board.
- Publishing Calendar.
- Campaign Timeline.

Core relation fields added:

- Clinics / Locations -> Clients.
- Projects -> Clients and Clinics / Locations.
- Tasks -> Projects and Clients.
- Campaigns -> Clients, Projects, and Clinics / Locations.
- Content Calendar -> Campaigns, Projects, and Clients.
- Assets -> Clients, Projects, and Campaigns.
- Research / Evidence -> Clients, Projects, and Campaigns.
- Meetings / Decisions -> Clients and Projects.
- SOP Library -> Projects and Tasks.

Seed records include DDU MEDIA, Sasamat Dental, Point Grey clinic, Richmond new clinic, Sasamat foundation project, Richmond launch research, Blog/VLOG/short-video content ideas, evidence records, and initial SOP drafts.

Seed records keep readable text labels for client/project/campaign names. Relation fields are installed for ongoing Notion use and should be filled when turning seed records into active managed records.

## Sasamat Priorities

1. Align customer-facing pitch under DDU MEDIA and yangyang pricing.
2. Research Tracker booking integration.
3. Clean up public website baseline issues.
4. Define new website sitemap and core service pages.
5. Build bilingual content requirements.
6. Create GBP / review SOP with compliance-safe wording.
7. Define measurement: calls, forms, bookings, map clicks, GBP data, content output.

## Richmond Priorities

Richmond is a same-client new clinic launch.

Before campaign planning, verify:

- Exact location and neighborhood.
- Opening timeline.
- Competitor map by language, reviews, booking UX, services, and ads.
- Local Mandarin vs Cantonese mix around that specific area.
- High-value service wedge.
- Whether Sasamat trust assets can support Richmond without violating platform or compliance rules.

## Brand Memory

Brand files are in `marketing/`.

DDU MEDIA brand direction:

- Professional.
- Positive.
- Simple.
- Digital.
- Growth-oriented.

Core visual system from the UI guide:

- Navy: `#0B1464`
- Orange: `#FF5A1F`
- Black: `#111111`
- White: `#FFFFFF`
- Chinese font: 思源黑体
- English font: Inter
- Desktop grid: 12 columns
- Mobile grid: 4 columns
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 px

## Risks

- Old pitch decks contain outdated prices.
- Some files still contain old `Expectation System` customer-facing wording.
- Growth term can be misunderstood as always 3 months. It only applies when campaign is included.
- Richmond language positioning is weak unless backed by local competitor and demographic evidence.
- Notion can become a messy storage layer unless it is built as a proper operating system.
