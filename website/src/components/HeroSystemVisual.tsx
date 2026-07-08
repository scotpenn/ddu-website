"use client";

import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { growthOutcomeSignals, marketingAssetModules } from "@/content/visualSystem";

const nodePositions = [
  { x: "50%", y: "8%" },
  { x: "17%", y: "25%" },
  { x: "83%", y: "25%" },
  { x: "14%", y: "64%" },
  { x: "86%", y: "64%" },
  { x: "32%", y: "88%" },
  { x: "68%", y: "88%" }
];

export function HeroSystemVisual() {
  return (
    <div className="hero-visual" aria-label="持续获客系统示意图">
      <motion.div
        className="hero-visual-frame"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="hero-visual-topbar">
          <span>DDU MEDIA OS</span>
          <strong>Digital Asset Map</strong>
        </div>

        <div className="hero-map" role="img" aria-label="DDU MEDIA 将分散营销资产连接为持续获客系统">
          <motion.div
            className="hero-connection-ring"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          />
          <motion.div
            className="hero-connection-cross"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25 }}
          />

          {marketingAssetModules.map((module, index) => {
            const position = nodePositions[index];
            return (
              <motion.article
                className={`hero-node ${module.className}`}
                key={module.id}
                style={
                  {
                    "--x": position.x,
                    "--y": position.y
                  } as CSSProperties
                }
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.42, delay: 0.28 + index * 0.06 }}
              >
                <span>{module.shortLabel}</span>
                <strong>{module.label}</strong>
                <small>{module.heroHint}</small>
              </motion.article>
            );
          })}

          <motion.div
            className="hero-core-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.58 }}
          >
            <span>统一运营</span>
            <strong>持续获客系统</strong>
            <small>把分散动作变成可复盘的增长路径</small>
          </motion.div>
        </div>

        <div className="hero-signal-strip">
          {growthOutcomeSignals.map((signal, index) => (
            <motion.div
              className="hero-signal"
              key={signal.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.78 + index * 0.08 }}
            >
              <span>{signal.label}</span>
              <strong>{signal.metric}</strong>
            </motion.div>
          ))}
        </div>

        <p className="hero-visual-caption">
          你的所有数字资产散落各处，它们本应组成整体，为你的业务带来更多曝光、更多信任和更多有效咨询。
        </p>
      </motion.div>
    </div>
  );
}
