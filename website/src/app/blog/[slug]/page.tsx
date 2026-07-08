import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd, blogPostingJsonLd } from "@/components/JsonLd";
import { posts } from "@/content/home";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = posts.find((item) => item.slug === params.slug);
  return {
    title: post?.title ?? "DDU Insights",
    description: post?.excerpt
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="simple-page article-page">
        <JsonLd data={blogPostingJsonLd(post)} />
        <article className="container">
          <span className="eyebrow">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="article-meta">{post.date} · DDU Insights</p>
          <p>{post.excerpt}</p>
          <div className="article-body">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
