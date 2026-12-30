import { notFound } from "next/navigation";
import { life } from "@/data/life";
import LineCTA from "@/components/LineCTA";
import RelatedArticleLinks from "@/components/RelatedArticleLinks";
import { site } from "@/data/site";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleBody from "@/components/ArticleBody";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import Image from "next/image";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = life.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title}｜台客在清邁`, description: article.summary,
    alternates: { canonical: `/life/${slug}` },
    openGraph: { title: article.title, description: article.summary, type: "article", url: `/life/${slug}`, images: [(article.cover.startsWith("/") ? article.cover : `/images/life/${slug}/${article.cover}`)] },
  };
}

export default async function LifeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = life.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const showSideBySide = Boolean(article.source && article.gallery.length);
  const galleryBelowCover = article.slug === "thai-noodle-types";
  const galleryImages = article.gallery.map((file, index) => {
    const src = `/images/life/${slug}/${file}`;
    const alt = `${article.title}，圖 ${index + 2}`;
    return (
      <a key={file} href={src} target="_blank" rel="noopener noreferrer" className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
        <Image src={src} alt={alt} width={1122} height={1402} sizes={galleryBelowCover ? "(max-width: 768px) calc(100vw - 48px), 380px" : "(max-width: 768px) calc(100vw - 48px), 488px"} className="h-auto w-full rounded-2xl" />
      </a>
    );
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <ArticleJsonLd title={article.title} description={article.summary} image={(article.cover.startsWith("/") ? article.cover : `/images/life/${article.slug}/${article.cover}`)} date={article.date} url={`/life/${article.slug}`} body={[article.description, ...(article.sections?.map((section) => section.text) ?? [])].filter(Boolean).join("\n")} />
      <Breadcrumb title={article.title} category={{ name: "生活", href: "/life" }} />
      <h1 className="text-3xl leading-snug font-bold sm:text-5xl">
        {article.title}
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        {article.subtitle}
      </p>
      <p className="mt-4 text-sm text-gray-500">發布日期：<time dateTime={article.date}>{article.date}</time></p>

      <div className={showSideBySide ? "mt-10 grid items-start gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : undefined}>
        <div className="min-w-0">
          {(article.source && article.video && !article.gallery.length) || ["chiangmai-cost-of-living-real-budget", "thailand-flower-offerings-guide"].includes(article.slug) ? null : article.sections ? <Image
          src={(article.cover.startsWith("/") ? article.cover : `/images/life/${article.slug}/${article.cover}`)}
          alt={article.title}
          width={1122}
          height={1402}
          sizes="(max-width: 768px) 100vw, 672px"
          className="mx-auto mt-10 h-auto w-full max-w-2xl rounded-2xl"
        /> : <img
            src={(article.cover.startsWith("/") ? article.cover : `/images/life/${article.slug}/${article.cover}`)}
            alt={article.title}
            className={article.preserveMedia ? "mx-auto h-auto w-full max-w-lg rounded-3xl object-contain" : "mt-10 max-h-[500px] w-full rounded-3xl object-cover"}
          />}
          {galleryBelowCover && <div className="mt-6 space-y-6">{galleryImages}</div>}
        </div>

        <section className={showSideBySide ? "min-w-0" : "mt-16"}>
          <h2 className="text-3xl font-bold">
            文章內容
          </h2>

          {article.sections ? <div className="mx-auto max-w-2xl">
            {article.sections.map((section) => <div key={section.image} className="mb-12">
              <ArticleBody text={section.text} />
              <a href={`/images/life/${article.slug}/${section.image}`} target="_blank" rel="noopener noreferrer" aria-label={`查看原圖：${section.alt}`} className="mt-8 block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
                <Image src={`/images/life/${article.slug}/${section.image}`} alt={section.alt} width={article.slug === "chiangmai-cost-of-living-real-budget" ? 1672 : 1122} height={article.slug === "chiangmai-cost-of-living-real-budget" ? 941 : 1402} sizes="(max-width: 768px) 100vw, 672px" className="h-auto w-full rounded-2xl" />
              </a>
            </div>)}
          </div> : <ArticleBody text={article.description} />}
        </section>
      </div>

      {article.source && article.gallery.length > 0 && !galleryBelowCover && (
        <section className="mx-auto mt-12">
          <h2 className="mb-6 text-2xl font-bold">原貼文圖集</h2>
          <div className="grid items-start gap-6 md:grid-cols-2">
            {galleryImages}
          </div>
        </section>
      )}

      {article.video && (
        <video controls playsInline preload="metadata" aria-label={article.title} poster={(article.cover.startsWith("/") ? article.cover : `/images/life/${slug}/${article.cover}`)} src={`/images/life/${slug}/${article.video}`} className="mx-auto mt-10 block max-h-[80vh] max-w-full rounded-2xl" />
      )}
      {article.facebookVideo && (
        <div className="mx-auto mt-10 max-w-[360px]">
          <iframe
            title={article.title}
            src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(article.facebookVideo)}&show_text=false`}
            className="aspect-[9/16] w-full rounded-2xl bg-stone-100"
            loading="lazy"
            allowFullScreen
          />
          <a href={article.facebookVideo} className="mt-3 inline-block text-emerald-700 underline">在 Facebook 播放影片</a>
        </div>
      )}
      {article.source && <p className="mt-8"><a href={article.source} className="text-emerald-700 underline">Facebook 原文</a></p>}
      <RelatedArticleLinks
        currentSlug={article.slug}
        articles={life.map((item) => ({ slug: item.slug, title: item.title }))}
        basePath="/life"
        title="更多清邁生活文章"
      />

      <LineCTA line={site.lineCommunity} />
    </main>
  );
}
