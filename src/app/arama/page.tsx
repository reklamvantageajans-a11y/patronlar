import React from "react";
import type { Metadata } from "next";
import { NEWS_ARTICLES } from "@/data/news";
import { TopicPills } from "@/components/TopicPills";
import { SearchClient } from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Haber Arama & Arşiv",
  description: "Patronlar Gündemi haber arşivi ve anlık kelime arama.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const initialQuery = typeof q === "string" ? q : "";

  return (
    <>
      <TopicPills />
      <div className="pg-container pt-2 pb-14 space-y-6">
        <div className="w-full h-[48px] bg-[#EEEEEE] border-l-[5px] border-[#0078B8] flex items-center px-4">
          <h1
            className="text-[24px] sm:text-[28px] font-bold text-[#1f2328]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Haber Arama & Arşiv
          </h1>
        </div>

        <SearchClient initialQuery={initialQuery} articles={NEWS_ARTICLES} />
      </div>
    </>
  );
}
