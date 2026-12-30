"use client";

import React, { useState, FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const OPTIONS = [
  "Instagram gönderisi",
  "Reels videosu",
  "Hikâye paylaşımı",
  "Sitede sponsorlu haber",
  "Röportaj ve tanıtım",
  "Çoklu kampanya paketi",
];

export function AdvertiseForm() {
  const [selectedOption, setSelectedOption] = useState(OPTIONS[0]);
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-10 px-4 text-center space-y-3">
        <div className="w-14 h-14 rounded-full bg-[#E6F4EC] text-[#006633] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold text-[#1f2328]">
          Özel Teklif Talebiniz Alındı
        </h3>
        <p className="text-sm text-[#595959] max-w-md mx-auto leading-relaxed">
          <span className="font-semibold text-[#1f2328]">{selectedOption}</span>{" "}
          kapsamındaki talebiniz reklam ve iş birliği ekibimize iletildi. En kısa
          sürede sizinle iletişime geçeceğiz.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setCompany("");
            setName("");
            setEmail("");
            setPhone("");
            setNotes("");
          }}
          className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[6px] bg-[#0078B8] hover:bg-[#005F96] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Yeni Talep Oluştur
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EEEEEE]">
        <div>
          <h3
            className="text-[20px] font-bold text-[#1f2328]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Özel Teklif Alın
          </h3>
          <p className="text-[13px] text-[#595959]">
            Kampanya hedeflerinize uygun medya planı ve fiyatlandırma için formu doldurun.
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-[4px] bg-[#EEF6FB] text-[#00629B] text-[11.5px] font-bold shrink-0 border border-[#D4E7F5]">
          Özel teklif
        </span>
      </div>

      <div>
        <label className="block text-[12.5px] font-semibold text-[#333] mb-1.5">
          İş Birliği Seçeneği
        </label>
        <div className="flex flex-wrap gap-2">
          {OPTIONS.map((opt) => {
            const active = selectedOption === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(opt)}
                className={`px-3 py-1.5 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#0078B8] text-white border-[#0078B8] shadow-xs"
                    : "bg-[#F7F9FB] text-[#333] border-[#E1E5EA] hover:border-[#0078B8]/50 hover:text-[#0078B8]"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[12.5px] font-semibold text-[#333] mb-1">
            Şirket / Marka Adı
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Örn: Anadolu Holding A.Ş."
            className="w-full h-10 px-3 rounded-[5px] border border-[#D8DDE3] text-sm text-[#1f2328] focus:border-[#0078B8] outline-none"
          />
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-[#333] mb-1">
            Adınız Soyadınız
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ad Soyad"
            className="w-full h-10 px-3 rounded-[5px] border border-[#D8DDE3] text-sm text-[#1f2328] focus:border-[#0078B8] outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[12.5px] font-semibold text-[#333] mb-1">
            Kurumsal E-posta
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ad@sirketiniz.com"
            className="w-full h-10 px-3 rounded-[5px] border border-[#D8DDE3] text-sm text-[#1f2328] focus:border-[#0078B8] outline-none"
          />
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold text-[#333] mb-1">
            Telefon
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0 (5__) ___ __ __"
            className="w-full h-10 px-3 rounded-[5px] border border-[#D8DDE3] text-sm text-[#1f2328] focus:border-[#0078B8] outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-[12.5px] font-semibold text-[#333] mb-1">
          Kampanya Notlarınız
        </label>
        <textarea
          rows={3}
          required
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Hedef kitleniz, planlanan yayın tarihi veya talebiniz hakkında kısa bilgi..."
          className="w-full p-3 rounded-[5px] border border-[#D8DDE3] text-sm text-[#1f2328] focus:border-[#0078B8] outline-none resize-y"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-[6px] bg-[#0078B8] hover:bg-[#005F96] text-white text-sm font-bold transition-colors cursor-pointer shadow-sm"
      >
        <Send className="w-4 h-4" />
        Özel Teklif Talep Et
      </button>
    </form>
  );
}
