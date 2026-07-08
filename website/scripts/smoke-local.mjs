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

  console.log(
    `OK newsletter submission ${body.submissionId} delivery=${body.delivery} crm=${body.crmDelivery} notification=${body.notificationDelivery}`
  );
}
