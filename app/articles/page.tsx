import type { Metadata } from "next";
import ArticleDirectory from "@/components/ArticleDirectory";
import { articleCatalog } from "@/data/article-catalog";

export const metadata: Metadata = {
  title: "文章總覽｜台客在清邁", description: "搜尋清邁房產、美食、旅遊與在地生活文章。",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "文章總覽｜台客在清邁",
    description: "搜尋清邁房產、美食、旅遊與在地生活文章。",
    url: "https://taike-chiangmai.vercel.app/articles",
    inLanguage: "zh-Hant",
    author: { "@type": "Person", name: "台客 Marco", url: "https://taike-chiangmai.vercel.app/about" },
    publisher: { "@type": "Organization", name: "台客在清邁", url: "https://taike-chiangmai.vercel.app" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articleCatalog.length,
      itemListElement: articleCatalog.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `https://taike-chiangmai.vercel.app${item.href}`,
      })),
    },
  };
  return <main className="mx-auto max-w-7xl px-6 py-12 sm:py-20">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <p className="text-sm font-semibold tracking-widest text-emerald-700">EXPLORE CHIANG MAI</p>
    <h1 className="mt-3 text-3xl font-bold sm:text-5xl">文章總覽</h1>
    <p className="mt-4 leading-7 text-gray-600">從找房到日常生活，找到你現在需要的清邁資訊。</p>
    <ArticleDirectory articles={articleCatalog} />
  </main>;
}
