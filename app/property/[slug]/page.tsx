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
        `/properties/${property.slug}/cover.jpg`,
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

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <ArticleJsonLd title={property.name} description={property.summary} image={`/properties/${property.slug}/cover.jpg`} date={property.date} url={`/property/${property.slug}`} body={property.description} />

      <Breadcrumb title={property.name} />

      <h1 className="text-3xl leading-snug font-bold sm:text-5xl">
        {property.name}
      </h1>

      

      <p className="mt-3 text-xl text-gray-500">
        {property.subtitle}
      </p>

      <AuthorLine date={property.date} />

      <img
        src={`/properties/${property.slug}/cover.jpg`}
        alt={property.name}
        className="mt-10 h-auto max-h-[520px] w-full rounded-3xl object-cover"
      />

      <PropertyInfo info={property.info} landmarks={property.landmarks} section="facts" />
<p className="mt-4 text-sm text-gray-500">資料發布：<time dateTime={property.date}>{property.date}</time>。價格與可售戶別請洽詢確認。</p>
<PropertyInquiry name={property.name} slug={property.slug} line={property.personalLine} />
<p className="mt-8 leading-8 text-gray-700 whitespace-pre-line">
        {property.description}
      </p>

      <Gallery
  folder="properties"
  slug={property.slug}
  images={property.gallery}
/>



      <PropertyVideo
  slug={property.slug}
  videos={property.videos}
  videoTitles={property.videoTitles}
/>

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
        faqs={property.faqs}
      />

      <RelatedArticles category="房產" currentHref={`/property/${property.slug}`} />

    </main>
  );
}
