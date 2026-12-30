"use client";

import React, { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Search, LogIn, Menu, X, ChevronRight, User, Lock } from "lucide-react";
import { BRAND, PRIMARY_NAV, SECONDARY_NAV } from "@/data/brand";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginSubmitted, setLoginSubmitted] = useState(false);

  useEffect(() => {
    if (!loginModalOpen && !mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLoginModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [loginModalOpen, mobileMenuOpen]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/arama");
      return;
    }
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(`/arama?q=${encodeURIComponent(trimmed)}`);
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;
    setLoginSubmitted(true);
    setTimeout(() => {
      setLoginSubmitted(false);
      setLoginModalOpen(false);
      setLoginEmail("");
    }, 1500);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full shadow-[0_2px_10px_rgba(0,0,0,0.14)]">
        {/* Desktop Primary Brand Bar (mirrors SonDakika 70px vivid top bar with Patronlar Gündemi corporate blue) */}
        <div className="hidden lg:block bg-gradient-to-r from-[#00629B] via-[#0078B8] to-[#0083C9] h-[70px]">
          <div className="pg-container relative h-full flex items-end pb-[12px]">
            {/* Top-right micro slogan (exact SonDakika #slogan placement) */}
            <div className="absolute top-[7px] right-0 text-[11px] font-normal text-white/90 tracking-[0.01em] select-none">
              {BRAND.headerMicroSlogan}
            </div>

            {/* Logo */}
            <Link
              href="/"
              className="shrink-0 mr-3 flex items-center hover:opacity-95 transition-opacity pb-[2px]"
              title={BRAND.headerMicroSlogan}
            >
              <BrandLogo size="md" />
            </Link>

            {/* Primary Nav (7 bold uppercase categories) */}
            <nav aria-label="Ana Kategoriler" className="flex-1 px-2">
              <ul className="flex items-center justify-evenly gap-2">
                {PRIMARY_NAV.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={item.href}
                        className={`text-[13px] xl:text-[13.5px] font-bold tracking-[0.01em] whitespace-nowrap transition-colors py-1 border-b-2 ${
                          isActive
                            ? "text-white border-white"
                            : "text-white border-transparent hover:text-[#CBEBFF] hover:border-[#CBEBFF]/70"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Controls: Search Pill + Üye Girişi Pill (mirrors SonDakika right cluster) */}
            <div className="shrink-0 flex items-center gap-2 ml-1.5">
              <form
                onSubmit={handleSearchSubmit}
                className="relative flex items-center"
                role="search"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ara"
                  aria-label="Haberlerde ara"
                  className="w-[106px] focus:w-[144px] transition-all duration-200 h-[27px] rounded-[18px] bg-white text-[#1f2328] placeholder-[#737373] text-[12.5px] pl-3 pr-7 outline-none shadow-inner"
                />
                <button
                  type="submit"
                  aria-label="Arama Yap"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-[22px] h-[22px] rounded-full flex items-center justify-center text-[#0078B8] hover:bg-[#0078B8]/10 transition-colors cursor-pointer"
                >
                  <Search className="w-[14px] h-[14px]" strokeWidth={2.5} />
                </button>
              </form>

              <button
                type="button"
                onClick={() => setLoginModalOpen(true)}
                className="inline-flex items-center gap-1.5 h-[28px] px-3 rounded-[20px] border-[1.5px] border-white/60 text-white text-[11.5px] font-semibold hover:bg-white hover:text-[#0078B8] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Üye Girişi</span>
                <LogIn className="w-[13px] h-[13px]" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Secondary Black Sub-Nav Bar (exact SonDakika .header-alt 36px black strip) */}
        <div className="hidden lg:block bg-[#000000] h-[36px] border-b border-white/10">
          <div className="pg-container h-full">
            <nav aria-label="Alt Kategoriler" className="h-full">
              <ul className="h-full flex items-center justify-between px-3">
                {SECONDARY_NAV.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={item.href}
                        className={`text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                          isActive
                            ? "text-[#4DC0FF]"
                            : "text-white/95 hover:text-[#4DC0FF]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>

        {/* Mobile / Tablet Compact Header (mirrors SonDakika .header-mob 52px bar) */}
        <div className="lg:hidden bg-gradient-to-r from-[#00629B] via-[#0078B8] to-[#0083C9] h-[52px] px-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Menüyü Aç"
            className="w-9 h-9 flex items-center justify-center text-white rounded hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link href="/" className="flex items-center" title={BRAND.name}>
            <BrandLogo size="sm" />
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label="Arama"
              className="w-9 h-9 flex items-center justify-center text-white rounded hover:bg-white/15 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Inline Search Dropdown */}
        {mobileSearchOpen && (
          <div className="lg:hidden bg-[#0D1117] px-4 py-2.5 border-t border-white/10">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Haber, şirket veya kişi ara..."
                autoFocus
                className="flex-1 h-9 rounded-full bg-white text-[#1f2328] text-sm px-4 outline-none"
              />
              <button
                type="submit"
                className="h-9 px-4 rounded-full bg-[#0078B8] text-white text-sm font-semibold cursor-pointer"
              >
                Ara
              </button>
            </form>
          </div>
        )}

        {/* Mobile Horizontal Quick-Category Strip */}
        <div className="lg:hidden bg-[#000000] h-[34px] border-t border-white/10">
          <div className="h-full flex items-center gap-4 overflow-x-auto no-scrollbar px-4">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="text-[12.5px] font-semibold text-white whitespace-nowrap hover:text-[#4DC0FF]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[290px] max-w-[84vw] bg-[#11151A] text-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-4 py-3.5 bg-[#0078B8]">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Menüyü Kapat"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-black/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLoginModalOpen(true);
                }}
                className="w-full py-2.5 px-4 rounded bg-[#0078B8] hover:bg-[#00669E] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Üye Girişi / Bülten
              </button>
            </div>

            <div className="px-4 py-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/50 mb-2">
                Ana Kategoriler
              </div>
              <ul className="space-y-0.5">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-2 px-2 rounded hover:bg-white/10 text-[14px] font-semibold"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-white/40" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="text-[11px] font-bold uppercase tracking-wider text-white/50 mt-5 mb-2">
                Sektörler & Galeri
              </div>
              <ul className="grid grid-cols-2 gap-1.5">
                {SECONDARY_NAV.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5 px-2.5 rounded bg-white/5 hover:bg-white/10 text-[13px] text-white/90"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-3 text-xs text-white/60">
                <Link href="/kunye" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Künye
                </Link>
                <Link href="/iletisim" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  İletişim
                </Link>
                <Link href="/gizlilik-ilkeleri" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Gizlilik
                </Link>
                <Link href="/cerez-politikasi" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Çerez Politikası
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Üye Girişi Modal */}
      {loginModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Üye Girişi"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            onClick={() => setLoginModalOpen(false)}
          />
          <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-[400px] overflow-hidden z-10">
            <div className="bg-gradient-to-r from-[#00629B] to-[#0078B8] px-5 py-4 flex items-center justify-between">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                aria-label="Kapat"
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <h2 className="text-lg font-bold text-[#1f2328] mb-1">Üye Girişi</h2>
              <p className="text-xs text-[#595959] mb-4">
                Yorum yazmak, günlük iş dünyası bültenine abone olmak ve favori haberlerinizi kaydetmek için giriş yapın.
              </p>

              {loginSubmitted ? (
                <div className="py-6 text-center">
                  <div className="w-11 h-11 rounded-full bg-[#E6F4EC] text-[#006633] mx-auto flex items-center justify-center font-bold text-lg mb-2">
                    ✓
                  </div>
                  <p className="text-sm font-semibold text-[#1f2328]">
                    Hoş geldiniz! Giriş işleminiz alındı.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#333] mb-1">
                      E-posta Adresi
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#888] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="ornek@sirketiniz.com"
                        className="w-full h-10 pl-9 pr-3 rounded border border-[#D8D8D8] text-sm focus:border-[#0078B8] outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#333] mb-1">
                      Şifre
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#888] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        className="w-full h-10 pl-9 pr-3 rounded border border-[#D8D8D8] text-sm focus:border-[#0078B8] outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full h-10 rounded bg-[#0078B8] hover:bg-[#005F96] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Giriş Yap
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
