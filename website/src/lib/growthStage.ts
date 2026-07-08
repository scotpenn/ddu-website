export const growthStageThresholds = [0, 0.2, 0.4, 0.65, 0.85] as const;

export function getGrowthStageIndex(progress: number): number {
  const safeProgress = Math.min(1, Math.max(0, progress));

  for (let index = growthStageThresholds.length - 1; index >= 0; index -= 1) {
    if (safeProgress >= growthStageThresholds[index]) {
      return index;
    }
  }

  return 0;
}
