"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ArticleSearchBox() {
  const [keyword, setKeyword] = useState("");
  const router = useRouter();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = keyword.trim();
    router.push(query ? `/articles?q=${encodeURIComponent(query)}` : "/articles");
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="mx-auto mt-6 flex w-full max-w-xl items-center gap-2 rounded-full bg-white p-2 shadow-xl"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="ml-3 h-5 w-5 shrink-0 text-gray-500"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <label htmlFor="home-article-search" className="sr-only">
        搜尋文章
      </label>
      <input
        id="home-article-search"
        type="search"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="搜尋：小火鍋、行李寄放、天燈、買房…"
        className="h-11 min-w-0 flex-1 bg-transparent text-base text-gray-900 outline-none placeholder:text-gray-500"
      />
      <button
        type="submit"
        className="h-11 shrink-0 rounded-full bg-emerald-600 px-5 font-semibold text-white transition hover:bg-emerald-500"
      >
        搜尋
      </button>
    </form>
  );
}
