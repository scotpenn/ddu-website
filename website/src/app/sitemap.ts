import type { MetadataRoute } from "next";
import { posts } from "@/content/home";

const baseUrl = "https://ddumedia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/resources", "/blog", "/privacy", "/terms"];
  const blogRoutes = posts.map((post) => `/blog/${post.slug}`);

  return [...staticRoutes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith("/blog") ? "monthly" : "weekly",
    priority: route === "" ? 1 : 0.7
  }));
}
