export type MarketingAssetModule = {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  heroHint: string;
  className: string;
};

export type GrowthOutcomeSignal = {
  label: string;
  metric: string;
  description: string;
};

export const marketingAssetModules: MarketingAssetModule[] = [
  {
    id: "website",
    label: "网站",
    shortLabel: "Web",
    description: "服务页面、FAQ、联系入口和转化路径",
    heroHint: "承接客户",
    className: "module-website"
  },
  {
    id: "google",
    label: "Google",
    shortLabel: "GBP",
    description: "Google 商家、本地搜索和地图入口",
    heroHint: "本地曝光",
    className: "module-google"
  },
  {
    id: "reviews",
    label: "评价",
    shortLabel: "Trust",
    description: "客户评价、信任信号和口碑沉淀",
    heroHint: "建立信任",
    className: "module-reviews"
  },
  {
    id: "content",
    label: "内容",
    shortLabel: "Content",
    description: "文章、FAQ、短内容和服务说明",
    heroHint: "持续被理解",
    className: "module-content"
  },
  {
    id: "social",
    label: "社媒",
    shortLabel: "Social",
    description: "社交平台内容节奏和品牌触点",
    heroHint: "保持存在感",
    className: "module-social"
  },
  {
    id: "ads",
    label: "广告",
    shortLabel: "Ads",
    description: "阶段性放大曝光和活动推广",
    heroHint: "加速流量",
    className: "module-ads"
  },
  {
    id: "data",
    label: "数据",
    shortLabel: "Data",
    description: "线索、流量、转化和月度复盘",
    heroHint: "指导调整",
    className: "module-data"
  }
];

export const growthOutcomeSignals: GrowthOutcomeSignal[] = [
  {
    label: "被看见",
    metric: "曝光入口",
    description: "搜索、地图、社媒和广告让客户先看到你"
  },
  {
    label: "被信任",
    metric: "信任资产",
    description: "网站内容、评价和案例让客户愿意继续了解"
  },
  {
    label: "被联系",
    metric: "有效咨询",
    description: "清楚的联系路径让流量更容易变成咨询"
  }
];

export const knownMarketingModuleLabels = new Set(marketingAssetModules.map((module) => module.label));

export function isKnownMarketingModule(label: string) {
  return knownMarketingModuleLabels.has(label);
}
