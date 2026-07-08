import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';
import dduLogo from '@/assets/ddu-logo.png';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function HeroDiagram() {
  return (
    <div className="relative w-full aspect-square max-w-[400px] mx-auto flex items-center justify-center">
      <svg viewBox="0 0 400 400" className="w-full h-full text-primary overflow-visible">
        <motion.circle 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          cx="200" cy="200" r="160" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" 
        />
        <motion.circle 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.08, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="1" 
        />
        
        {['网站', 'Google', '评价', '内容', '社媒', '广告', '数据'].map((label, i) => {
          const angle = (i * (360 / 7) - 90) * (Math.PI / 180);
          const x = 200 + Math.cos(angle) * 160;
          const y = 200 + Math.sin(angle) * 160;
          const lineX = 200 + Math.cos(angle) * 56;
          const lineY = 200 + Math.sin(angle) * 56;
          
          return (
            <motion.g 
              key={label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
            >
              <line x1={lineX} y1={lineY} x2={x} y2={y} stroke="currentColor" strokeWidth="1" opacity="0.2" />
              <circle cx={x} cy={y} r="32" fill="white" stroke="currentColor" strokeWidth="1.5" className="shadow-sm" />
              <text x={x} y={y + 5} textAnchor="middle" fill="currentColor" className="text-[13px] font-medium font-sans">{label}</text>
            </motion.g>
          );
        })}

        <motion.g
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          <circle cx="200" cy="200" r="56" fill="white" stroke="currentColor" strokeWidth="2" className="shadow-md" />
          <text x="200" y="194" textAnchor="middle" fill="currentColor" className="text-[15px] font-bold font-sans">持续获客</text>
          <text x="200" y="216" textAnchor="middle" fill="currentColor" className="text-[15px] font-bold font-sans">系统</text>
        </motion.g>
      </svg>
    </div>
  );
}

function Section({ children, className = "", id = "", bg = "white" }: { children: React.ReactNode, className?: string, id?: string, bg?: "white" | "offwhite" | "navy" }) {
  const bgClass = bg === "white" ? "bg-white" : bg === "navy" ? "bg-primary text-white" : "bg-[#F9FAFB]";
  return (
    <section id={id} className={`py-24 md:py-32 ${bgClass} ${className}`}>
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const [resourceFormSubmitted, setResourceFormSubmitted] = useState(false);
  const [blogFormSubmitted, setBlogFormSubmitted] = useState(false);
  const [contactFormSubmitted, setContactFormSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-white text-foreground selection:bg-accent/20">
      
      {/* 1. Header */}
      <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl h-28 flex items-center justify-between">
          <div>
            <img src={dduLogo} alt="DDU MEDIA" className="h-28 w-auto" />
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
            <a href="#" className="hover:text-primary transition-colors">首页</a>
            <a href="#resources" className="hover:text-primary transition-colors">Resources</a>
            <a href="#insights" className="hover:text-primary transition-colors">Blog</a>
          </nav>
          <div>
            <a href="#contact" className="inline-flex items-center justify-center bg-accent text-white font-medium px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors text-sm">
              数字营销评估
            </a>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <Section className="pt-20 pb-32 md:pt-32 md:pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="max-w-xl"
          >
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-[1.2] mb-6">
              让客户更容易找到你、信任你、联系你
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed mb-10">
              DDU MEDIA 帮助中小企业统一管理网站、搜索、评价、内容、广告和数据，把零散的线上推广转化为持续获客。
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a href="#contact" className="inline-flex items-center justify-center bg-accent text-white font-medium px-8 py-4 rounded-full hover:bg-accent/90 transition-colors w-full sm:w-auto">
                数字营销评估
              </a>
              <a href="#methodology" className="inline-flex items-center justify-center text-foreground font-medium px-8 py-4 hover:text-primary transition-colors w-full sm:w-auto group">
                了解我们的方法 <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pl-10"
          >
            <HeroDiagram />
          </motion.div>
        </div>
      </Section>

      {/* 3. 6个月系统成长 Section */}
      <Section bg="offwhite">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="mb-16 text-center max-w-3xl mx-auto">
          <motion.span variants={fadeUp} className="text-accent font-medium tracking-wide text-sm uppercase mb-4 block">系统成长路线图</motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary">6个月，你的数字营销系统开始持续获客</motion.h2>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-border -translate-y-1/2 z-0"></div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
            {[
              { m: "Month 1", t: "诊断现状，找出获客断点" },
              { m: "Month 2", t: "统一网站、Google、社媒和基础信息" },
              { m: "Month 3-4", t: "内容、评价和搜索开始持续积累" },
              { m: "Month 4-5", t: "广告、内容、网站和数据开始联动" },
              { m: "Month 6", t: "从临时推广，逐步形成持续获客系统" }
            ].map((step, i) => (
              <motion.div 
                key={i} 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white p-6 rounded-xl border border-border/50 shadow-sm relative flex flex-col md:items-center text-left md:text-center h-full"
              >
                <div className="md:hidden absolute left-8 top-0 bottom-0 w-[1px] bg-border -z-10"></div>
                <div className="w-3 h-3 rounded-full bg-accent mb-4 shrink-0 shadow-[0_0_0_4px_rgba(255,90,31,0.1)]"></div>
                <div className="text-sm font-bold text-primary mb-2">{step.m}</div>
                <div className="text-sm text-muted-foreground leading-relaxed">{step.t}</div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mt-12 text-center text-sm text-muted-foreground/60">
          这是资产建设过程示意，不是结果承诺。
        </div>
      </Section>

      {/* 4. Pain Points Section */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <motion.span variants={fadeUp} className="text-accent font-medium tracking-wide text-sm uppercase mb-4 block">你是否也有这样的感受</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary leading-snug">明明推广了，<br/>感觉没效果？</motion.h2>
          </motion.div>
          
          <div className="lg:col-span-7 space-y-8">
            {[
              "网站像名片，但没有真正帮你转化客户",
              "社媒有更新，但没有形成清晰方向",
              "广告一停，流量很快下降",
              "Google 商家和评价长期没人维护",
              "没有月度复盘，不知道哪些动作真的有效"
            ].map((point, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ x: 8, scale: 1.02 }}
                className="group pl-6 md:pl-8 py-4 border-l-2 border-primary/20 hover:border-accent rounded-r-xl hover:bg-primary/[0.03] transition-colors duration-300 cursor-default"
              >
                <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed transition-colors duration-300 group-hover:text-primary">{point}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. Comparison Section */}
      <Section bg="offwhite">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">零散营销动作 vs 统一运营系统</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="grid grid-cols-2 bg-gray-50/50 border-b border-border">
            <div className="p-6 md:p-8 text-center md:text-left font-medium text-muted-foreground">普通营销服务</div>
            <div className="p-6 md:p-8 text-center md:text-left font-bold text-primary bg-primary/[0.02]">DDU MEDIA</div>
          </div>
          
          {[
            ["发海报、发帖子、建网站", "围绕持续获客目标统一管理线上资产"],
            ["各渠道分散执行", "网站、Google、评价、内容、广告和数据联动"],
            ["停止投放后效果快速下降", "内容、搜索、评价和品牌信任持续沉淀"],
            ["客户自己协调不同供应商", "DDU 作为外包营销运营团队统一负责"],
            ["只汇报做了什么", "复盘哪些动作正在帮助你获得客户"]
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-2 border-b border-border last:border-0 group hover:bg-gray-50/30 transition-colors">
              <div className="p-6 md:p-8 text-sm md:text-base text-muted-foreground flex items-center justify-center md:justify-start text-center md:text-left leading-relaxed">
                {row[0]}
              </div>
              <div className="p-6 md:p-8 text-sm md:text-base font-medium text-foreground bg-primary/[0.02] flex items-center justify-center md:justify-start text-center md:text-left leading-relaxed relative">
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                {row[1]}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Methodology Section */}
      <Section id="methodology">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-20 text-center max-w-3xl mx-auto">
          <motion.span variants={fadeUp} className="text-accent font-medium tracking-wide text-sm uppercase mb-4 block">我们的工作方式</motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary">统一管理你的线上营销资产</motion.h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-12 relative">
          <div className="hidden md:block absolute left-8 top-10 bottom-10 w-[1px] bg-border z-0"></div>
          {[
            { num: "01", title: "诊断现状", desc: "了解你的网站、搜索、评价和现有线上资产现状" },
            { num: "02", title: "制定方向", desc: "明确获客目标，确定优先改善的入口和渠道" },
            { num: "03", title: "统一运营", desc: "统一管理网站、Google、评价、内容、广告和数据" },
            { num: "04", title: "每月复盘", desc: "每月汇报哪些动作在起效，哪些需要调整" },
            { num: "05", title: "长期沉淀", desc: "内容、评价、搜索和品牌信任持续积累" },
          ].map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10 items-start md:items-center"
            >
              <div className="w-16 h-16 rounded-full bg-white border border-border shadow-sm flex items-center justify-center text-primary font-bold text-xl shrink-0 font-mono">
                {step.num}
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 7. Services Section */}
      <Section bg="offwhite">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-16 max-w-2xl">
          <motion.span variants={fadeUp} className="text-accent font-medium tracking-wide text-sm uppercase mb-4 block">我们做什么</motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary leading-snug">我们管理的不只是渠道，<br/>更是获客的完整路径</motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {[
            { title: "网站与 SEO / GEO", desc: "让搜索引擎和 AI 更容易找到你，网站内容更容易转化访客" },
            { title: "Google 商家与评价管理", desc: "维护你的本地搜索展示，管理评价，建立信任" },
            { title: "内容与社媒运营", desc: "持续产出有方向的内容，让品牌在目标客户面前保持存在感" },
            { title: "广告与活动推广", desc: "阶段性放大流量，与内容和网站联动，提升投放效率" },
            { title: "数据追踪与月度复盘", desc: "追踪关键数据，每月分析哪些动作真正带来了客户" },
          ].map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group cursor-default"
            >
              <div className="h-[2px] w-12 bg-primary/20 group-hover:bg-accent transition-colors mb-6"></div>
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 8. Case Studies Section */}
      <Section>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-16 text-center max-w-3xl mx-auto">
          <motion.span variants={fadeUp} className="text-accent font-medium tracking-wide text-sm uppercase mb-4 block">真实案例</motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary">我们如何把零散问题整理成可运营的系统</motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              tag: "本地餐饮",
              bg: "一家本地中餐厅，有稳定客流，但线上几乎没有存在感",
              prob: "Google 商家信息不完整，评价长期未回复，网站五年未更新，没有内容积累",
              action: "优化 Google 商家、统一基础信息、建立评价管理流程、更新网站关键页面",
              result: "评价数量增加，Google 展示频次提升，客户提到“在 Google 上找到我们”的频率增加",
              change: "从“别人找不到”变成“客户主动搜索能找到”"
            },
            {
              tag: "专业服务",
              bg: "律师事务所，主要靠转介绍，但希望建立线上获客渠道",
              prob: "网站内容薄弱，没有 SEO，Google 商家未优化，无内容积累",
              action: "重写网站核心页面、建立专业内容发布节奏、优化 Google 商家",
              result: "搜索排名逐步提升，内容持续积累，建立了可持续的线上信任入口",
              change: "从“纯转介绍”到“线上+转介绍”双渠道"
            }
          ].map((study, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 flex flex-col h-full"
            >
              <div className="inline-block px-3 py-1 bg-gray-100 text-sm font-medium text-foreground rounded-full mb-6 self-start">{study.tag}</div>
              <div className="space-y-5 flex-grow text-sm md:text-base">
                <p><strong className="text-foreground">背景:</strong> <span className="text-muted-foreground">{study.bg}</span></p>
                <p><strong className="text-foreground">问题:</strong> <span className="text-muted-foreground">{study.prob}</span></p>
                <p><strong className="text-foreground">动作:</strong> <span className="text-muted-foreground">{study.action}</span></p>
                <p><strong className="text-foreground">沉淀:</strong> <span className="text-muted-foreground">{study.result}</span></p>
              </div>
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-primary font-bold text-lg"><span className="text-accent">变化:</span> {study.change}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 9. Resources Section */}
      <Section id="resources" bg="offwhite">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.span variants={fadeUp} className="text-accent font-medium tracking-wide text-sm uppercase mb-4 block">资料库</motion.span>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary mb-6 leading-snug">中小企业线上获客与<br/>营销资产管理资料库</motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-8">
                这里整理 DDU MEDIA 的方法论、清单、指南和实用工具，适合想先自己理解、自己尝试，或准备外包前想看清楚问题的企业主。
              </motion.p>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
              <h3 className="font-bold text-lg text-foreground mb-6">包含内容：</h3>
              <ul className="space-y-4 mb-10">
                {[
                  "中小企业线上营销资产自检清单",
                  "如何打造自己的小红书",
                  "如何打造自己的在线媒体矩阵",
                  "FAQ 与方法论"
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-[#10B981] mr-3 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {resourceFormSubmitted ? (
                <div className="bg-green-50/50 border border-green-100 p-6 rounded-xl text-center">
                  <CheckCircle2 className="w-8 h-8 text-[#10B981] mx-auto mb-3" />
                  <p className="text-foreground font-medium">清单已发送，请查收邮箱。</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setResourceFormSubmitted(true); }} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input required type="email" placeholder="邮箱地址 *" className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" />
                    <input type="text" placeholder="公司名称（可选）" className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" />
                  </div>
                  <input type="text" placeholder="行业（可选）" className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" />
                  <label className="flex items-center space-x-3 text-sm text-muted-foreground cursor-pointer py-2">
                    <input type="checkbox" className="w-4 h-4 text-accent border-border rounded focus:ring-accent" defaultChecked />
                    <span>订阅 DDU Insights — 每月收到关于中小企业线上获客的实用观察</span>
                  </label>
                  <button type="submit" className="bg-accent hover:bg-accent/90 text-white font-medium px-6 py-3 rounded-lg transition-colors w-full">
                    获取自检清单
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* 10. Blog / DDU Insights Section */}
      <Section id="insights">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-16 text-center max-w-3xl mx-auto">
          <motion.span variants={fadeUp} className="text-accent font-medium tracking-wide text-sm uppercase mb-4 block">实用观察</motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary mb-6">DDU Insights</motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed">
            我们持续分享中小企业线上获客、内容运营、搜索、评价管理和营销资产建设的实用观察。
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { title: "为什么广告一停，客户就少了？", excerpt: "很多企业主发现，只要广告预算暂停，询价立刻减少。这背后说明了什么问题？" },
            { title: "小企业网站为什么有流量但没人联系？", excerpt: "流量不等于客户。当网站缺少清晰的转化路径时，访客会悄悄离开。" },
            { title: "Google 商家评价为什么比你想象中更重要？", excerpt: "在本地搜索中，评价数量和质量直接影响你的展示频率和点击率。" },
          ].map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group block bg-white border border-border rounded-xl p-8 hover:border-primary/30 hover:shadow-md transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-foreground mb-4 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8 line-clamp-3">{post.excerpt}</p>
              <a href="#" className="inline-flex items-center text-accent font-medium text-sm">
                阅读全文 <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto text-center bg-gray-50 rounded-2xl p-8 md:p-12 border border-border">
          <p className="text-foreground font-medium mb-6">每月一封，收到 DDU MEDIA 关于线上获客和营销资产管理的实用观察。</p>
          {blogFormSubmitted ? (
            <div className="text-[#10B981] font-medium flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 mr-2" /> 订阅成功！
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setBlogFormSubmitted(true); }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input required type="email" placeholder="邮箱地址" className="flex-grow border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" />
              <button type="submit" className="bg-primary hover:bg-primary/90 text-white font-medium px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
                订阅 DDU Insights
              </button>
            </form>
          )}
        </div>
      </Section>

      {/* 11. Assessment / Contact Section */}
      <Section id="contact" bg="navy">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                想要建立一套持续获客的数字营销系统吗？
              </motion.h2>
              <motion.p variants={fadeUp} className="text-blue-200 leading-relaxed mb-12 text-lg">
                留下基本信息，我们会先诊断你的网站、Google、社媒或现有线上入口，再联系你做一次初步沟通。
              </motion.p>
              
              <div className="space-y-6 pt-8 border-t border-white/10 hidden lg:block">
                <div className="flex items-center text-white">
                  <div className="w-24 h-24 bg-white/10 rounded-lg flex items-center justify-center border border-white/20 shrink-0">
                    <span className="text-sm text-blue-200">微信扫码联系</span>
                  </div>
                  <div className="ml-6">
                    <p className="text-lg font-medium">直接联系我们</p>
                    <p className="text-blue-300 mt-1">contact@ddumedia.com</p>
                    <p className="text-blue-300/70 text-sm mt-3">也可通过页面右下角 Chatwoot 随时留言</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-white/10">
              {contactFormSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-16 h-16 text-[#10B981] mx-auto mb-6" />
                  <h3 className="text-2xl font-medium text-white mb-3">提交成功</h3>
                  <p className="text-blue-200 text-lg">我们已收到您的评估申请，将在 1-2 个工作日内与您联系。</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setContactFormSubmitted(true); }} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-blue-200 mb-2">公司名称 *</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" placeholder="某某科技有限公司" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blue-200 mb-2">所在城市 / 行业 *</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" placeholder="纽约 / 本地餐饮" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-blue-200 mb-2">联系人 *</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" placeholder="姓名" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blue-200 mb-2">电话 / 邮箱 *</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" placeholder="联系方式" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-200 mb-2">网站或社媒链接</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" placeholder="https://" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-200 mb-2">目前最想解决的问题</label>
                    <textarea rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none" placeholder="简述您目前的痛点或目标"></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-200 mb-2">备注（可选）</label>
                    <textarea rows={2} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none" placeholder="其他需要补充的信息"></textarea>
                  </div>
                  <div className="pt-2">
                    <button type="submit" className="bg-accent hover:bg-accent/90 text-white font-medium px-8 py-4 rounded-lg transition-colors w-full text-lg shadow-lg shadow-accent/20">
                      提交初步评估申请
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
          
          {/* Mobile contact block */}
          <div className="lg:hidden col-span-1 border-t border-white/10 pt-10">
            <div className="flex items-center text-white justify-center">
              <div className="w-20 h-20 bg-white/10 rounded-lg flex items-center justify-center border border-white/20 shrink-0">
                <span className="text-xs text-blue-200 px-2 text-center">微信扫码</span>
              </div>
              <div className="ml-6 text-left">
                <p className="text-lg font-medium">联系我们</p>
                <p className="text-blue-300 mt-1 text-sm">contact@ddumedia.com</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 12. Footer */}
      <footer className="bg-[#0B1464] border-t border-white/10 py-12 text-white">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left">
              <img src={dduLogo} alt="DDU MEDIA" className="h-12 w-auto brightness-0 invert" />
              <div className="hidden md:block w-[1px] h-6 bg-white/20 mx-2"></div>
              <div className="text-blue-200 text-sm">帮助中小企业把零散推广变成持续获客系统</div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-blue-200">
              <a href="#resources" className="hover:text-white transition-colors">Resources</a>
              <a href="#insights" className="hover:text-white transition-colors">Blog</a>
              <a href="#" className="hover:text-white transition-colors">隐私政策</a>
              <a href="#" className="hover:text-white transition-colors">使用条款</a>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 text-center md:text-left text-sm text-blue-300/60 flex flex-col md:flex-row justify-between items-center">
            <p>Copyright © 2025 DDU MEDIA. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* 13. Persistent Chatwoot Button */}
      <button 
        className="fixed bottom-6 right-6 bg-[#0B1464] text-white rounded-full pl-4 pr-5 py-3 shadow-xl hover:bg-primary/90 transition-all flex items-center gap-2 group z-50 border border-white/10"
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="font-medium text-sm">有问题？先留言</span>
      </button>
      
    </div>
  );
}
