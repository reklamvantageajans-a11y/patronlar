import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import { TopicPills } from "@/components/TopicPills";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description: "Patronlar Gündemi çerez (cookie) kullanım ve yönetim politikası.",
};

export default function CerezPolitikasiPage() {
  return (
    <>
      <TopicPills />
      <div className="pg-container pt-2 pb-14 space-y-6">
        <div className="w-full h-[48px] bg-[#EEEEEE] border-l-[5px] border-[#0078B8] flex items-center px-4">
          <h1
            className="text-[24px] sm:text-[28px] font-bold text-[#1f2328]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Çerez Politikası
          </h1>
        </div>

        <div className="bg-white border border-[#E6E6E6] rounded-[5px] p-6 space-y-4 text-[15px] text-[#333] leading-[1.7]">
          <p>
            <strong>{BRAND.name}</strong> ({BRAND.domain}), ziyaretçilerine daha hızlı, güvenli ve
            kişiselleştirilmiş bir haber okuma deneyimi sunmak amacıyla çerezlerden (cookies)
            yararlanmaktadır.
          </p>
          <h2 className="text-[18px] font-bold text-[#1f2328] pt-2">
            Kullanılan Çerez Türleri
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Zorunlu Çerezler:</strong> Sayfa gezinimi ve temel güvenlik işlevlerinin
              sorunsuz çalışması için gereklidir.
            </li>
            <li>
              <strong>Performans ve Analitik Çerezleri:</strong> Okuyucuların hangi iş dünyası ve
              ekonomi başlıklarına daha fazla ilgi gösterdiğini anonim olarak ölçmemize yardımcı
              olur.
            </li>
            <li>
              <strong>Tercih Çerezleri:</strong> Kategori ve görünüm tercihlerinizi hatırlamak için
              kullanılır.
            </li>
          </ul>
          <p>
            Tarayıcı ayarlarınız üzerinden çerez tercihlerinizi dilediğiniz zaman güncelleyebilir
            veya silebilirsiniz.
          </p>
        </div>
      </div>
    </>
  );
}
