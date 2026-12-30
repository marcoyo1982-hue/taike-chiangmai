import PropertyInquiry from "@/components/PropertyInquiry";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { properties } from "@/data/properties";

import Breadcrumb from "@/components/Breadcrumb";
import Gallery from "@/components/Gallery";
import PropertyInfo from "@/components/PropertyInfo";
import PropertyVideo from "@/components/PropertyVideo";
import GoogleMap from "@/components/GoogleMap";
import PdfDownload from "@/components/PdfDownload";
import FAQ from "@/components/FAQ";
import ConsultantCard from "@/components/ConsultantCard";
import { AuthorLine, RelatedArticles } from "@/components/ArticleMeta";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { ogImage } from "@/lib/og-images";


type FaqItem = { question: string; answer: string };

function splitDescriptionFaq(description: string): {
  body: string;
  faqs: FaqItem[];
} {
  const marker = "【常見問題】";
  const idx = description.indexOf(marker);
  if (idx === -1) return { body: description, faqs: [] };
  const body = description.slice(0, idx).trimEnd();
  const rest = description.slice(idx + marker.length);
  const faqs: FaqItem[] = [];
  let q: string | null = null;
  let a: string[] = [];
  const flush = () => {
    if (q && a.join(" ").trim()) {
      faqs.push({ question: q, answer: a.join(" ").replace(/\s+/g, " ").trim() });
    }
    q = null;
    a = [];
  };
  for (const raw of rest.split("\n")) {
    const line = raw.trim();
    const qm = line.match(/^Q[:：]\s*(.+)$/);
    const am = line.match(/^A[:：]\s*(.+)$/);
    if (qm) {
      flush();
      q = qm[1].trim();
    } else if (am && q) {
      a.push(am[1].trim());
    } else if (q && a.length && line) {
      a.push(line);
    }
  }
  flush();
  return { body, faqs };
}

function mergeFaqs(...groups: FaqItem[][]): FaqItem[] {
  const map = new Map<string, FaqItem>();
  for (const item of groups.flat()) {
    const key = item.question.replace(/[\s？?。．.、，,：:]/g, "");
    const existing = map.get(key);
    if (!existing || item.answer.length > existing.answer.length) {
      map.set(key, item);
    }
  }
  return [...map.values()];
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const property = properties.find(
    (item) => item.slug === slug
  );

  if (!property) {
    return {};
  }

  return {
    title: `${property.name}｜台客在清邁`,
    description: property.summary,

    alternates: { canonical: `/property/${slug}` },
    openGraph: {
      url: `/property/${slug}`,
      title: `${property.name}｜台客在清邁`,
      description: property.summary,
      images: [
        ogImage(slug, property.cover.startsWith("/") ? property.cover : `/properties/${property.slug}/cover.jpg`),
      ],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: Props) {

  const { slug } = await params;

  const property = properties.find(
    (item) => item.slug === slug
  );

  if (!property) {
    notFound();
  }

  const coverPath = property.cover.startsWith("/") ? property.cover : `/properties/${property.slug}/cover.jpg`;
  const { body: descriptionBody, faqs: inlineFaqs } =
    splitDescriptionFaq(property.description);
  const mergedFaqs = mergeFaqs(inlineFaqs, property.faqs ?? []);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <ArticleJsonLd title={property.name} description={property.summary} image={coverPath} date={property.date} url={`/property/${property.slug}`} body={descriptionBody} faqs={mergedFaqs} />

      <Breadcrumb title={property.name} />

      <h1 className="text-3xl leading-snug font-bold sm:text-5xl">
        {property.name}
      </h1>

      

      <p className="mt-3 text-xl text-gray-500">
        {property.subtitle}
      </p>

      <AuthorLine date={property.date} />

      <img
        src={coverPath}
        alt={property.name}
        className="mt-10 h-auto max-h-[520px] w-full rounded-3xl object-cover"
      />

      <PropertyInfo info={property.info} landmarks={property.landmarks} section="facts" />
<p className="mt-4 text-sm text-gray-500">資料發布：<time dateTime={property.date}>{property.date}</time>。價格與可售戶別請洽詢確認。</p>
<PropertyInquiry name={property.name} slug={property.slug} line={property.personalLine} />
<p className="mt-8 leading-8 text-gray-700 whitespace-pre-line">
        {descriptionBody}
      </p>

      {property.gallery.length > 0 && (
        <Gallery folder="properties" slug={property.slug} images={property.gallery} />
      )}



      {property.videos.length > 0 && (
        <PropertyVideo slug={property.slug} videos={property.videos} videoTitles={property.videoTitles} />
      )}

      {property.landmarks.length > 0 && <PropertyInfo
        section="location"
        info={property.info}
        landmarks={property.landmarks}
      />}

      {property.embed && (
        <GoogleMap
          embed={property.embed}
          link={property.map}
        />
      )}

      {(property.pdf || property.pdfs?.length) ? <PdfDownload
        pdf={property.pdf}
        pdfs={property.pdfs}
      /> : null}

      <ConsultantCard
        personalLine={property.personalLine}
        lineCommunity={property.lineCommunity}
      />

      <FAQ
        faqs={mergedFaqs}
      />

      <RelatedArticles category="房產" currentHref={`/property/${property.slug}`} />

    </main>
  );
}
