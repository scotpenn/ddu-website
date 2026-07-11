"use client";

import type { LucideIcon } from "lucide-react";
import {
  ChartNoAxesCombined,
  Network,
  PanelsTopLeft,
  SearchCheck,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

type WorkStage = {
  month: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

const workStages: WorkStage[] = [
  { month: 1, title: "诊断现状", description: "找出获客断点", icon: SearchCheck },
  { month: 2, title: "统一基础", description: "网站 · Google · 社媒 · 冷启动投流", icon: PanelsTopLeft },
  { month: 3, title: "持续积累", description: "内容 · 评价 · 搜索", icon: Sparkles },
  { month: 4, title: "开始联动", description: "广告 · 内容 · 网站", icon: TrendingUp },
  { month: 5, title: "优化复盘", description: "数据反馈 · 持续调整", icon: ChartNoAxesCombined },
  { month: 6, title: "形成系统", description: "线上资产协同获客", icon: Network }
];

const chartPoints = [
  { x: 70, y: 260 },
  { x: 210, y: 220 },
  { x: 350, y: 160 },
  { x: 490, y: 153 },
  { x: 630, y: 125 },
  { x: 770, y: 95 },
  { x: 910, y: 45 }
];

const linePath =
  "M70 260 C116 253 164 230 210 220 C256 210 304 164 350 160 C396 156 444 155 490 153 C536 151 584 132 630 125 C676 118 724 103 770 95 C816 87 864 53 910 45";
const areaPath = `${linePath} L910 280 L70 280 Z`;

export function SixMonthSystemAnimation() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });
  const storyProgress = useTransform(scrollYProgress, [0, 0.7, 1], [0, 1, 1]);
  const smoothProgress = useSpring(storyProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setProgress(Math.min(1, Math.max(0, latest)));
  });

  const displayProgress = reduceMotion ? 1 : progress;
  const activeMonth = Math.min(6, Math.floor(displayProgress * 6 + 0.001));
  const clipWidth = 70 + displayProgress * 840;

  return (
    <section ref={sectionRef} className="six-month-section" aria-labelledby="growth-title">
      <div className="growth-sticky-shell">
        <div className="container growth-dashboard">
          <header className="growth-header">
            <div>
              <span>DDU STUDIO · 6 MONTH SYSTEM</span>
              <h2 id="growth-title">持续运营，让数字资产逐月联动</h2>
            </div>
            <div className="growth-current" aria-live="polite">
              <span>当前阶段</span>
              <strong>MONTH {activeMonth}</strong>
            </div>
          </header>

          <div className="growth-work-grid" aria-label="六个月工作内容">
            {workStages.map((stage) => {
              const Icon = stage.icon;
              const isVisible = activeMonth >= stage.month;

              return (
                <motion.article
                  className={`growth-work-card ${isVisible ? "is-visible" : ""}`}
                  key={stage.month}
                  initial={false}
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    y: isVisible ? 0 : 14
                  }}
                  transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
                  aria-hidden={!isVisible}
                >
                  <span className="growth-work-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <div>
                    <small>MONTH {stage.month}</small>
                    <p>
                      <strong>{stage.title}</strong>
                      <span>{stage.description}</span>
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="growth-chart-wrap">
            <svg
              className="growth-chart"
              viewBox="0 0 1000 330"
              role="img"
              aria-label={`数字营销系统成熟度已推进到 Month ${activeMonth}`}
            >
              <defs>
                <linearGradient id="growth-area-gradient" x1="0" y1="35" x2="0" y2="280" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#30b891" stopOpacity="0.42" />
                  <stop offset="0.55" stopColor="#69cdb1" stopOpacity="0.2" />
                  <stop offset="1" stopColor="#bfe9dc" stopOpacity="0.04" />
                </linearGradient>
                <linearGradient id="growth-line-gradient" x1="70" y1="260" x2="910" y2="45" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#d5a94f" />
                  <stop offset="0.28" stopColor="#72b997" />
                  <stop offset="1" stopColor="#0d9978" />
                </linearGradient>
                <clipPath id="growth-progress-clip">
                  <rect x="0" y="0" width={clipWidth} height="300" />
                </clipPath>
                <filter id="growth-soft-shadow" x="-20%" y="-30%" width="140%" height="170%">
                  <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#16755e" floodOpacity="0.22" />
                </filter>
              </defs>

              {[40, 100, 160, 220, 280].map((y, index) => (
                <g key={y}>
                  <line x1="52" x2="930" y1={y} y2={y} className="growth-grid-line" />
                  <text x="42" y={y + 5} textAnchor="end" className="growth-axis-number">
                    {100 - index * 25}
                  </text>
                </g>
              ))}
              <line x1="52" x2="930" y1="280" y2="280" className="growth-axis-line" />
              <line x1="52" x2="52" y1="30" y2="280" className="growth-axis-line" />
              <text x="15" y="170" textAnchor="middle" transform="rotate(-90 15 170)" className="growth-axis-title">
                数字营销系统成熟度
              </text>
              <text x="930" y="323" textAnchor="end" className="growth-axis-title">
                时间
              </text>

              <g clipPath="url(#growth-progress-clip)">
                <path d={areaPath} fill="url(#growth-area-gradient)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="url(#growth-line-gradient)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  filter="url(#growth-soft-shadow)"
                />
              </g>

              {chartPoints.map((point, index) => {
                const reached = displayProgress >= index / 6;
                const isCurrent = index === activeMonth;

                return (
                  <g key={index}>
                    <line
                      x1={point.x}
                      x2={point.x}
                      y1="280"
                      y2={point.y}
                      className={`growth-node-guide ${reached ? "is-reached" : ""}`}
                    />
                    {reached ? (
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r={isCurrent ? 15 : 10}
                        className={`growth-node-halo ${isCurrent ? "is-current" : ""}`}
                      />
                    ) : null}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="5.5"
                      className={`growth-node ${reached ? "is-reached" : ""}`}
                    />
                    <text
                      x={point.x}
                      y="306"
                      textAnchor="middle"
                      className={`growth-month-label ${reached ? "is-reached" : ""}`}
                    >
                      MONTH {index}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="growth-note">成熟度为 DDU 综合评估指数 · 资产建设过程示意，不代表结果承诺</p>
        </div>
      </div>
    </section>
  );
}
