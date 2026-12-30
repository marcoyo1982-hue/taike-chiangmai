import type { MetadataRoute } from "next";
import { articleCatalog } from "@/data/article-catalog";

const BASE = "https://taike-chiangmai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/articles", "/food", "/travels", "/life", "/property", "/about", "/stories"].map(
    (path) => ({
      url: `${BASE}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  const articles = articleCatalog.map((article) => ({
    url: `${BASE}${article.href}`,
    ...(article.date ? { lastModified: new Date(article.date) } : {}),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...articles];
}
