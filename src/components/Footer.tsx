"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUp, Smartphone, Globe } from "lucide-react";
import { BRAND, PRIMARY_NAV, SECONDARY_NAV } from "@/data/brand";
import { BrandLogo } from "./BrandLogo";

/**
 * Mirrors SonDakika.com's 3-column dark slate footer structure
 * populated with Patronlar Gündemi's real corporate metadata, legal links, and socials.
 */
export function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="w-full bg-[#2B3036] text-[#D8DDE2] border-t-4 border-[#0078B8]">
        <div className="pg-container py-11">
          {/* SonDakika 3-column .fwrapper structure */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Column 1: Brand Logo, Tagline, Quick Corporate Links & Socials */}
            <div className="lg:col-span-3 space-y-3.5">
              <Link href="/" className="inline-block" title={BRAND.name}>
                <BrandLogo size="sm" />
              </Link>
              <p className="text-[12.5px] text-white/80 leading-relaxed">
                {BRAND.footerSubline}
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[12px] font-medium text-white/85">
                <Link href="/kunye" className="hover:text-[#4DC0FF] transition-colors">
                  Künye
                </Link>
                <Link href="/iletisim" className="hover:text-[#4DC0FF] transition-colors">
                  İletişim
                </Link>
                <Link href="/gizlilik-ilkeleri" className="hover:text-[#4DC0FF] transition-colors">
                  Gizlilik
                </Link>
                <Link href="/cerez-politikasi" className="hover:text-[#4DC0FF] transition-colors">
                  Çerezler
                </Link>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-2 pt-1">
                {BRAND.socials.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="w-8 h-8 rounded bg-white/10 hover:bg-[#0078B8] text-white text-[11px] font-bold flex items-center justify-center transition-colors"
                  >
                    {s.key === "facebook" && "f"}
                    {s.key === "x" && "𝕏"}
                    {s.key === "instagram" && "ig"}
                    {s.key === "youtube" && "▶"}
                    {s.key === "linkedin" && "in"}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Category Nav, Legal / 5846 Notice, SEO Tagline & Bracketed Policy Links */}
            <div className="lg:col-span-7 space-y-3.5">
              <nav aria-label="Footer Kategorileri" className="flex flex-wrap gap-x-4 gap-y-1.5">
                {[...PRIMARY_NAV, ...SECONDARY_NAV.slice(0, 5)].map((item) => (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className="text-[13px] font-semibold text-white hover:text-[#4DC0FF] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <p className="text-[11.5px] text-white/65 leading-[1.6]">
                {BRAND.legalNotice} {BRAND.copyright}
              </p>

              <p className="text-[12px] font-semibold text-white/95">
                PATRONLAR GÜNDEMİ: İş Dünyası, Ekonomi, Finans, Şirket Haberleri, CEO Atamaları ve
                24 Saat Son Dakika Gelişmeleri
              </p>

              <div className="text-[11.5px] text-white/75 flex flex-wrap gap-x-2 gap-y-1 leading-relaxed">
                <Link href="/kunye" className="hover:text-white transition-colors">
                  [Künye]
                </Link>
                <span>-</span>
                <Link href="/iletisim" className="hover:text-white transition-colors">
                  [İletişim]
                </Link>
                <span>-</span>
                <Link href="/gizlilik-ilkeleri" className="hover:text-white transition-colors">
                  [Gizlilik İlkeleri]
                </Link>
                <span>-</span>
                <Link href="/cerez-politikasi" className="hover:text-white transition-colors">
                  [Çerez Politikası]
                </Link>
                <span>-</span>
                <Link href="/galeri" className="hover:text-white transition-colors">
                  [Foto & Video Galeri]
                </Link>
                <span>-</span>
                <Link href="/arama" className="hover:text-white transition-colors">
                  [Haber Arşivi]
                </Link>
              </div>

              <div className="pt-2 border-t border-white/10 text-[11px] text-white/50 flex flex-wrap justify-between gap-2">
                <span>{BRAND.publisher} · {BRAND.address}</span>
                <span>{BRAND.newsAgency}</span>
              </div>
            </div>

            {/* Column 3: Mobile App Badges (mirrors SonDakika .col3 App Store + Google Play stack) */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col gap-2.5">
              <Link
                href="/iletisim"
                className="flex items-center gap-2.5 px-3 py-2 rounded bg-[#14171A] hover:bg-black border border-white/15 transition-colors"
              >
                <Smartphone className="w-5 h-5 text-white shrink-0" />
                <div className="leading-tight">
                  <div className="text-[9px] text-white/65 uppercase">Yakında</div>
                  <div className="text-[12px] font-bold text-white">App Store</div>
                </div>
              </Link>
              <Link
                href="/iletisim"
                className="flex items-center gap-2.5 px-3 py-2 rounded bg-[#14171A] hover:bg-black border border-white/15 transition-colors"
              >
                <Globe className="w-5 h-5 text-[#4DC0FF] shrink-0" />
                <div className="leading-tight">
                  <div className="text-[9px] text-white/65 uppercase">Yakında</div>
                  <div className="text-[12px] font-bold text-white">Google Play</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Patronlar Gündemi Signature Crimson Scroll-To-Top Button (--theme-scrollup-bg: #CC0700) */}
      {showTopBtn && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Yukarı Çık"
          title="Yukarı Çık"
          className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-[4px] bg-[#CC0700] hover:bg-[#0078B8] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
