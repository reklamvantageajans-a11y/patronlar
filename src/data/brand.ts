export interface NavItem {
  label: string;
  slug: string;
  href: string;
}

export interface MarketItem {
  id: string;
  name: string;
  value: string;
  change: string;
  direction: "up" | "down";
  unit?: string;
}

export interface TopicPill {
  id: string;
  label: string;
  href: string;
  isLive?: boolean;
}

export const BRAND = {
  name: "Patronlar Gündemi",
  shortName: "PATRONLAR GÜNDEMİ",
  slogan: "İş Dünyasının Buluşma Noktası",
  headerMicroSlogan: "Patronlar Gündemi | İş Dünyasının Buluşma Noktası",
  footerSubline: "24 saat iş dünyası, ekonomi ve finans haber yayını",
  domain: "www.patronlargundemi.com",
  email: "info@patronlargundemi.com",
  phone: "0 (532) 654 45 06",
  address:
    "Kızılırmak Mahallesi 1443. Cadde No:25, 1071 Ankara Plaza A Blok No:99, Çankaya / Ankara",
  publisher:
    "EGS Medya Araştırma Danışmanlık Bilişim Hizmetleri San. Tic. Ltd. Şti.",
  editorInChief: "Yusuf Sevinç",
  hostingProvider:
    "Niobe Telekomünikasyon Bilişim Teknolojileri Yazılım Danışmanlık San. Tic. Ltd. Şti.",
  newsAgency: "İHA (İhlas Haber Ajansı) Abonesidir.",
  copyright:
    "Sitemizde bulunan yazı, video, fotoğraf ve haberlerin her hakkı saklıdır. İzinsiz veya kaynak gösterilmeden kullanılamaz.",
  legalNotice:
    "Patronlar Gündemi Haber Portalı 5846 sayılı Fikir ve Sanat Eserleri Kanunu'na %100 uygun olarak yayınlanmaktadır. Haberlerin yeniden yayımı ve herhangi bir ortamda basılması önceden yazılı izin gerektirir.",
  logoUrl:
    "https://www.patronlargundemi.com/images/genel/logo-2.png?v=2026021503032020260214223730",
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/patronlargundemi/", key: "facebook" },
    { name: "X", href: "https://x.com/patronlargundem", key: "x" },
    { name: "Instagram", href: "https://www.instagram.com/patronlargundemi", key: "instagram" },
    { name: "YouTube", href: "https://www.youtube.com/@patronlargundemi", key: "youtube" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/107360212/", key: "linkedin" },
  ],
} as const;

// Primary top bar navigation (mirrors SonDakika.com's 7 bold uppercase primary links)
export const PRIMARY_NAV: NavItem[] = [
  { label: "SON DAKİKA", slug: "son-dakika", href: "/kategori/son-dakika" },
  { label: "GÜNCEL", slug: "guncel", href: "/kategori/guncel" },
  { label: "EKONOMİ", slug: "ekonomi", href: "/kategori/ekonomi" },
  { label: "FİNANS", slug: "finans", href: "/kategori/finans" },
  { label: "İŞ DÜNYASI", slug: "is-dunyasi", href: "/kategori/is-dunyasi" },
  { label: "ŞİRKETLER", slug: "sirketler", href: "/kategori/sirketler" },
  { label: "TEKNOLOJİ", slug: "teknoloji", href: "/kategori/teknoloji" },
];

// Secondary black bar navigation (mirrors SonDakika.com's 12 clean sub-nav links)
export const SECONDARY_NAV: NavItem[] = [
  { label: "Emlak", slug: "emlak", href: "/kategori/emlak" },
  { label: "Gıda - Tarım", slug: "gida-tarim", href: "/kategori/gida-tarim" },
  { label: "Turizm", slug: "turizm", href: "/kategori/turizm" },
  { label: "Enerji", slug: "enerji", href: "/kategori/enerji" },
  { label: "Otomotiv", slug: "otomotiv", href: "/kategori/otomotiv" },
  { label: "Çevre", slug: "cevre", href: "/kategori/cevre" },
  { label: "Mobilya", slug: "mobilya", href: "/kategori/mobilya" },
  { label: "Moda - Tekstil", slug: "moda-tekstil", href: "/kategori/moda-tekstil" },
  { label: "Kültür - Sanat", slug: "kultur-sanat", href: "/kategori/kultur-sanat" },
  { label: "Spor", slug: "spor", href: "/kategori/spor" },
  { label: "Foto Galeri", slug: "foto-galeri", href: "/galeri?tab=foto" },
  { label: "Video Galeri", slug: "video-galeri", href: "/galeri?tab=video" },
];

