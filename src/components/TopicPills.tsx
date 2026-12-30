import React from "react";
import Link from "next/link";
import { TOPIC_PILLS } from "@/data/brand";

/**
 * Exact SonDakika.com `.hds-abs` / `.hds-pill` floating topic strip
 * positioned directly beneath the fixed header.
 */
export function TopicPills() {
  return (
    <div className="pg-container pt-4 pb-3">
      <div
        className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar py-0.5"
        aria-label="Öne çıkan haber dosyaları"
      >
        {TOPIC_PILLS.map((pill) => (
          <Link
            key={pill.id}
            href={pill.href}
            className="shrink-0 inline-flex items-center gap-2 h-[30px] px-4 rounded-full bg-white text-[#333333] text-[13.5px] font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.10),0_0_0_1px_rgba(0,0,0,0.04)] hover:bg-[#FAFAFA] hover:shadow-[0_2px_6px_rgba(0,0,0,0.13),0_0_0_1px_rgba(0,120,184,0.22)] hover:text-[#0078B8] transition-all"
          >
            <span
              className={`w-[8px] h-[8px] rounded-full shrink-0 ${
                pill.isLive
                  ? "bg-[#CC0700] animate-live-dot"
                  : "bg-[#0078B8]"
              }`}
            />
            <span className="whitespace-nowrap">{pill.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
