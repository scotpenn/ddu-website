import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AssessmentForm } from "@/components/AssessmentForm";
import { DownloadForm } from "@/components/DownloadForm";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSystemVisual } from "@/components/HeroSystemVisual";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SixMonthSystemAnimation } from "@/components/SixMonthSystemAnimation";
import {
  aboutDdu,
  cases,
  comparisonRows,
  homepageFaqs,
  methodologySteps,
  painPoints,
  posts,
  resources,
  services
} from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Digital Marketing Operations</span>
              <h1>让客户更容易找到你、信任你、联系你</h1>
              <p>
                DDU MEDIA 帮助中小企业统一管理网站、搜索、评价、内容、广告和数据，把零散的线上推广转化为持续获客。
              </p>
              <div className="hero-actions">
                <Link className="button button-primary" href="#assessment">
                  数字营销评估
                </Link>
                <Link className="button button-secondary" href="/resources">
                  获取自检清单
                </Link>
              </div>
            </div>
            <HeroSystemVisual />
          </div>
        </section>

        <SixMonthSystemAnimation />

        <section className="section">
          <div className="container split-heading">
            <div>
              <span className="eyebrow">你是否也有这样的感受</span>
              <h2>明明推广了，感觉没效果？</h2>
            </div>
            <div className="pain-list">
              {painPoints.map((point) => (
                <p key={point}>{point}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-soft">
          <div className="container">
            <div className="section-heading centered">
              <span>Difference</span>
              <h2>零散营销动作 vs 统一运营系统</h2>
            </div>
            <div className="comparison-table">
              <div className="comparison-head">
                <strong>普通营销服务</strong>
                <strong>DDU MEDIA</strong>
              </div>
              {comparisonRows.map(([ordinary, ddu]) => (
                <div className="comparison-row" key={ordinary}>
                  <p>{ordinary}</p>
                  <p>{ddu}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="methodology">
          <div className="container process-layout">
            <div>
              <span className="eyebrow">我们的工作方式</span>
              <h2>统一管理你的线上营销资产</h2>
              <p>
                我们不是帮你完成一堆零散任务，而是围绕获客与品牌，建立一个更清楚、更稳定、更可持续的线上获客系统。
              </p>
            </div>
            <div className="process-list">
              {methodologySteps.map(([num, title, desc]) => (
                <div className="process-item" key={num}>
                  <span>{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-soft">
          <div className="container">
            <div className="section-heading">
              <span>我们做什么</span>
              <h2>我们管理的不只是渠道，更是获客的完整路径</h2>
            </div>
            <div className="service-grid">
              {services.map(([title, desc]) => (
                <article className="service-card" key={title}>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <span>真实案例</span>
              <h2>我们如何把零散问题整理成可运营的系统</h2>
            </div>
            <div className="case-grid">
              {cases.map((item) => (
                <article className="case-card" key={item.tag}>
                  <div className="case-image" aria-hidden="true" />
                  <div>
                    <span className="case-tag">{item.tag}</span>
                    <dl>
                      <dt>背景</dt>
                      <dd>{item.background}</dd>
                      <dt>问题</dt>
                      <dd>{item.problem}</dd>
                      <dt>动作</dt>
                      <dd>{item.action}</dd>
                      <dt>沉淀</dt>
                      <dd>{item.asset}</dd>
                    </dl>
                    <p className="case-change">变化：{item.change}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section">
          <div className="container about-layout">
            <div>
              <span className="eyebrow">About DDU</span>
              <h2>{aboutDdu.title}</h2>
              <p>{aboutDdu.body}</p>
            </div>
            <div className="about-points">
              {aboutDdu.points.map(([title, desc]) => (
                <article key={title}>
                  <strong>{title}</strong>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-soft" id="resources">
          <div className="container resources-layout">
            <div>
              <span className="eyebrow">资料库</span>
              <h2>中小企业线上获客与营销资产管理资料库</h2>
              <p>
                这里整理 DDU MEDIA 的方法论、清单、指南和实用工具，适合想先自己理解、自己尝试，或准备外包前想看清楚问题的企业主。
              </p>
            </div>
            <div className="resource-panel">
              {resources.map((item) => (
                <div className="resource-item" key={item}>
                  <CheckCircle2 size={18} />
                  <span>{item}</span>
                </div>
              ))}
              <DownloadForm />
            </div>
          </div>
        </section>

        <FAQSection
          title="企业主最常问的问题"
          description="首页只放轻量 FAQ，完整方法论和自检内容放在 Resources，方便有 DIY 想法的客户深入阅读。"
          items={homepageFaqs}
        />

        <section className="section" id="insights">
          <div className="container">
            <div className="section-heading">
              <span>实用观察</span>
              <h2>DDU Insights</h2>
              <p>我们持续分享中小企业线上获客、内容运营、搜索、评价管理和营销资产建设的实用观察。</p>
            </div>
            <div className="post-grid">
              {posts.map((post) => (
                <article className="post-card" key={post.slug}>
                  <span>DDU Insights</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`}>
                    阅读全文 <ArrowRight size={16} />
                  </Link>
                </article>
              ))}
            </div>
            <NewsletterForm />
          </div>
        </section>

        <section className="section assessment-section" id="assessment">
          <div className="container assessment-layout">
            <div>
              <span className="eyebrow">Assessment</span>
              <h2>想要建立一套持续获客的数字营销系统吗？</h2>
              <p>
                留下基本信息，我们会先诊断你的网站、Google、社媒或现有线上入口，再联系你做一次初步沟通。
              </p>
              <div className="contact-note">
                <div className="qr-placeholder">微信</div>
                <div>
                  <strong>也可以扫码添加微信</strong>
                  <p>或通过邮件 hello@ddumedia.com 联系我们。</p>
                </div>
              </div>
            </div>
            <AssessmentForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
