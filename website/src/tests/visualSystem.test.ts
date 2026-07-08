import { describe, expect, it } from "vitest";
import { growthStages } from "@/content/home";
import { growthOutcomeSignals, isKnownMarketingModule, marketingAssetModules } from "@/content/visualSystem";

describe("visual system resources", () => {
  it("defines the shared asset modules for the hero and six-month animation", () => {
    expect(marketingAssetModules.map((module) => module.label)).toEqual([
      "网站",
      "Google",
      "评价",
      "内容",
      "社媒",
      "广告",
      "数据"
    ]);
    expect(marketingAssetModules.every((module) => module.id && module.shortLabel && module.description)).toBe(true);
  });

  it("backs every monthly animation module with a known visual asset", () => {
    for (const stage of growthStages) {
      for (const module of stage.activeModules) {
        expect(isKnownMarketingModule(module)).toBe(true);
      }
    }
  });

  it("defines customer-facing growth signals for the visual story", () => {
    expect(growthOutcomeSignals.map((signal) => signal.label)).toEqual(["被看见", "被信任", "被联系"]);
    expect(growthOutcomeSignals.every((signal) => signal.description.length >= 8)).toBe(true);
  });
});
