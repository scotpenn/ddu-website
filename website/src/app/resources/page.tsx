import { Header } from "@/components/Header";
import { DownloadForm } from "@/components/DownloadForm";
import { Footer } from "@/components/Footer";
import { diyPath, resourceFaqGroups, resourceMethodologySections, resources } from "@/content/home";

export const metadata = {
  title: "Resources",
  description: "DDU MEDIA 的中小企业线上获客与营销资产管理资料库。"
};

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main className="simple-page">
        <div className="container">
          <span className="eyebrow">Resources</span>
          <h1>中小企业线上获客与营销资产管理资料库</h1>
          <p>
            这里整理 DDU MEDIA 的方法论、清单、指南和实用工具。适合想先自己理解、自己尝试，或准备外包前想看清楚问题的企业主。
          </p>

          <section className="resource-page-grid" aria-label="资料下载">
            <div className="simple-list resource-card-list">
              {resources.map((item) => (
                <article key={item}>
                  <h2>{item}</h2>
                  <p>帮助你从网站、搜索、评价、内容和数据角度检查当前线上获客基础。</p>
                </article>
              ))}
            </div>
            <aside className="resource-download-aside">
              <h2>获取自检清单</h2>
              <p>留下邮箱，我们会发送第一版《中小企业线上营销资产自检清单》。</p>
              <DownloadForm />
            </aside>
          </section>

          <section className="resource-methodology">
            <span className="eyebrow">Methodology</span>
            <h2>网站、搜索、评价、内容、社媒、广告如何联动</h2>
            <div className="simple-list">
              {resourceMethodologySections.map((section) => (
                <article key={section.title}>
                  <h3>{section.title}</h3>
                  <p>{section.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="resource-methodology">
            <span className="eyebrow">DIY Path</span>
            <h2>如果你想先自己做，可以按这个顺序开始</h2>
            <div className="simple-list">
              {diyPath.map((step) => (
                <article key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="resource-faq-groups">
            <span className="eyebrow">FAQ</span>
            <h2>常见问题 / FAQ</h2>
            {resourceFaqGroups.map((group) => (
              <div className="resource-faq-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="faq-list">
                  {group.items.map((item) => (
                    <article className="faq-item" key={item.question}>
                      <h4>{item.question}</h4>
                      <p>{item.answer}</p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