export const ALL_CATEGORIES: Record<string, { name: string; description: string }> = {
  "son-dakika": {
    name: "Son Dakika",
    description: "İş dünyası, ekonomi ve şirketlerden anlık son dakika gelişmeleri.",
  },
  guncel: {
    name: "Güncel",
    description: "Türkiye ve dünyadan öne çıkan güncel iş ve gündem haberleri.",
  },
  ekonomi: {
    name: "Ekonomi",
    description: "Makroekonomi, sanayi, ihracat, OSB ve büyüme gündemi.",
  },
  finans: {
    name: "Finans",
    description: "Bankacılık, borsa, kredi destekleri, döviz ve sermaye piyasaları.",
  },
  "is-dunyasi": {
    name: "İş Dünyası",
    description: "Patronlar, CEO'lar, yönetim atamaları, zirveler ve lider röportajları.",
  },
  sirketler: {
    name: "Şirketler",
    description: "Kurumsal yatırımlar, satın almalar, yeni mağazalar ve şirket bilançoları.",
  },
  teknoloji: {
    name: "Teknoloji",
    description: "Yapay zeka, dijital dönüşüm, eklemeli imalat ve teknoloji yatırımları.",
  },
  emlak: {
    name: "Emlak",
    description: "Gayrimenkul projeleri, kentsel dönüşüm ve yapı sektöründen son gelişmeler.",
  },
  "gida-tarim": {
    name: "Gıda - Tarım",
    description: "Tarımsal üretim, gıda markaları ve ihracat odaklı tarım yatırımları.",
  },
  turizm: {
    name: "Turizm",
    description: "Otel yatırımları, turizm sezonu verileri ve konaklama sektörü haberleri.",
  },
  enerji: {
    name: "Enerji",
    description: "Yenilenebilir enerji, güneş enerjisi, jeneratör ve yeşil dönüşüm hamleleri.",
  },
  otomotiv: {
    name: "Otomotiv",
    description: "Otomotiv üretimi, elektrikli araç yatırımları ve lojistik mobilite.",
  },
  cevre: {
    name: "Çevre",
    description: "Sürdürülebilirlik raporları, sıfır atık ve yeşil sanayi yatırımları.",
  },
  mobilya: {
    name: "Mobilya",
    description: "Mobilya ihracatı, tasarım markaları ve üretim merkezlerinden haberler.",
  },
  "moda-tekstil": {
    name: "Moda - Tekstil",
    description: "Hazır giyim, perakende markaları ve tekstil sektörünün nabzı.",
  },
  "kultur-sanat": {
    name: "Kültür - Sanat",
    description: "Kurumsal kültür-sanat destekleri, sergiler ve etkinlikler.",
  },
  spor: {
    name: "Spor",
    description: "Spor ekonomisi, sponsorluk anlaşmaları ve kulüp yönetimleri.",
  },
};

export const TOPIC_PILLS: TopicPill[] = [
  {
    id: "atamalar",
    label: "Üst düzey yönetici atamaları",
    href: "/arama?q=Atama",
    isLive: true,
  },
  {
    id: "yesil-donusum",
    label: "Yeşil dönüşüm ve enerji",
    href: "/kategori/enerji",
  },
  {
    id: "teknoloji-hamlesi",
    label: "Şirketlerin teknoloji yatırımları",
    href: "/kategori/teknoloji",
  },
  {
    id: "nefes-kredisi",
    label: "TOBB Nefes Kredisi ve finans",
    href: "/kategori/finans",
  },
];

export const MARKET_DATA: MarketItem[] = [
  {
    id: "dolar",
    name: "Dolar",
    value: "35,34",
    change: "%0,18",
    direction: "up",
  },
  {
    id: "euro",
    name: "Euro",
    value: "36,82",
    change: "%0,12",
    direction: "down",
  },
  {
    id: "altin",
    name: "Altın",
    value: "2.984",
    change: "%0,45",
    direction: "up",
  },
  {
    id: "borsa",
    name: "Borsa",
    value: "10.142",
    change: "%1,24",
    direction: "up",
  },
  {
    id: "bitcoin",
    name: "Bitcoin",
    value: "94.250",
    change: "%0,68",
    direction: "down",
  },
];
