"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Clock, ArrowUp, ArrowDown, Radio } from "lucide-react";
import { NewsArticle } from "@/data/news";
import { MARKET_DATA } from "@/data/brand";
import { NewsImage } from "./NewsImage";

interface HeroSectionProps {
  topArticles: NewsArticle[];
  sliderArticles: NewsArticle[];
  sideArticles: NewsArticle[];
  liveStreamArticles: NewsArticle[];
}

export function HeroSection({
  topArticles,
  sliderArticles,
  sideArticles,
  liveStreamArticles,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = sliderArticles.length;
  const activeSlide = sliderArticles[activeIndex] ?? sliderArticles[0];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, [isPaused, handleNext, count]);

  if (!activeSlide) return null;

  return (
    <section className="pg-container pt-4 pb-6" aria-label="Manşetler ve Piyasalar">
      {/* Top 4-Card News Strip above Main Manşet (hidden on mobile) */}
      {topArticles.length > 0 && (
        <div className="hidden lg:grid lg:grid-cols-4 gap-5 mb-5">
          {topArticles.map((article) => (
            <Link
              key={article.id}
              href={`/haber/${article.slug}`}
              className="group block"
            >
              <div className="w-full aspect-[16/10] overflow-hidden rounded-[2px] bg-[#E5E7EB] mb-2">
                <NewsImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h2 className="text-[13.5px] sm:text-[14.5px] font-bold leading-[1.35] text-[#1f2328] line-clamp-3 group-hover:text-[#0078B8] transition-colors">
                {article.title}
              </h2>
            </Link>
          ))}
        </div>
      )}

      {/* SonDakika exact 1060px grid: 740px left + 20px gap + 300px right */}
      <div className="flex flex-col lg:flex-row gap-5 items-stretch">
        {/* LEFT COLUMN (740px on desktop): Main Manşet Slider + 5-Col Finance Bar */}
        <div className="w-full lg:w-[740px] shrink-0 flex flex-col gap-5">
          {/* Main Manşet Slider (mirrors SonDakika #sondakika-slider) */}
          <div
            className="w-full rounded-[4px] overflow-hidden bg-black shadow-[0_4px_12px_rgba(0,0,0,0.09)]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Visual Slide Area (740x460 aspect) */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[740/460] bg-[#0D1117] overflow-hidden group">
              <Link
                href={`/haber/${activeSlide.slug}`}
                className="block w-full h-full relative"
              >
                <NewsImage
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  priority
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />

                {/* Bottom Gradient & Headline Overlay (exact SonDakika .new3blur-background) */}
                <div
                  className="absolute inset-x-0 bottom-0 pt-24 pb-5 px-5 sm:px-6 flex flex-col justify-end"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.58) 45%, rgba(0,0,0,0.92) 100%)",
                  }}
                >
                  <h1
                    className="text-white text-[20px] sm:text-[26px] md:text-[29px] font-bold leading-[1.22] tracking-[-0.015em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.55)]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {activeSlide.title}
                  </h1>
                </div>
              </Link>

              {/* Circular Prev / Next Buttons (exact SonDakika .new3btn-container) */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Önceki Manşet"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] rounded-full bg-black/55 hover:bg-[#0078B8] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Sonraki Manşet"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] rounded-full bg-black/55 hover:bg-[#0078B8] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Dot Pagination Strip */}
            <div
              className="flex items-center justify-center gap-3 bg-[#F9F9F9] h-[42px] border-t border-[#E6E6E6] px-3"
              role="tablist"
              aria-label="Manşet Sayfaları"
            >
              {sliderArticles.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Manşet ${idx + 1}: ${slide.title}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full shrink-0 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "w-[14px] h-[14px] bg-[#0078B8] ring-2 ring-[#0078B8]/25"
                        : "w-[11px] h-[11px] bg-[#C7CDD4] hover:bg-[#0078B8]/60"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* 4-Column Finance / Currency Ticker Strip (fixed 4 columns on mobile & desktop) */}
          <div className="w-full bg-[#F9F9F9] rounded-[4px] border border-[#ECEEEF] py-2.5 sm:py-3.5 px-1">
            <div className="grid grid-cols-4">
              {MARKET_DATA.map((item, idx) => {
                const isUp = item.direction === "up";
                return (
                  <Link
                    key={item.id}
                    href="/kategori/finans"
                    className={`group flex flex-col px-1.5 sm:px-3.5 py-1 sm:py-1.5 transition-colors hover:bg-white/80 rounded min-w-0 ${
                      idx < MARKET_DATA.length - 1
                        ? "border-r border-[#E6F0FA]"
                        : ""
                    }`}
                  >
                    <span className="text-[11px] sm:text-[14px] font-medium text-[#333333] mb-1 sm:mb-1.5 truncate group-hover:text-[#0078B8] transition-colors">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                      <span
                        className={`w-[22px] h-[22px] sm:w-[36px] sm:h-[36px] rounded-[4px] sm:rounded-[6px] flex items-center justify-center shrink-0 ${
                          isUp
                            ? "bg-[#E6F4EC] text-[#006633]"
                            : "bg-[#FDECEC] text-[#B30000]"
                        }`}
                      >
                        {isUp ? (
                          <ArrowUp className="w-3 h-3 sm:w-[18px] sm:h-[18px]" strokeWidth={2.5} />
                        ) : (
                          <ArrowDown className="w-3 h-3 sm:w-[18px] sm:h-[18px]" strokeWidth={2.5} />
                        )}
                      </span>
                      <div className="leading-tight min-w-0">
                        <div
                          className={`text-[12px] sm:text-[16.5px] font-bold tracking-[-0.02em] truncate ${
                            isUp ? "text-[#006633]" : "text-[#B30000]"
                          }`}
                        >
                          {item.value}
                        </div>
                        <div
                          className={`text-[10px] sm:text-[12.5px] font-medium mt-0.5 truncate ${
                            isUp ? "text-[#006633]/85" : "text-[#B30000]/85"
                          }`}
                        >
                          {item.change}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (300px on desktop): 2 Featured Side Cards + Live Son Dakika Stream */}
        <aside className="w-full lg:w-[300px] shrink-0 flex flex-col gap-4 justify-between">
          {/* 2 Featured Executive Cards (inspired by Patronlar Gündemi's side showcase) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {sideArticles.slice(0, 2).map((article) => (
              <Link
                key={article.id}
                href={`/haber/${article.slug}`}
                className="group relative block rounded-[4px] overflow-hidden bg-[#11151A] h-[178px] shadow-[0_2px_6px_rgba(0,0,0,0.08)]"
              >
                <NewsImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.92) 100%)",
                  }}
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 px-1.5 py-[3px] rounded-[3px] bg-black/80 text-white text-[11px] font-semibold">
                    <Clock className="w-3 h-3 text-[#FFAA2B]" />
                    {article.time}
                  </span>
                  <span className="px-1.5 py-[3px] rounded-[3px] bg-[#CC0700] text-white text-[10px] font-bold uppercase">
                    {article.category}
                  </span>
                </div>
                <h2 className="absolute bottom-2.5 left-3 right-3 text-white text-[14.5px] font-bold leading-[1.3] line-clamp-2 group-hover:text-[#A8DEFF] transition-colors">
                  {article.title}
                </h2>
              </Link>
            ))}
          </div>

          {/* Compact Live Breaking Feed Box */}
          <div className="flex-1 rounded-[4px] border border-[#E5E7EB] bg-[#F9F9F9] flex flex-col overflow-hidden">
            <div className="px-3.5 py-2.5 bg-[#000000] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-[#FF3B30] animate-live-dot" />
                <span className="text-[12.5px] font-extrabold tracking-wide uppercase">
                  SON DAKİKA AKIŞI
                </span>
              </div>
              <Link
                href="/kategori/son-dakika"
                className="text-[11px] text-[#4DC0FF] hover:underline font-semibold"
              >
                Tümü
              </Link>
            </div>
            <ul className="divide-y divide-[#E6E6E6] flex-1">
              {liveStreamArticles.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/haber/${item.slug}`}
                    className="flex items-start gap-2.5 px-3.5 py-2.5 hover:bg-white transition-colors group"
                  >
                    <span className="shrink-0 mt-0.5 text-[11.5px] font-bold text-[#CC0700] bg-[#CC0700]/10 px-1.5 py-0.5 rounded">
                      {item.time}
                    </span>
                    <span className="text-[13px] font-medium text-[#222222] leading-[1.35] line-clamp-2 group-hover:text-[#0078B8] transition-colors">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
