import React from "react";
import type { Metadata } from "next";
import { NEWS_ARTICLES, VIDEO_ARTICLES } from "@/data/news";
import { TopicPills } from "@/components/TopicPills";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Foto & Video Galeri",
  description: "Patronlar Gündemi iş dünyası, ekonomi ve şirketler multimedya galerisi.",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const initialTab = tab === "video" ? "video" : "foto";

  return (
    <>
      <TopicPills />
      <div className="pg-container pt-2 pb-14 space-y-6">
        <div className="w-full h-[48px] bg-[#EEEEEE] border-l-[5px] border-[#CC0700] flex items-center px-4">
          <h1
            className="text-[24px] sm:text-[28px] font-bold text-[#1f2328]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Multimedya · Foto & Video Galeri
          </h1>
        </div>

        <GalleryClient
          initialTab={initialTab}
          videoArticles={VIDEO_ARTICLES}
          photoArticles={NEWS_ARTICLES.slice(0, 16)}
        />
      </div>
    </>
  );
}
