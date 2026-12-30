"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Play, Camera, ArrowRight } from "lucide-react";
import { NewsArticle } from "@/data/news";
import { NewsImage } from "./NewsImage";

interface MediaShowcaseProps {
  videoArticles: NewsArticle[];
  photoArticles: NewsArticle[];
}

/**
 * Patronlar Gündemi dark multimedia gallery strip (#000302 / #9E0B06 crimson tab accent)
 * cleanly harmonized into the 1060px editorial container right above the footer.
 */
export function MediaShowcase({ videoArticles, photoArticles }: MediaShowcaseProps) {
  const [tab, setTab] = useState<"video" | "foto">("video");
  const items = tab === "video" ? videoArticles.slice(0, 4) : photoArticles.slice(0, 4);

  return (
    <section className="w-full bg-[#0C0F14] py-9 border-t border-white/10" aria-label="Multimedya Galerisi">
      <div className="pg-container">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "video"}
              onClick={() => setTab("video")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-[13.5px] font-bold tracking-wide uppercase transition-colors cursor-pointer ${
                tab === "video"
                  ? "bg-[#CC0700] text-white"
                  : "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              PATRONLAR GÜNDEMİ TV
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "foto"}
              onClick={() => setTab("foto")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-[13.5px] font-bold tracking-wide uppercase transition-colors cursor-pointer ${
                tab === "foto"
                  ? "bg-[#0078B8] text-white"
                  : "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              FOTO GALERİ
            </button>
          </div>

          <Link
            href={`/galeri?tab=${tab}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#4DC0FF] hover:text-white transition-colors"
          >
            Tüm Galeriyi Gör
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/haber/${item.slug}`}
              className="group rounded-[4px] overflow-hidden bg-[#161B22] border border-white/5 hover:border-[#0078B8]/60 transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-black overflow-hidden">
                <NewsImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  className={`absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-bold text-white shadow ${
                    tab === "video" ? "bg-[#CC0700]/90" : "bg-[#0078B8]/90"
                  }`}
                >
                  {tab === "video" ? (
                    <>
                      <Play className="w-3 h-3 fill-white" />
                      {item.videoDuration ?? "02:30"}
                    </>
                  ) : (
                    <>
                      <Camera className="w-3 h-3" />
                      Galeri
                    </>
                  )}
                </span>
              </div>
              <div className="p-3 flex-1">
                <span className="text-[10.5px] font-bold uppercase text-[#4DC0FF]">
                  {item.category}
                </span>
                <h3 className="mt-1 text-white text-[14px] font-semibold leading-[1.38] line-clamp-2 group-hover:text-[#A8DEFF] transition-colors">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
