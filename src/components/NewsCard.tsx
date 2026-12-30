import React from "react";
import Link from "next/link";
import { Clock, Play } from "lucide-react";
import { NewsArticle } from "@/data/news";
import { NewsImage } from "./NewsImage";

interface NewsCardProps {
  article: NewsArticle;
  variant?: "wide" | "standard";
  showSpot?: boolean;
  className?: string;
}

/**
 * Mirrors SonDakika.com `.news-box-type2` (wide dark gradient overlay)
 * and `.news-box-type3` (compact #EEEEEE card with 16:9 image & dark clock badge).
 */
export function NewsCard({
  article,
  variant = "standard",
  showSpot = false,
  className = "",
}: NewsCardProps) {
  if (variant === "wide") {
    return (
      <article
        className={`group relative rounded-[4px] overflow-hidden bg-[#11151A] h-[260px] sm:h-[295px] shadow-[0_2px_6px_rgba(0,0,0,0.08)] ${className}`}
      >
        <Link href={`/haber/${article.slug}`} className="block w-full h-full relative">
          <NewsImage
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Top-left dark translucent clock badge + category tag */}
          <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-[4px] rounded-[3px] bg-black/80 text-white text-[12px] font-semibold leading-none">
              <Clock className="w-[11px] h-[11px] text-[#FFAA2B]" />
              {article.time}
            </span>
            <span className="px-2 py-[4px] rounded-[3px] bg-[#0078B8]/90 text-white text-[10.5px] font-bold uppercase tracking-wide leading-none">
              {article.category}
            </span>
          </div>

          {article.isVideo && (
            <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2 py-[4px] rounded-[3px] bg-[#CC0700] text-white text-[11px] font-bold leading-none">
              <Play className="w-3 h-3 fill-white" />
              {article.videoDuration ?? "VİDEO"}
            </span>
          )}

          {/* Bottom 55% gradient + bold white headline */}
          <div
            className="absolute inset-x-0 bottom-0 pt-20 pb-3.5 px-4"
            style={{
              background:
                "linear-gradient(0deg, #000000 0%, rgba(0,0,0,0.68) 52%, rgba(0,0,0,0) 100%)",
            }}
          >
            <h3
              className="text-white text-[19px] sm:text-[20px] font-semibold leading-[1.32] line-clamp-2 group-hover:text-[#A8DEFF] transition-colors"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {article.title}
            </h3>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article
      className={`group rounded-[4px] overflow-hidden bg-[#EEEEEE] hover:bg-[#E7EAEE] transition-colors flex flex-col ${
        showSpot ? "h-full min-h-[270px] lg:h-[295px]" : "h-full min-h-[244px]"
      } ${className}`}
    >
      <Link href={`/haber/${article.slug}`} className="flex flex-col h-full">
        {/* 16:9 Image Container */}
        <div className="relative w-full aspect-[250/140] bg-[#D8DCE0] overflow-hidden shrink-0">
          <NewsImage
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-1.5 py-[4px] rounded-[3px] bg-black/80 text-white text-[11.5px] font-semibold leading-none">
            <Clock className="w-[11px] h-[11px] text-[#FFAA2B]" />
            {article.time}
          </span>
          {article.isVideo && (
            <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#CC0700]/90 text-white flex items-center justify-center shadow">
              <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
            </span>
          )}
        </div>

        {/* Text Body */}
        <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between">
          <div>
            <span className="inline-block text-[10.5px] font-bold uppercase tracking-wide text-[#0078B8] mb-1">
              {article.category}
            </span>
            <h3 className="text-[#1f2328] text-[15px] font-medium leading-[1.35] line-clamp-3 group-hover:text-[#0078B8] transition-colors">
              {article.title}
            </h3>
            {showSpot && (
              <p className="mt-1.5 text-[12.5px] text-[#595959] leading-[1.4] line-clamp-2">
                {article.spot}
              </p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
