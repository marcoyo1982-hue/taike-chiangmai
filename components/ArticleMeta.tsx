import Link from "next/link";
import { articleCatalog } from "@/data/article-catalog";

export function AuthorLine({ date }: { date?: string }) {
  return (
    <p className="mt-3 text-sm text-gray-500">
      作者：台客 Marco（台客在清邁）
      {date ? (
        <>
          ｜更新日期：<time dateTime={date}>{date}</time>
        </>
      ) : null}
    </p>
  );
}

export function RelatedArticles({
  category,
  currentHref,
}: {
  category: string;
  currentHref: string;
}) {
  const related = articleCatalog
    .filter((item) => item.category === category && item.href !== currentHref)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="mt-20 border-t border-stone-200 pt-10">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
        MORE TO EXPLORE
      </p>
      <h2 className="mt-2 text-3xl font-bold text-gray-900">相關文章</h2>
      <p className="mt-3 text-gray-600">繼續閱讀更多台客在清邁的分享。</p>

      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:shadow-lg"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className={
                item.containImage
                  ? "h-48 w-full bg-stone-100 object-contain"
                  : "h-48 w-full object-cover"
              }
            />
            <div className="p-5">
              <p className="text-xs font-semibold tracking-widest text-emerald-700">
                {item.category}
                {item.date ? `｜${item.date}` : ""}
              </p>
              <h3 className="mt-2 text-lg font-bold leading-snug text-gray-900 group-hover:underline">
                {item.title}
              </h3>
              <span className="mt-3 inline-block font-semibold text-emerald-600">
                繼續閱讀 →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
