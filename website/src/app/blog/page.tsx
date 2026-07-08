import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterForm } from "@/components/NewsletterForm";
import { posts } from "@/content/home";

export const metadata = {
  title: "DDU Insights",
  description: "关于中小企业获客、品牌信任、搜索、内容、广告和 AI 辅助营销运营的持续观察。"
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="simple-page">
        <div className="container">
          <span className="eyebrow">DDU Insights</span>
          <h1>关于中小企业线上获客的实用观察</h1>
          <div className="simple-list">
            {posts.map((post) => (
              <article key={post.slug}>
                <span className="eyebrow">{post.category}</span>
                <h2>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
                <small>{post.date}</small>
              </article>
            ))}
          </div>
          <NewsletterForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
