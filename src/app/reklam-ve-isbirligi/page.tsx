import React from "react";
import type { Metadata } from "next";
import {
  Camera,
  Film,
  Smartphone,
  Newspaper,
  Mic,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import { AdvertiseForm } from "@/components/AdvertiseForm";

export const metadata: Metadata = {
  title: "Reklam ve İşbirliği",
  description:
    "Markanızı patronların gündemine taşıyın. Patronlar Gündemi reklam, sponsorlu içerik, röportaj ve sosyal medya iş birliği seçenekleri.",
};

const COLLABORATION_OPTIONS = [
  {
    id: "instagram",
    title: "Instagram gönderisi",
    description: "Markanıza özel tasarlanmış kart ya da kaydırmalı gönderi.",
    icon: Camera,
    accent: "from-[#E1306C] to-[#F77737]",
    badge: "Sosyal Medya",
  },
  {
    id: "reels",
    title: "Reels videosu",
    description: "Kısa, dikey video ile ürününüzü veya hikâyenizi anlatın.",
    icon: Film,
    accent: "from-[#00629B] to-[#0088D1]",
    badge: "Video İçerik",
  },
  {
    id: "story",
    title: "Hikâye paylaşımı",
    description: "Bağlantılı hikâyelerle kampanya sayfanıza trafik.",
    icon: Smartphone,
    accent: "from-[#7C3AED] to-[#A855F7]",
    badge: "Doğrudan Trafik",
  },
  {
    id: "sponsored",
    title: "Sitede sponsorlu haber",
    description: "Açıkça işaretlenmiş, kalıcı bir tanıtım içeriği.",
    icon: Newspaper,
    accent: "from-[#0078B8] to-[#00A3E0]",
    badge: "Editoryal Yayın",
  },
  {
    id: "interview",
    title: "Röportaj ve tanıtım",
    description: "Şirketinizi ve yöneticilerinizi okurlarımızla tanıştırın.",
    icon: Mic,
    accent: "from-[#CC0700] to-[#E53935]",
    badge: "Liderlik & Marka",
  },
];

export default function ReklamVeIsbirligiPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#0B1220] via-[#0F243E] to-[#00629B] text-white border-b border-white/10">
        <div className="pg-container py-12 sm:py-16">
          <div className="max-w-3xl">
            <span className="inline-block text-[12px] font-bold uppercase tracking-[0.12em] text-[#7AD2FF] mb-3">
              Reklam ve iş birliği
            </span>
            <h1
              className="text-[30px] sm:text-[42px] lg:text-[46px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Markanızı patronların gündemine taşıyın
            </h1>
            <p className="mt-4 text-[15.5px] sm:text-[17px] text-white/80 leading-relaxed max-w-2xl">
              Türkiye&apos;nin iş dünyası, ekonomi ve karar vericilerine ulaşan güçlü
              yayın ağımızla markanız için etkili, ölçülebilir ve prestijli iletişim
              çözümleri sunuyoruz.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#teklif-formu"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-[6px] bg-[#0088D1] hover:bg-[#0078B8] text-white text-sm font-bold transition-colors shadow-lg"
              >
                Özel Teklif Al
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-[6px] bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Options Section */}
      <section className="pg-container pt-12 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h2
              className="text-[24px] sm:text-[30px] font-bold text-[#1f2328] tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              İş birliği seçenekleri
            </h2>
            <p className="mt-1 text-[14.5px] text-[#595959]">
              Fiyatlar kampanyaya göre belirlenir.
            </p>
          </div>

          <span className="self-start sm:self-auto inline-flex items-center px-4 py-1.5 rounded-[4px] bg-[#0078B8] text-white text-[12.5px] font-bold">
            Özel teklif
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {COLLABORATION_OPTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group bg-white rounded-[8px] border border-[#E2E8F0] p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_24px_rgba(0,120,184,0.12)] hover:border-[#0078B8]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-[10px] bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#475569]">
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    className="text-[19px] font-bold text-[#1f2328] group-hover:text-[#0078B8] transition-colors mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-[14.5px] text-[#4B5563] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                  <span className="text-[12px] font-semibold text-[#64748B]">
                    Kampanyaya özel fiyatlandırma
                  </span>
                  <a
                    href="#teklif-formu"
                    className="inline-flex items-center gap-1 text-[13px] font-bold text-[#0078B8] hover:underline"
                  >
                    Teklif Al
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Offer Request & Direct Contact Section */}
      <section id="teklif-formu" className="pg-container pt-4 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-8 bg-white rounded-[8px] border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <AdvertiseForm />
          </div>

          {/* Right: Direct Corporate Contact Card */}
          <aside className="lg:col-span-4 bg-[#0C131D] text-white rounded-[8px] p-6 sm:p-7 space-y-5 shadow-md">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4DC0FF]">
                Doğrudan İletişim
              </span>
              <h3
                className="text-[20px] font-bold text-white mt-1"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Kurumsal Reklam Masası
              </h3>
              <p className="text-[13.5px] text-white/70 mt-1.5 leading-relaxed">
                Özel medya kitimiz, yıllık sponsorluklar ve ajans iş birlikleri için
                ekibimizle doğrudan görüşebilirsiniz.
              </p>
            </div>

            <div className="space-y-3.5 pt-2 border-t border-white/10 text-[13.5px]">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-3 text-white/90 hover:text-[#4DC0FF] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#4DC0FF] shrink-0 mt-0.5" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-start gap-3 text-white/90 hover:text-[#4DC0FF] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4DC0FF] shrink-0 mt-0.5" />
                <span>{BRAND.phone}</span>
              </a>
              <div className="flex items-start gap-3 text-white/75">
                <MapPin className="w-4 h-4 text-[#4DC0FF] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{BRAND.address}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
