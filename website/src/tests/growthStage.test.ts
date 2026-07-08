import { describe, expect, it } from "vitest";
import { getGrowthStageIndex } from "@/lib/growthStage";

describe("getGrowthStageIndex", () => {
  it("maps scroll progress to the expected six-month story stage", () => {
    expect(getGrowthStageIndex(0)).toBe(0);
    expect(getGrowthStageIndex(0.19)).toBe(0);
    expect(getGrowthStageIndex(0.2)).toBe(1);
    expect(getGrowthStageIndex(0.42)).toBe(2);
    expect(getGrowthStageIndex(0.68)).toBe(3);
    expect(getGrowthStageIndex(0.88)).toBe(4);
    expect(getGrowthStageIndex(1)).toBe(4);
  });

  it("clamps progress outside the normal 0 to 1 range", () => {
    expect(getGrowthStageIndex(-1)).toBe(0);
    expect(getGrowthStageIndex(2)).toBe(4);
  });
});
