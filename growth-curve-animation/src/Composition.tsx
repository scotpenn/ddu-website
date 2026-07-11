import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

const workStages = [
  {month: 1, title: "诊断现状", detail: "找出获客断点", icon: "◎"},
  {month: 2, title: "统一基础", detail: "网站 · Google · 社媒 · 冷启动投流", icon: "⌘"},
  {month: 3, title: "持续积累", detail: "内容 · 评价 · 搜索", icon: "✦"},
  {month: 4, title: "开始联动", detail: "广告 · 内容 · 网站", icon: "↗"},
  {month: 5, title: "优化复盘", detail: "数据反馈 · 持续调整", icon: "◫"},
  {month: 6, title: "形成系统", detail: "线上资产协同获客", icon: "●"},
];

const points = [
  {x: 150, y: 338},
  {x: 390, y: 292},
  {x: 630, y: 218},
  {x: 870, y: 205},
  {x: 1110, y: 178},
  {x: 1350, y: 142},
  {x: 1590, y: 78},
];

const linePath = "M150 338 C230 326 310 305 390 292 C470 278 550 225 630 218 C710 211 790 208 870 205 C950 202 1030 185 1110 178 C1190 166 1270 155 1350 142 C1430 129 1510 91 1590 78";
const areaPath = `${linePath} L1590 360 L150 360 Z`;
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const INTRO = 45;
const STAGE = 75;
const MOVE = 42;

