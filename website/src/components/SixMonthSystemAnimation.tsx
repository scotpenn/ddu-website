"use client";

import type { CSSProperties } from "react";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { growthStages } from "@/content/home";
import { growthOutcomeSignals, marketingAssetModules } from "@/content/visualSystem";
import { getGrowthStageIndex } from "@/lib/growthStage";

const nodePositions = [
  { x: "50%", y: "5%" },
  { x: "16%", y: "24%" },
  { x: "84%", y: "24%" },
  { x: "13%", y: "64%" },
  { x: "87%", y: "64%" },
  { x: "33%", y: "91%" },
  { x: "67%", y: "91%" }
];

const outcomeLevels = [
  [22, 10, 6],
  [38, 20, 12],
  [58, 46, 28],
  [78, 62, 48],
  [92, 82, 70]
];

export function SixMonthSystemAnimation() {
  const ref = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = growthStages[activeIndex];
  const activeModules = new Set(activeStage.activeModules);
  const activeOutcomeLevels = outcomeLevels[activeIndex];
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const coreScale = useTransform(smoothProgress, [0, 1], [0.88, 1.08]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActiveIndex(getGrowthStageIndex(latest));
  });

  return (
    <section ref={ref} className="section section-soft six-month-section">
      <div className="container">
        <div className="section-heading centered">
          <span>系统成长路线图</span>
          <h2>6个月，你的数字营销系统开始持续获客</h2>
          <p>不是每个月多做几个零散动作，而是让网站、搜索、评价、内容、广告和数据逐步联动。</p>
        </div>

        <div className="growth-layout">
          <div className="growth-timeline">
            {growthStages.map((stage, index) => (
              <button
                className={`growth-step ${index <= activeIndex ? "is-active" : ""}`}
                key={stage.month}
                type="button"
                onClick={() => setActiveIndex(index)}
              >
                <span className="growth-dot">{String(index + 1).padStart(2, "0")}</span>
                <span className="growth-copy">
                  <strong>{stage.month}</strong>
                  <b>{stage.title}</b>
                  <small>{stage.description}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="growth-stage-card">
            <div className="progress-line" aria-hidden="true">
              <motion.span style={{ scaleX: smoothProgress }} />
            </div>
            <div className="growth-system-visual" aria-label={`${activeStage.month} 资产联动状态`}>
              <div className="growth-orbit" aria-hidden="true">
                <div className="growth-orbit-ring" />
                <motion.div className="growth-core" style={{ scale: coreScale }}>
                  <strong>{activeStage.title}</strong>
                  <span>{activeStage.month}</span>
                </motion.div>
                {marketingAssetModules.map((module, index) => {
                  const position = nodePositions[index];
                  const isActive = activeModules.has(module.label);

                  return (
                    <motion.div
                      className={`growth-module ${module.className} ${isActive ? "is-on" : ""}`}
                      key={module.id}
                      style={
                        {
                          "--x": position.x,
                          "--y": position.y
                        } as CSSProperties
                      }
                      animate={{
                        opacity: isActive ? 1 : 0.34,
                        scale: isActive ? 1 : 0.94
                      }}
                      transition={{ duration: 0.28 }}
                    >
                      <span>{module.shortLabel}</span>
                      <strong>{module.label}</strong>
                    </motion.div>
                  );
                })}
              </div>

              <div className="growth-signal-board">
                {growthOutcomeSignals.map((signal, index) => (
                  <div className="growth-signal" key={signal.label}>
                    <div>
                      <span>{signal.label}</span>
                      <strong>{signal.metric}</strong>
                    </div>
                    <small>{signal.description}</small>
                    <em>
                      <motion.i
                        animate={{ scaleX: activeOutcomeLevels[index] / 100 }}
                        transition={{ duration: 0.36, ease: "easeOut" }}
                      />
                    </em>
                  </div>
                ))}
              </div>
            </div>

            <div className="module-grid">
              {marketingAssetModules.map((module) => (
                <motion.div
                  className={`module-chip ${activeModules.has(module.label) ? "is-on" : ""}`}
                  key={module.id}
                  animate={{
                    opacity: activeModules.has(module.label) ? 1 : 0.42,
                    y: activeModules.has(module.label) ? 0 : 6
                  }}
                  transition={{ duration: 0.28 }}
                >
                  {module.label}
                </motion.div>
              ))}
            </div>

            <p className="growth-note">这是资产建设过程示意，不是结果承诺。实际效果取决于行业、竞争、现有基础和执行周期。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
