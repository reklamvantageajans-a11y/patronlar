"use client";

import React, { useState, FormEvent } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { BRAND } from "@/data/brand";
import { TopicPills } from "@/components/TopicPills";

export default function IletisimPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <TopicPills />
      <div className="pg-container pt-2 pb-14 space-y-6">
        <div className="w-full h-[48px] bg-[#EEEEEE] border-l-[5px] border-[#0078B8] flex items-center px-4">
          <h1
            className="text-[24px] sm:text-[28px] font-bold text-[#1f2328]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            İletişim
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Info Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#F9F9F9] border border-[#E6E6E6] rounded-[5px] p-5 space-y-4">
              <h2
                className="text-[18px] font-bold text-[#1f2328]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Merkez Ofis & Haber Merkezi
              </h2>
              <div className="flex items-start gap-3 text-[14px] text-[#333]">
                <MapPin className="w-5 h-5 text-[#0078B8] shrink-0 mt-0.5" />
                <span>{BRAND.address}</span>
              </div>
              <div className="flex items-center gap-3 text-[14px] text-[#333]">
                <Phone className="w-5 h-5 text-[#0078B8] shrink-0" />
                <a href="tel:+905326544506" className="font-semibold hover:text-[#0078B8]">
                  {BRAND.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-[14px] text-[#333]">
                <Mail className="w-5 h-5 text-[#0078B8] shrink-0" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-semibold hover:text-[#0078B8]"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>

            <div className="bg-[#0078B8] text-white rounded-[5px] p-5 space-y-2">
              <h3 className="text-[16px] font-bold">Basın Bülteni & Reklam</h3>
              <p className="text-[13.5px] text-white/90 leading-relaxed">
                Şirket haberleri, üst düzey atama duyuruları, basın bültenleri ve sponsorlu içerik
                talepleriniz için doğrudan e-posta veya iletişim formu üzerinden bize ulaşabilirsiniz.
              </p>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-white border border-[#E6E6E6] rounded-[5px] p-5 sm:p-6">
            <h2
              className="text-[18px] font-bold text-[#1f2328] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Bize Mesaj Gönderin
            </h2>

            {sent ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#006633] mx-auto" />
                <p className="text-[16px] font-bold text-[#1f2328]">
                  Mesajınız Patronlar Gündemi ekibine iletildi.
                </p>
                <p className="text-[13.5px] text-[#595959]">
                  En kısa sürede dönüş sağlanacaktır.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-2 px-4 py-2 rounded bg-[#0078B8] text-white text-sm font-semibold cursor-pointer"
                >
                  Yeni Mesaj Yaz
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#333] mb-1">
                      Ad Soyad
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Adınız Soyadınız"
                      className="w-full h-10 px-3 rounded border border-[#D8D8D8] text-sm focus:border-[#0078B8] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#333] mb-1">
                      E-posta Adresi
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="ornek@sirket.com"
                      className="w-full h-10 px-3 rounded border border-[#D8D8D8] text-sm focus:border-[#0078B8] outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#333] mb-1">
                    Konu
                  </label>
                  <select className="w-full h-10 px-3 rounded border border-[#D8D8D8] text-sm bg-white focus:border-[#0078B8] outline-none">
                    <option>Basın Bülteni / Haber İhbarı</option>
                    <option>Reklam & İş Birliği</option>
                    <option>Görüş & Öneri</option>
                    <option>Hukuki Bildirim / Düzeltme</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#333] mb-1">
                    Mesajınız
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Mesajınızı buraya yazın..."
                    className="w-full p-3 rounded border border-[#D8D8D8] text-sm focus:border-[#0078B8] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 h-10 px-6 rounded bg-[#0078B8] hover:bg-[#005F96] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Gönder
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
