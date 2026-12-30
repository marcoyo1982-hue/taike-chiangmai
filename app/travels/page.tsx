import Link from "next/link";
import { travels } from "@/data/travels";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "清邁旅遊｜台客在清邁", description: "清邁旅遊攻略：塔佩門與柴迪隆寺歷史、週日夜市與市集時間、行李寄放地點價格、天燈節規定、機場交通與住宿區域選擇，台客在清邁第一手整理。", alternates: { canonical: "/travels" }, openGraph: { title: "清邁旅遊｜台客在清邁", description: "清邁旅遊攻略：塔佩門與柴迪隆寺歷史、週日夜市與市集時間、行李寄放地點價格、天燈節規定、機場交通與住宿區域選擇，台客在清邁第一手整理。", images: ["/og/wat-chedi-luang-broken-stupa"] } };

export default function TravelsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">

      <h1 className="text-5xl font-bold">
        清邁旅遊
      </h1>

      <p className="mt-4 text-gray-600">
        精選清邁景點、寺廟、咖啡廳與在地特色體驗。
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-3">

        {travels.map((travel) => (

          <Link
            key={travel.slug}
            href={`/travels/${travel.slug}`}
            className="overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-lg"
          >

            <img
              src={(travel.cover.startsWith("/") ? travel.cover : `/travels/${travel.slug}/${travel.cover}`)}
              alt={travel.name}
              className={travel.cover === "cover-landscape.webp" ? "aspect-[16/10] w-full object-contain" : travel.sections ? "h-56 w-full object-contain bg-stone-50" : "h-56 w-full object-cover"}
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                {travel.name}
              </h2>

              <p className="mt-2 text-gray-500">
                {travel.subtitle}
              </p>

              <p className="mt-6 font-semibold text-emerald-600">
                {travel.sections ? "閱讀文章 →" : "查看景點 →"}
              </p>

            </div>

          </Link>

        ))}

      </div>

    </main>
  );
}
