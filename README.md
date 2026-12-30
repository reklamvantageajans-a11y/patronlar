# Patronlar Gündemi — Modern Next.js Haber Portalı

**Patronlar Gündemi** (*İş Dünyasının Buluşma Noktası*) için **Next.js (App Router)**, **TypeScript** ve **Tailwind CSS** ile geliştirilmiş modern, hızlı ve tamamen duyarlı haber portalı arayüzü.

## Öne Çıkan Özellikler

- **Sabit Çift Katmanlı Üst Menü:** Kurumsal mavi ana kategori barı, `PATRONLAR GÜNDEMİ` logosu, canlı arama kutusu, üye girişi penceresi, siyah alt kategori şeridi ve mobil kaydırmalı menü çekmecesi.
- **Gündem Dosyaları Şeridi:** Öne çıkan iş dünyası ve ekonomi konu başlıklarına hızlı erişim.
- **15'li Numaralı Manşet Slider & Piyasa Barı:** Son dakika ve kategori rozetli, `1..15` numaralı alt çubuklu ana manşet alanı, 5 sütunlu piyasa/döviz şeridi (`Dolar`, `Euro`, `Altın`, `Borsa`, `Bitcoin`) ve canlı `SON DAKİKA AKIŞI` sağ sütunu.
- **Saatlik Haber Akışı (`15:00`, `14:00`, `13:00`, `12:00`, `11:00`):** 4 sütunlu asimetrik haber ızgarası, çift sütunlu koyu geçişli öne çıkan kartlar, saat rozetli haber kartları, kategori filtreleme ve **Günün Öne Çıkan Haberleri** video bülten penceresi.
- **Multimedya Galerisi:** Koyu temalı `VİDEO GALERİ` ve `FOTO GALERİ` sekmeleri ile `/galeri` sayfası.
- **Tam Sayfa Kapsamı:**
  - `/haber/[slug]` — Haber detay şablonu (Google Haberler takip çubuğu, paylaşım barı, satır içi ilgili haber kartı, interaktif yorum kutusu, sağ sütun akışı)
  - `/kategori/[slug]` — Tüm ana ve alt sektör kategorileri
  - `/arama` — Canlı kelime ve kategori filtreli haber arşivi
  - `/galeri` — Foto & Video galeri lightbox görünümü
  - `/kunye`, `/iletisim`, `/gizlilik-ilkeleri`, `/cerez-politikasi` — Kurumsal ve yasal sayfalar

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

### Üretim Derlemesi

```bash
npm run build
npm start
```
