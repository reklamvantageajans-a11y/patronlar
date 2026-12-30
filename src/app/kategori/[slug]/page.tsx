import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { ALL_CATEGORIES } from "@/data/brand";
import { NEWS_ARTICLES, getArticlesByCategory } from "@/data/news";
import { TopicPills } from "@/components/TopicPills";
import { NewsCard } from "@/components/NewsCard";

export async function generateStaticParams() {
  return Object.keys(ALL_CATEGORIES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = ALL_CATEGORIES[slug];
  return {
    title: info ? `${info.name} Haberleri` : "Kategori Haberleri",
    description:
      info?.description ??
      "Patronlar Gündemi kategori haberleri ve iş dünyası son dakika gelişmeleri.",
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoryInfo = ALL_CATEGORIES[slug] ?? {
    name: slug.replace(/-/g, " ").toUpperCase(),
    description: "İş dünyası ve ekonomiden güncel gelişmeler.",
  };

  const categoryArticles = getArticlesByCategory(slug);
  const extraArticles =
    categoryArticles.length < 6
      ? NEWS_ARTICLES.filter((a) => a.categorySlug !== slug).slice(
          0,
          Math.max(4, 8 - categoryArticles.length)
        )
      : [];

  return (
    <>
      <TopicPills />

      <div className="pg-container pt-2 pb-14 space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Sayfa Yolu"
          className="flex items-center gap-1.5 text-[13.5px] text-[#595959]"
        >
          <Link href="/" className="hover:text-[#0078B8]">
            Ana Sayfa
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#999]" />
          <span className="font-semibold text-[#0078B8]">{categoryInfo.name}</span>
        </nav>

        {/* SonDakika-style Category Header Bar */}
        <div className="w-full bg-[#EEEEEE] border-l-[5px] border-[#0078B8] px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1
              className="text-[28px] sm:text-[34px] font-bold text-[#1f2328] leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {categoryInfo.name}
            </h1>
            <p className="text-[14px] text-[#595959] mt-0.5">
              {categoryInfo.description}
            </p>
          </div>
          <span className="shrink-0 text-[12.5px] font-semibold text-[#0078B8] bg-white px-3 py-1 rounded border border-[#DCE6EF]">
            {categoryArticles.length > 0
              ? `${categoryArticles.length} haber listeleniyor`
              : "Güncel İş Dünyası Seçkisi"}
          </span>
        </div>

        {/* Category News Grid */}
        {categoryArticles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categoryArticles.map((article, idx) => (
              <NewsCard
                key={article.id}
                article={article}
                variant={idx === 0 ? "wide" : "standard"}
                showSpot={idx === 1 || idx === 2}
                className={idx === 0 ? "sm:col-span-2" : ""}
              />
            ))}
          </div>
        )}

        {/* Recommended Cross-Category Feed for Lighter Categories */}
        {extraArticles.length > 0 && (
          <section className="pt-4 space-y-5">
            <div className="w-full h-[44px] bg-[#EEEEEE] border-l-[4px] border-[#CC0700] flex items-center px-3.5">
              <h2
                className="text-[20px] font-bold text-[#1f2328]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                İş Dünyasından Öne Çıkan Diğer Haberler
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {extraArticles.map((article) => (
                <NewsCard key={article.id} article={article} variant="standard" />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
