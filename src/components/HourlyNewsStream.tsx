"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Play, X, Clock, ArrowRight } from "lucide-react";
import { NewsArticle } from "@/data/news";
import { NewsCard } from "./NewsCard";
import { NewsImage } from "./NewsImage";

interface HourlyGroup {
  hour: string;
  articles: NewsArticle[];
}

interface HourlyNewsStreamProps {
  hourlyGroups: HourlyGroup[];
  videoArticles: NewsArticle[];
  allArticles: NewsArticle[];
}

const QUICK_FILTERS = [
  { label: "Tümü", slug: "all" },
  { label: "İş Dünyası", slug: "is-dunyasi" },
  { label: "Ekonomi", slug: "ekonomi" },
  { label: "Finans", slug: "finans" },
  { label: "Şirketler", slug: "sirketler" },
  { label: "Teknoloji", slug: "teknoloji" },
  { label: "Enerji", slug: "enerji" },
  { label: "Emlak", slug: "emlak" },
  { label: "Turizm", slug: "turizm" },
];

export function HourlyNewsStream({
  hourlyGroups,
  videoArticles,
  allArticles,
}: HourlyNewsStreamProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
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

  const filteredArticles =
    selectedCategory === "all"
      ? []
      : allArticles.filter((a) => a.categorySlug === selectedCategory);

  return (
    <section className="pg-container pb-10" aria-label="Saatlik Haber Akışı">
      {/* Subtle Modern Filter Strip right above the SonDakika hourly feed */}
      <div className="flex items-center justify-between gap-3 mb-5 pb-2 border-b border-[#EAEAEA]">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_FILTERS.map((f) => {
            const active = selectedCategory === f.slug;
            return (
              <button
                key={f.slug}
                type="button"
                onClick={() => setSelectedCategory(f.slug)}
                className={`shrink-0 px-3 py-1.5 rounded-[4px] text-[13px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0078B8] text-white"
                    : "bg-[#F4F5F7] text-[#333333] hover:bg-[#E7EBF0] hover:text-[#0078B8]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <span className="hidden md:inline-flex items-center gap-1.5 text-[12px] text-[#595959] shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#CC0700] animate-live-dot" />
          Canlı Akış · 30.12.2026
        </span>
      </div>

      {/* Filtered Category View vs Default SonDakika Hourly Chronological Stream */}
      {selectedCategory !== "all" ? (
        <div className="space-y-6">
          <div className="w-full h-[48px] bg-[#EEEEEE] border-l-[4px] border-[#0078B8] flex items-center justify-between px-3.5">
            <h2
              className="text-[24px] sm:text-[28px] font-bold text-[#1f2328] tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {QUICK_FILTERS.find((f) => f.slug === selectedCategory)?.label} Haberleri
            </h2>
            <Link
              href={`/kategori/${selectedCategory}`}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0078B8] hover:underline"
            >
              Kategoriye Git
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredArticles.map((article, idx) => (
              <NewsCard
                key={article.id}
                article={article}
                variant={idx === 0 ? "wide" : "standard"}
                showSpot={idx === 1 || idx === 2}
                className={idx === 0 ? "sm:col-span-2" : ""}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {hourlyGroups.map((group, groupIdx) => {
            const isFirstHour = groupIdx === 0;
            const leadCard = group.articles[0];
            const secondCard = group.articles[1];
            const thirdCard = group.articles[2];
            const secondRowCards = group.articles.slice(3, 7);

            return (
              <div key={group.hour} className="space-y-5">
                {/* Exact SonDakika `.news-big-date` Hourly Divider Bar */}
                <div
                  className={`w-full h-[48px] bg-[#EEEEEE] border-l-[4px] flex items-center justify-between pl-3 pr-4 ${
                    isFirstHour ? "border-[#CC0700]" : "border-[#0078B8]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[34px] sm:text-[38px] font-normal leading-none text-[#1f2328] tracking-[-0.02em]">
                      {group.hour}
                    </span>
                    {isFirstHour && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#CC0700] text-white text-[10.5px] font-bold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-live-dot" />
                        SON SAAT
                      </span>
                    )}
                  </div>
                  <span className="text-[12px] font-medium text-[#666666]">
                    {group.articles.length} gelişme
                  </span>
                </div>

                {/* Row 1: Exact SonDakika Asymmetric 4-Col Row (only for full 7-card blocks) */}
                {group.articles.length >= 5 ? (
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

                    {/* Slot 3 in first hour: Iconic SonDakika "Günün Öne Çıkan Haberleri" Video Card */}
                    {isFirstHour && activeVideo ? (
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
                ) : null}

                {/* Row 2: Exact SonDakika 4 Equal Cards (or 4-col grid for shorter blocks like 11:00) */}
                {group.articles.length >= 4 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {(group.articles.length === 4 ? group.articles : secondRowCards).map(
                      (article) => (
                        <NewsCard
                          key={article.id}
                          article={article}
                          variant="standard"
                        />
                      )
                    )}
                  </div>
                )}

                {/* If first hour replaced thirdCard with the Video Widget, surface thirdCard cleanly inside Row 2 if needed — already handled by our 7-card structure, plus link to all videos */}
              </div>
            );
          })}
        </div>
      )}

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
