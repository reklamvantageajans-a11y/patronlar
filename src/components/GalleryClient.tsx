"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Play, Camera, X, ArrowRight, Clock } from "lucide-react";
import { NewsArticle } from "@/data/news";
import { NewsImage } from "./NewsImage";

interface GalleryClientProps {
  initialTab: "foto" | "video";
  videoArticles: NewsArticle[];
  photoArticles: NewsArticle[];
}

export function GalleryClient({
  initialTab,
  videoArticles,
  photoArticles,
}: GalleryClientProps) {
  const [tab, setTab] = useState<"foto" | "video">(initialTab);
  const [selected, setSelected] = useState<NewsArticle | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const items = tab === "video" ? videoArticles : photoArticles;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-[#E5E7EB] pb-3">
        <button
          type="button"
          onClick={() => setTab("foto")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-[13.5px] font-bold uppercase cursor-pointer transition-colors ${
            tab === "foto"
              ? "bg-[#0078B8] text-white"
              : "bg-[#F3F4F6] text-[#333] hover:bg-[#E5E7EB]"
          }`}
        >
          <Camera className="w-4 h-4" />
          Foto Galeri ({photoArticles.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("video")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-[13.5px] font-bold uppercase cursor-pointer transition-colors ${
            tab === "video"
              ? "bg-[#CC0700] text-white"
              : "bg-[#F3F4F6] text-[#333] hover:bg-[#E5E7EB]"
          }`}
        >
          <Play className="w-4 h-4 fill-current" />
          Video Galeri ({videoArticles.length})
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group text-left rounded-[4px] overflow-hidden bg-[#161B22] text-white flex flex-col shadow hover:shadow-lg transition-all cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full bg-black overflow-hidden">
              <NewsImage
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span
                className={`absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-bold text-white ${
                  tab === "video" ? "bg-[#CC0700]" : "bg-[#0078B8]"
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
                    Büyüt
                  </>
                )}
              </span>
            </div>
            <div className="p-3.5 flex-1">
              <div className="text-[11px] font-bold uppercase text-[#4DC0FF]">
                {item.category} · {item.time}
              </div>
              <h2 className="mt-1 text-[14.5px] font-semibold leading-[1.38] line-clamp-2 group-hover:text-[#A8DEFF] transition-colors">
                {item.title}
              </h2>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-[2px]"
            onClick={() => setSelected(null)}
          />
          <div className="relative z-10 w-full max-w-[760px] bg-[#11151A] text-white rounded-lg overflow-hidden shadow-2xl border border-white/10">
            <div className="flex items-center justify-between px-4 py-3 bg-black border-b border-white/10">
              <span className="text-xs font-bold uppercase text-[#4DC0FF]">
                {selected.category}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Kapat"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black overflow-hidden">
              <NewsImage
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs text-white/60">
                <Clock className="w-3.5 h-3.5" />
                {selected.date} · {selected.time}
              </div>
              <h3 className="text-xl font-bold leading-snug">{selected.title}</h3>
              <p className="text-sm text-white/80 leading-relaxed">{selected.spot}</p>
              <div className="pt-2">
                <Link
                  href={`/haber/${selected.slug}`}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0078B8] hover:bg-[#0088D1] text-white text-sm font-semibold transition-colors"
                >
                  Haberin Tamamını Oku
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
