import React from "react";
import type { Metadata } from "next";
import { Building2, UserCheck, MapPin, Mail, Phone, Server, Newspaper } from "lucide-react";
import { BRAND } from "@/data/brand";
import { TopicPills } from "@/components/TopicPills";

export const metadata: Metadata = {
  title: "Künye",
  description: "Patronlar Gündemi yayın sahibi, sorumlu yazı işleri müdürü ve iletişim künyesi.",
};

export default function KunyePage() {
  const rows = [
    { icon: Building2, label: "Yayın Sahibi", value: BRAND.publisher },
    {
      icon: UserCheck,
      label: "Tüzel Kişi Temsilcisi & Sorumlu Yazı İşleri Müdürü",
      value: BRAND.editorInChief,
    },
    { icon: MapPin, label: "Yönetim Yeri / Adres", value: BRAND.address },
    { icon: Phone, label: "İletişim Telefonu", value: BRAND.phone },
    { icon: Mail, label: "Kurumsal E-posta", value: BRAND.email },
    { icon: Newspaper, label: "Haber Ajansı Aboneliği", value: BRAND.newsAgency },
    { icon: Server, label: "Yer Sağlayıcı", value: BRAND.hostingProvider },
  ];

  return (
    <>
      <TopicPills />
      <div className="pg-container pt-2 pb-14 space-y-6">
        <div className="w-full h-[48px] bg-[#EEEEEE] border-l-[5px] border-[#0078B8] flex items-center px-4">
          <h1
            className="text-[24px] sm:text-[28px] font-bold text-[#1f2328]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Künye
          </h1>
        </div>

        <div className="bg-white border border-[#E6E6E6] rounded-[5px] divide-y divide-[#EEEEEE]">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.label}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
              >
                <div className="sm:w-[320px] shrink-0 flex items-center gap-2.5 text-[14px] font-bold text-[#0078B8]">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{row.label}</span>
                </div>
                <div className="text-[14.5px] text-[#1f2328] font-medium">
                  {row.value}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#F9F9F9] border border-[#E6E6E6] rounded-[5px] p-5 text-[13.5px] text-[#595959] leading-relaxed">
          <p className="font-semibold text-[#1f2328] mb-1.5">Yayın İlkeleri & Telif Hakkı</p>
          <p>{BRAND.legalNotice}</p>
          <p className="mt-2">{BRAND.copyright}</p>
        </div>
      </div>
    </>
  );
}
