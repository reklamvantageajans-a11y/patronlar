import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import { TopicPills } from "@/components/TopicPills";

export const metadata: Metadata = {
  title: "Gizlilik İlkeleri",
  description: "Patronlar Gündemi gizlilik politikası ve KVKK aydınlatma metni.",
};

export default function GizlilikPage() {
  return (
    <>
      <TopicPills />
      <div className="pg-container pt-2 pb-14 space-y-6">
        <div className="w-full h-[48px] bg-[#EEEEEE] border-l-[5px] border-[#0078B8] flex items-center px-4">
          <h1
            className="text-[24px] sm:text-[28px] font-bold text-[#1f2328]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Gizlilik İlkeleri & KVKK Aydınlatma Metni
          </h1>
        </div>

        <div className="bg-white border border-[#E6E6E6] rounded-[5px] p-6 space-y-4 text-[15px] text-[#333] leading-[1.7]">
          <p>
            <strong>{BRAND.publisher}</strong> tarafından yayınlanan <strong>{BRAND.name}</strong>{" "}
            ({BRAND.domain}) platformunda ziyaretçilerimizin gizliliği ve 6698 sayılı Kişisel
            Verilerin Korunması Kanunu (KVKK) kapsamındaki hakları titizlikle korunmaktadır.
          </p>
          <h2 className="text-[18px] font-bold text-[#1f2328] pt-2">
            1. Toplanan Veriler ve Kullanım Amaçları
          </h2>
          <p>
            Sitemizi ziyaret ettiğinizde yalnızca hizmet kalitesini iyileştirmek, haber akışını
            hızlandırmak ve bilgi güvenliğini sağlamak amacıyla temel teknik erişim kayıtları
            işlenebilir. İletişim veya yorum formları aracılığıyla paylaştığınız veriler üçüncü
            taraflarla izniniz olmadan paylaşılmaz.
          </p>
          <h2 className="text-[18px] font-bold text-[#1f2328] pt-2">
            2. Telif Hakları
          </h2>
          <p>{BRAND.legalNotice}</p>
          <h2 className="text-[18px] font-bold text-[#1f2328] pt-2">
            3. Başvuru ve İletişim
          </h2>
          <p>
            KVKK kapsamındaki taleplerinizi{" "}
            <a href={`mailto:${BRAND.email}`} className="text-[#0078B8] font-semibold hover:underline">
              {BRAND.email}
            </a>{" "}
            adresi üzerinden bize iletebilirsiniz.
          </p>
        </div>
      </div>
    </>
  );
}
