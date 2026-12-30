import Link from "next/link";
import { properties } from "@/data/properties";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "清邁房產｜台客在清邁", description: "比較清邁建案的售價、面積、房型與生活機能，聯絡台客了解適合你的房產。", alternates: { canonical: "/property" } };

const propertyGuides: Record<string, { label: string; detail: string }> = {
  "one-plus-jedyod-7": {
    label: "適合首購與自住",
    detail: "重視寧曼與大學生活圈便利性的人",
  },
  "the-next-jedyod-4": {
    label: "適合首購與自住",
    detail: "想住進 Jedyod 生活圈的人",
  },
  "ping-live-condo": {
    label: "市中心生活機能",
    detail: "重視交通與日常便利的人",
  },
  "astra-infinite": {
    label: "長康核心地段",
    detail: "看重飯店、夜市與出租潛力的人",
  },
};

export default function PropertyPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <h1 className="text-5xl font-bold">清邁房產</h1>

      <p className="mt-4 text-gray-600">
        比較清邁建案的價格、房型與生活圈，再一起確認適合你的選擇。
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {properties.map((property) => (
          <Link
            key={property.slug}
            href={`/property/${property.slug}`}
            className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative overflow-hidden">
              <img
                src={property.cover.startsWith("/") ? property.cover : `/properties/${property.slug}/cover.jpg`}
                alt={property.name}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-sm font-bold text-emerald-700 shadow-sm">
                {propertyGuides[property.slug]?.label}
              </span>
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold">
                {property.name}
              </h2>

              <p className="mt-2 text-gray-500">
                {property.subtitle}
              </p>

              <p className="mt-4 text-sm font-medium text-gray-600">
                {propertyGuides[property.slug]?.detail}
              </p>
              <dl className="mt-5 space-y-2 border-t border-stone-100 pt-4 text-sm">
                <div><dt className="text-gray-500">售價</dt><dd className="mt-1 text-lg font-bold text-emerald-800">{property.info.price}</dd></div>
                <div><dt className="inline text-gray-500">面積：</dt><dd className="inline">{property.info.size}</dd></div>
                <div><dt className="inline text-gray-500">房型：</dt><dd className="inline">{property.info.roomTypes.join("、")}</dd></div>
              </dl>

              <p className="mt-6 font-semibold text-emerald-600">
                查看建案 →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
