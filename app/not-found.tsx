import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "找不到頁面｜台客在清邁",
  description: "這個頁面不存在或已搬家，回到台客在清邁首頁看清邁房產、美食、旅遊與生活文章。",
};

const popular = [
  { href: "/life/chiang-mai-property-guide", label: "清邁房產怎麼買？台灣人清邁買房完整指南" },
  { href: "/food/mooyim-jimjum-hotpot", label: "清邁 19 泰銖小火鍋在哪裡？" },
  { href: "/travels/chiang-mai-luggage-storage", label: "清邁行李寄放哪裡最方便？" },
  { href: "/property", label: "清邁建案總覽" },
];

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/og.jpg" alt="台客在清邁" className="mx-auto w-full max-w-xl rounded-3xl" />
      <h1 className="mt-10 text-3xl font-bold sm:text-4xl">找不到這個頁面</h1>
      <p className="mt-4 leading-7 text-gray-600">
        這個頁面不存在或已經搬家。先看看熱門文章，或回首頁搜尋你想找的清邁資訊。
      </p>
      <div className="mt-8 flex flex-col items-center gap-3">
        {popular.map((item) => (
          <Link key={item.href} href={item.href} className="font-medium text-emerald-700 underline">
            {item.label}
          </Link>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/" className="inline-block rounded-full bg-emerald-600 px-8 py-3 font-semibold text-white">
          回首頁
        </Link>
        <a href={site.personalLine} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-emerald-600 px-8 py-3 font-semibold text-emerald-700">
          LINE ID：angra308
        </a>
      </div>
    </main>
  );
}
