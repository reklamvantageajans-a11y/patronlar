"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Play, X, Clock, ArrowRight } from "lucide-react";
import { NewsArticle, CategoryGroup } from "@/data/news";
import { NewsCard } from "./NewsCard";
import { NewsImage } from "./NewsImage";

interface HourlyNewsStreamProps {
  categoryGroups: CategoryGroup[];
  videoArticles: NewsArticle[];
}

export function HourlyNewsStream({
  categoryGroups,
  videoArticles,
}: HourlyNewsStreamProps) {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  useEffect(() => {
    if (!videoModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoModalOpen]);

  const activeVideo = videoArticles[activeVideoIndex] ?? videoArticles[0];

  return (
    <section className="pg-container pb-10" aria-label="Kategori Haber Akışı">
        <div className="space-y-10">
          {categoryGroups.map((group, groupIdx) => {
            const isFirstCategory = groupIdx === 0;
            const leadCard = group.articles[0];
            const secondCard = group.articles[1];
            const thirdCard = group.articles[2];
            const remainingCards = group.articles.slice(3);

            return (
              <div key={group.slug} className="space-y-5">
                {/* Category Divider Bar */}
                <div
                  className={`w-full h-[48px] bg-[#EEEEEE] border-l-[4px] flex items-center justify-between pl-3.5 pr-4 ${
                    isFirstCategory ? "border-[#CC0700]" : "border-[#0078B8]"
                  }`}
                >
                  <h2
                    className="text-[22px] sm:text-[26px] font-bold leading-none text-[#1f2328] tracking-[-0.015em]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {group.name}
                  </h2>
                  <Link
                    href={`/kategori/${group.slug}`}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0078B8] hover:underline"
                  >
                    Tümünü Gör
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Category Grid */}
                {group.articles.length >= 5 ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {leadCard && (
                        <NewsCard
                          article={leadCard}
                          variant="wide"
                          className="sm:col-span-2"
                        />
                      )}
                      {secondCard && (
                        <NewsCard article={secondCard} variant="standard" showSpot />
                      )}

                      {isFirstCategory && activeVideo ? (
                        <div className="rounded-[4px] overflow-hidden bg-[#EEEEEE] flex flex-col h-full min-h-[270px] lg:h-[295px] group">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveVideoIndex(0);
                              setVideoModalOpen(true);
                            }}
                            className="relative w-full aspect-[250/140] bg-black overflow-hidden shrink-0 cursor-pointer text-left"
                            aria-label="Günün Öne Çıkan Haberleri videosunu oynat"
                          >
                            <NewsImage
                              src={activeVideo.image}
                              alt={activeVideo.title}
                              className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                              <span className="w-12 h-12 rounded-full bg-[#CC0700]/95 group-hover:bg-[#0078B8] text-white flex items-center justify-center shadow-lg transition-colors">
                                <Play className="w-5 h-5 fill-white ml-0.5" />
                              </span>
                            </div>
                            <div className="absolute bottom-2 inset-x-2 bg-white/95 text-[#111] text-[10.5px] font-extrabold tracking-wide uppercase text-center py-1 rounded-[2px] shadow">
                              GÜNÜN ÖNE ÇIKAN HABERLERİ
                            </div>
                          </button>
                          <div className="p-3 flex-1 flex flex-col justify-between">
                            <div>
                              <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase text-[#CC0700] mb-1">
                                VİDEO BÜLTEN · {activeVideo.videoDuration ?? "02:45"}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveVideoIndex(0);
                                  setVideoModalOpen(true);
                                }}
                                className="text-left text-[#1f2328] text-[15px] font-semibold leading-[1.35] line-clamp-2 hover:text-[#0078B8] transition-colors cursor-pointer"
                              >
                                Günün Öne Çıkan İş Dünyası Haberleri
                              </button>
                              <p className="mt-1 text-[12px] text-[#595959] line-clamp-2">
                                {activeVideo.title}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        thirdCard && (
                          <NewsCard article={thirdCard} variant="standard" showSpot />
                        )
                      )}
                    </div>

                    {remainingCards.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {remainingCards.slice(0, 4).map((article) => (
                          <NewsCard
                            key={article.id}
                            article={article}
                            variant="standard"
                          />
                        ))}
                      </div>
                    )}
                  </>
                ) : group.articles.length === 4 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {group.articles.map((article) => (
                      <NewsCard
                        key={article.id}
                        article={article}
                        variant="standard"
                      />
                    ))}
                  </div>
                ) : group.articles.length === 3 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {group.articles.map((article, idx) => (
                      <NewsCard
                        key={article.id}
                        article={article}
                        variant={idx === 0 ? "wide" : "standard"}
                        showSpot={idx > 0}
                        className={idx === 0 ? "sm:col-span-2" : ""}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {group.articles.map((article) => (
                      <NewsCard
                        key={article.id}
                        article={article}
                        variant="wide"
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      {/* Interactive Video Briefing Modal */}
      {videoModalOpen && activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Günün Öne Çıkan İş Dünyası Haberleri"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-[2px]"
            onClick={() => setVideoModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-[760px] bg-[#11151A] text-white rounded-lg overflow-hidden shadow-2xl border border-white/10">
            <div className="flex items-center justify-between px-4 py-3 bg-[#000000] border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#CC0700] text-[11px] font-bold uppercase">
                  VİDEO BÜLTEN
                </span>
                <span className="text-sm font-semibold">
                  Günün Öne Çıkan İş Dünyası Haberleri
                </span>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Kapat"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black overflow-hidden">
              <NewsImage
                src={activeVideo.image}
                alt={activeVideo.title}
                className="w-full h-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-6">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#4DC0FF] font-semibold mb-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {activeVideo.time} · {activeVideo.category} · Süre: {activeVideo.videoDuration ?? "02:30"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold leading-snug mb-2">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-white/80 line-clamp-2 mb-4">
                  {activeVideo.spot}
                </p>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/haber/${activeVideo.slug}`}
                    onClick={() => setVideoModalOpen(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0078B8] hover:bg-[#0088D1] text-white text-sm font-semibold transition-colors"
                  >
                    Haberin Detayını Oku
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Video Playlist Strip */}
            <div className="p-3 bg-[#181D24] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {videoArticles.slice(0, 3).map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveVideoIndex(idx)}
                  className={`flex items-center gap-2.5 p-2 rounded text-left transition-colors cursor-pointer ${
                    idx === activeVideoIndex
                      ? "bg-[#0078B8]/25 ring-1 ring-[#0078B8]"
                      : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="w-16 h-10 rounded overflow-hidden shrink-0 bg-black relative">
                    <NewsImage
                      src={v.image}
                      alt={v.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-[#4DC0FF] font-semibold">
                      {v.videoDuration ?? "02:15"}
                    </div>
                    <div className="text-[12px] font-medium text-white line-clamp-2 leading-tight">
                      {v.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
