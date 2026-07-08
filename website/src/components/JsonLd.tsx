type JsonLdProps = {
  data: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c")
      }}
    />
  );
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "DDU MEDIA",
    url: "https://ddumedia.com",
    description:
      "DDU MEDIA 帮助中小企业统一管理网站、搜索、评价、内容、广告和数据，把零散推广转化为持续获客。",
    areaServed: "North America",
    serviceType: "Digital marketing operations"
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DDU MEDIA",
    url: "https://ddumedia.com",
    inLanguage: "zh-Hans"
  };
}

export function blogPostingJsonLd(post: { title: string; excerpt: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `https://ddumedia.com/blog/${post.slug}`,
    publisher: {
      "@type": "Organization",
      name: "DDU MEDIA"
    },
    inLanguage: "zh-Hans"
  };
}
