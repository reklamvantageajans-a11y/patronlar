"use client";

import React, { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { NewsArticle } from "@/data/news";
import { NewsCard } from "./NewsCard";

interface SearchClientProps {
  initialQuery: string;
  articles: NewsArticle[];
}

const CATEGORIES = [
  { label: "Tüm Kategoriler", slug: "all" },
  { label: "İş Dünyası", slug: "is-dunyasi" },
  { label: "Ekonomi", slug: "ekonomi" },
  { label: "Finans", slug: "finans" },
  { label: "Şirketler", slug: "sirketler" },
  { label: "Teknoloji", slug: "teknoloji" },
  { label: "Enerji", slug: "enerji" },
  { label: "Emlak", slug: "emlak" },
  { label: "Gıda - Tarım", slug: "gida-tarim" },
  { label: "Turizm", slug: "turizm" },
];

export function SearchClient({ initialQuery, articles }: SearchClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return articles.filter((a) => {
      const catMatch = category === "all" || a.categorySlug === category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${a.title} ${a.spot} ${a.category} ${a.tags.join(" ")}`.toLocaleLowerCase(
        "tr-TR"
      );
      return haystack.includes(q);
    });
  }, [query, category, articles]);

  return (
    <div className="space-y-6">
      <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-[5px] p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-[#0078B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Şirket, CEO, sektör veya anahtar kelime ara..."
            className="w-full h-12 pl-11 pr-10 rounded-[5px] bg-white border border-[#D4DCE5] text-[15px] text-[#1f2328] focus:border-[#0078B8] outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Aramayı Temizle"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777] hover:text-[#111] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCategory(c.slug)}
              className={`px-3 py-1.5 rounded-[4px] text-[12.5px] font-semibold transition-colors cursor-pointer ${
                category === c.slug
                  ? "bg-[#0078B8] text-white"
                  : "bg-white border border-[#E2E8F0] text-[#333] hover:border-[#0078B8] hover:text-[#0078B8]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-[13.5px] text-[#595959]">
        <span>
          {query.trim() ? (
            <>
              <strong className="text-[#1f2328]">&ldquo;{query.trim()}&rdquo;</strong> için{" "}
              <strong className="text-[#0078B8]">{results.length}</strong> haber bulundu
            </>
          ) : (
            <>
              Toplam <strong className="text-[#0078B8]">{results.length}</strong> güncel haber listeleniyor
            </>
          )}
        </span>
      </div>

      {results.length === 0 ? (
        <div className="bg-[#F9F9F9] border border-[#E6E6E6] rounded-[5px] py-14 px-6 text-center">
          <p className="text-[16px] font-semibold text-[#1f2328] mb-1">
            Aramanızla eşleşen haber bulunamadı.
          </p>
          <p className="text-[13.5px] text-[#595959] mb-4">
            Farklı bir anahtar kelime deneyebilir veya tüm haberlere dönebilirsiniz.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="px-4 py-2 rounded bg-[#0078B8] text-white text-sm font-semibold cursor-pointer"
          >
            Tüm Haberleri Göster
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map((article) => (
            <NewsCard key={article.id} article={article} variant="standard" />
          ))}
        </div>
      )}
    </div>
  );
}