const getTimeline = (frame: number) => {
  if (frame < INTRO) return {month: 0, fraction: 0};
  const elapsed = frame - INTRO;
  const targetMonth = Math.min(6, Math.floor(elapsed / STAGE) + 1);
  const withinStage = elapsed - (targetMonth - 1) * STAGE;
  const segment = interpolate(withinStage, [0, MOVE], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return {
    month: targetMonth,
    fraction: Math.min(1, ((targetMonth - 1) + segment) / 6),
  };
};

export const GrowthCurveAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeline = getTimeline(frame);
  const clipWidth = 150 + timeline.fraction * (1590 - 150);
  const introOpacity = interpolate(frame, [0, 22], [0, 1], {...clamp});
  const activePulse = 1 + Math.sin(frame / 5) * 0.08;
  const finalOpacity = interpolate(frame, [17.2 * fps, 18.1 * fps], [0, 1], {...clamp});

  return (
    <AbsoluteFill style={{background: "#F7F6F1", color: "#172E2A", fontFamily: 'Inter, "Noto Sans SC", "PingFang SC", sans-serif', overflow: "hidden"}}>
      <div style={{position: "absolute", inset: 0, background: "radial-gradient(circle at 84% 10%, rgba(52,168,132,.08), transparent 27%), radial-gradient(circle at 8% 92%, rgba(217,174,91,.09), transparent 25%)"}} />

      <div style={{position: "relative", zIndex: 1, height: "100%", padding: "58px 92px 44px", display: "grid", gridTemplateRows: "150px 280px 1fr", gap: 18}}>
        <header style={{opacity: introOpacity, translate: `0 ${interpolate(frame, [0, 28], [20, 0], {...clamp})}px`, display: "flex", justifyContent: "space-between", alignItems: "flex-start"}}>
          <div>
            <div style={{fontSize: 17, letterSpacing: 4, color: "#16876D", fontWeight: 750, marginBottom: 14}}>DDU STUDIO · 6 MONTH SYSTEM</div>
            <div style={{fontSize: 57, lineHeight: 1.06, fontWeight: 680, letterSpacing: -2}}>持续运营，让数字资产逐月联动</div>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: 18, marginTop: 18}}>
            <div style={{fontSize: 17, color: "#71847F", letterSpacing: 2}}>当前阶段</div>
            <div style={{minWidth: 174, padding: "14px 20px", borderRadius: 14, border: "1px solid #BFD8D0", background: "rgba(255,255,255,.72)", fontSize: 28, fontWeight: 750, color: "#0B765E", textAlign: "center"}}>MONTH {timeline.month}</div>
          </div>
        </header>

        <section style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(2, 1fr)", gap: "16px 20px", alignSelf: "stretch"}}>
          {workStages.map((stage, index) => {
            const revealAt = INTRO + index * STAGE + MOVE - 10;
            const opacity = interpolate(frame, [revealAt, revealAt + 22], [0, 1], {...clamp});
            const reached = frame >= revealAt;
            return (
              <div key={stage.month} style={{opacity, translate: `0 ${interpolate(frame, [revealAt, revealAt + 22], [16, 0], {...clamp})}px`, display: "flex", alignItems: "center", gap: 18, padding: "18px 22px", borderRadius: 16, border: `1px solid ${reached ? "#C4DDD5" : "#E3E6E2"}`, background: reached ? "rgba(255,255,255,.82)" : "rgba(255,255,255,.35)", boxShadow: reached ? "0 10px 32px rgba(28,76,64,.07)" : "none"}}>
                <div style={{width: 50, height: 50, flex: "0 0 auto", borderRadius: 13, display: "grid", placeItems: "center", color: "#08765D", background: "#E2F3ED", fontSize: 25, fontWeight: 700}}>{stage.icon}</div>
                <div style={{minWidth: 0}}>
                  <div style={{fontSize: 14, letterSpacing: 2, color: "#16876D", fontWeight: 750, marginBottom: 5}}>MONTH {stage.month}</div>
                  <div style={{display: "flex", alignItems: "baseline", gap: 12}}>
                    <span style={{fontSize: 25, fontWeight: 750, whiteSpace: "nowrap"}}>{stage.title}</span>
                    <span style={{fontSize: 17, color: "#6E7E79", whiteSpace: "nowrap"}}>{stage.detail}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <section style={{position: "relative", minHeight: 0}}>
          <svg viewBox="0 0 1700 430" style={{width: "100%", height: "100%", overflow: "visible"}}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="60" x2="0" y2="360" gradientUnits="userSpaceOnUse">
                <stop stopColor="#30B891" stopOpacity="0.42" />
                <stop offset="0.55" stopColor="#69CDB1" stopOpacity="0.2" />
                <stop offset="1" stopColor="#BFE9DC" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="lineGradient" x1="150" y1="338" x2="1590" y2="78" gradientUnits="userSpaceOnUse">
                <stop stopColor="#D5A94F" />
                <stop offset="0.28" stopColor="#72B997" />
                <stop offset="1" stopColor="#0D9978" />
              </linearGradient>
              <clipPath id="progressClip">
                <rect x="0" y="0" width={clipWidth} height="400" />
              </clipPath>
              <filter id="softShadow" x="-20%" y="-30%" width="140%" height="170%">
                <feDropShadow dx="0" dy="9" stdDeviation="10" floodColor="#16755E" floodOpacity="0.22" />
              </filter>
            </defs>

            {[60, 135, 210, 285, 360].map((y, index) => (
              <g key={y}>
                <line x1="118" x2="1615" y1={y} y2={y} stroke="#D7DDD9" strokeWidth="1.5" />
                <text x="96" y={y + 6} textAnchor="end" fill="#74847F" fontSize="17">{100 - index * 25}</text>
              </g>
            ))}
            <line x1="118" x2="1615" y1="360" y2="360" stroke="#536762" strokeWidth="2.5" />
            <line x1="118" x2="118" y1="54" y2="360" stroke="#536762" strokeWidth="2.5" />
            <text x="36" y="230" fill="#536762" fontSize="18" fontWeight="650" textAnchor="middle" transform="rotate(-90 36 230)">数字营销系统成熟度</text>
            <text x="1620" y="412" fill="#536762" fontSize="18" fontWeight="650" textAnchor="end">时间</text>

            <g clipPath="url(#progressClip)">
              <path d={areaPath} fill="url(#areaGradient)" />
              <path d={linePath} fill="none" stroke="url(#lineGradient)" strokeWidth="8" strokeLinecap="round" filter="url(#softShadow)" />
            </g>

            {points.map((point, index) => {
              const reached = timeline.fraction >= index / 6;
              const isCurrent = index === timeline.month;
              return (
                <g key={index}>
                  <line x1={point.x} x2={point.x} y1="360" y2={point.y} stroke={reached ? "rgba(13,153,120,.3)" : "#D7DDD9"} strokeWidth="1.5" strokeDasharray="5 7" />
                  {reached && <circle cx={point.x} cy={point.y} r={isCurrent ? 22 * activePulse : 15} fill={isCurrent ? "rgba(13,153,120,.12)" : "rgba(13,153,120,.08)"} />}
                  <circle cx={point.x} cy={point.y} r="8" fill={reached ? "#0D9978" : "#CBD2CE"} stroke="#F7F6F1" strokeWidth="4" />
                  <text x={point.x} y="397" textAnchor="middle" fill={reached ? "#183D35" : "#889590"} fontSize="19" fontWeight={reached ? 750 : 600}>MONTH {index}</text>
                </g>
              );
            })}
          </svg>
        </section>
      </div>

      <div style={{position: "absolute", right: 92, bottom: 16, opacity: finalOpacity, color: "#71807B", fontSize: 14}}>成熟度为 DDU 综合评估指数 · 资产建设过程示意，不代表结果承诺</div>
    </AbsoluteFill>
  );
};
