import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="pg-container py-20 text-center space-y-4">
      <div
        className="text-[64px] font-black text-[#0078B8] leading-none"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        404
      </div>
      <h1 className="text-[24px] font-bold text-[#1f2328]">
        Aradığınız sayfa bulunamadı
      </h1>
      <p className="text-[14.5px] text-[#595959] max-w-md mx-auto">
        İçerik kaldırılmış veya bağlantı değişmiş olabilir. Ana sayfaya dönerek iş dünyasındaki
        son gelişmeleri takip edebilirsiniz.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0078B8] hover:bg-[#005F96] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}
