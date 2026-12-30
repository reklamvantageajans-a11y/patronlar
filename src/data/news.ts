export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  spot: string;
  category: string;
  categorySlug: string;
  image: string;
  time: string;
  hourGroup: string;
  date: string;
  source: string;
  readTime: string;
  isBreaking?: boolean;
  isSlider?: boolean;
  isFeaturedSide?: boolean;
  isVideo?: boolean;
  videoDuration?: string;
  tags: string[];
  body: string[];
  relatedSlug?: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "5065",
    slug: "drogsan-ilaclari-surdurulebilirlik-raporunu-yayimladi",
    title: "Drogsan İlaçları Sürdürülebilirlik Raporunu Yayımladı",
    spot: "Yerli üretimden Ar-Ge’ye, dijital dönüşümden çevresel performansa uzanan çalışmalarıyla sürdürülebilir büyüme vizyonunu paylaşan Drogsan İlaçları, yeni dönem hedeflerini açıkladı.",
    category: "İŞ DÜNYASI",
    categorySlug: "is-dunyasi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/drogsan-ilaclari-surdurulebilirlik-raporunu-yayimladi-9534.jpg",
    time: "14:54",
    hourGroup: "15:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isBreaking: true,
    isSlider: true,
    tags: ["Drogsan İlaçları", "Sürdürülebilirlik", "İlaç Sektörü", "Ar-Ge", "Yerli Üretim"],
    relatedSlug: "aksa-jenerator-gulf-power-in-yuzde-51-ini-almak-icin-anlasti",
    body: [
      "Türk ilaç sanayisinin köklü temsilcilerinden Drogsan İlaçları, çevresel, sosyal ve yönetişim (ESG) alanındaki performansını kapsayan yeni Sürdürülebilirlik Raporu’nu kamuoyuyla paylaştı. Raporda yerli üretim kapasitesinin artırılması, karbon ayak izinin azaltılması ve yüksek katma değerli Ar-Ge projeleri öne çıktı.",
      "Şirket yönetimi tarafından yapılan değerlendirmede, üretim tesislerinde enerji verimliliği ve yenilenebilir kaynak kullanımına yapılan yatırımların son iki yılda kayda değer tasarruf sağladığı vurgulandı. Özellikle su geri kazanımı ve sıfır atık uygulamalarıyla uluslararası standartların yakalandığı belirtildi.",
      "Dijitalleşme yatırımlarının da geniş yer bulduğu raporda, tedarik zincirinde izlenebilirlik, akıllı kalite kontrol sistemleri ve çalışan gelişim programlarının şirketin uzun vadeli rekabet gücünü desteklediği ifade edildi.",
      "Drogsan İlaçları, önümüzdeki dönemde hem iç pazarda erişilebilir sağlık çözümlerini güçlendirmeyi hem de ihracat pazarlarında sürdürülebilir büyüme ivmesini hızlandırmayı hedefliyor.",
    ],
  },
  {
    id: "5063",
    slug: "aksa-jenerator-gulf-power-in-yuzde-51-ini-almak-icin-anlasti",
    title: "Aksa Jeneratör, Gulf Power’ın Yüzde 51’ini Almak İçin Anlaştı",
    spot: "Alkhorayef Industries ile Aksa Jeneratör, Alkhorayef Grubu şirketlerinden Alkhorayef Energy Systems’in (Gulf Power) çoğunluk hissesinin devri konusunda stratejik anlaşmaya vardı.",
    category: "ENERJİ",
    categorySlug: "enerji",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/aksa-jenerator-gulf-power-in-yuzde-51-ini-almak-icin-anlasti-459.jpg",
    time: "14:48",
    hourGroup: "15:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isBreaking: true,
    isSlider: true,
    tags: ["Aksa Jeneratör", "Gulf Power", "Satın Alma", "Enerji", "Orta Doğu"],
    relatedSlug: "cagdas-cam-solar-cam-kapasitesini-14-milyon-metrekareye-cikaracak",
    body: [
      "Küresel güç sistemleri pazarının önde gelen oyuncularından Aksa Jeneratör, Orta Doğu ve Körfez bölgesindeki büyüme stratejisi kapsamında önemli bir satın alma anlaşmasına imza attı. Şirket, Alkhorayef Grubu bünyesindeki Alkhorayef Energy Systems’in (Gulf Power) yüzde 51 hissesini devralmak üzere uzlaştı.",
      "Anlaşmayla birlikte Aksa Jeneratör, Suudi Arabistan başta olmak üzere Körfez ülkelerindeki altyapı, veri merkezi ve sanayi projelerinde yerel üretim ve satış sonrası hizmet ağını güçlendirmeyi amaçlıyor.",
      "Sektör temsilcileri, bu ortaklığın Türk sanayi şirketlerinin küresel pazarlarda yalnızca ihracatçı değil, doğrudan yatırımcı ve teknoloji ortağı konumuna yükselmesinin güçlü bir göstergesi olduğuna dikkat çekiyor.",
      "Rekabet ve düzenleyici kurul onaylarının tamamlanmasının ardından ortak girişimin yeni ürün portföyü ve artırılmış mühendislik kapasitesiyle bölge pazarına hızla entegre olması bekleniyor.",
    ],
  },
  {
    id: "5062",
    slug: "nvidia-daki-kriz-turk-sirketlerinde-kurumsal-denetim-icin-firsat-olabilir",
    title: "NVIDIA’daki kriz Türk şirketlerinde kurumsal denetim için fırsat olabilir",
    spot: "Küresel teknoloji devlerinde gündeme gelen tedarik ve yönetişim tartışmaları, Türk şirketlerinin iç denetim, siber güvenlik ve risk yönetimi standartlarını yeniden gözden geçirmesini hızlandırıyor.",
    category: "TEKNOLOJİ",
    categorySlug: "teknoloji",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/nvidia-daki-kriz-turk-sirketlerinde-kurumsal-denetim-icin-firsat-olabilir-3324.jpg",
    time: "14:41",
    hourGroup: "15:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "4 dk",
    isSlider: true,
    tags: ["NVIDIA", "Kurumsal Denetim", "Yapay Zeka", "Yönetişim", "Teknoloji"],
    relatedSlug: "boyner-grup-tan-1-milyar-tl-lik-teknoloji-yatirimi",
    body: [
      "Yapay zeka çip pazarının lideri NVIDIA ekseninde küresel piyasalarda tartışılan tedarik zinciri ve kurumsal denetim başlıkları, Türkiye’deki teknoloji ve sanayi şirketleri için önemli dersler barındırıyor.",
      "Yönetişim ve bağımsız denetim uzmanları, yüksek büyüme hızına sahip şirketlerde finansal raporlama şeffaflığı, veri güvenliği ve tedarikçi çeşitliliğinin artık yönetim kurullarının birincil gündem maddesi haline geldiğini belirtiyor.",
      "Türk şirketlerinin uluslararası fonlara ve küresel tedarik zincirlerine erişiminde kurumsal yönetişim puanlarının belirleyici olduğuna işaret eden uzmanlar, erken aşamada kurulan şeffaf denetim mekanizmalarının kriz dönemlerinde büyük rekabet avantajı sunduğunu vurguluyor.",
      "Özellikle yapay zeka ve bulut yatırımı yapan yerli kuruluşların, veri yönetişimi ve mevzuata uyum süreçlerini uluslararası standartlara taşıması bekleniyor.",
    ],
  },
  {
    id: "5064",
    slug: "nurcin-erdem-izmir-lojistik-potansiyelini-iyi-degerlendirmeli",
    title: "Nurçin Erdem: İzmir Lojistik potansiyelini iyi değerlendirmeli",
    spot: "Gümrüklü antrepo ve lojistik alanında hizmet kalitesiyle kısa süre içinde sektöründe yer edinen Nuremma, uluslararası ticarette Ege Bölgesi’nin stratejik konumuna dikkat çekti.",
    category: "İŞ DÜNYASI",
    categorySlug: "is-dunyasi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/nurcin-erdem-izmir-lojistik-potansiyelini-iyi-degerlendirmeli-4909.jpg",
    time: "14:35",
    hourGroup: "15:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isSlider: true,
    tags: ["Nurçin Erdem", "İzmir", "Lojistik", "Dış Ticaret", "Antrepo"],
    relatedSlug: "horoz-lojistik-te-ust-duzey-atama",
    body: [
      "Gümrüklü antrepo ve entegre lojistik hizmetleriyle öne çıkan Nuremma’nın yöneticisi Nurçin Erdem, İzmir ve Ege Bölgesi’nin liman bağlantıları, sanayi bölgeleri ve Avrupa’ya yakınlığıyla Türkiye’nin dış ticaretinde kilit bir üs olduğunu söyledi.",
      "Küresel tedarik zincirlerinin yeniden şekillendiği bir dönemde hız, güvenilirlik ve gümrük süreçlerindeki verimliliğin ihracatçılar için kritik önem taşıdığını belirten Erdem, İzmir’in sahip olduğu lojistik altyapının yeni nesil depolama yatırımlarıyla desteklenmesi gerektiğini vurguladı.",
      "Dijital takip sistemleri ve yeşil lojistik çözümlerine yatırım yaptıklarını aktaran Erdem, sanayicinin dünya pazarlarına açılmasında güçlü lojistik iş ortaklarının maliyet ve zaman avantajı yarattığını ifade etti.",
    ],
  },
  {
    id: "5066",
    slug: "international-university-of-alasia-nin-ceo-su-mustafa-alparslan-oldu",
    title: "International University of Alasia’nın CEO’su Mustafa Alparslan Oldu",
    spot: "Kıbrıs'ın köklü şirketlerinden Özok Grup tarafından kurulan International University of Alasia'da üst düzey yönetim yapılanması kapsamında CEO görevine Mustafa Alparslan getirildi.",
    category: "GÜNCEL",
    categorySlug: "guncel",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/international-university-of-alasia-nin-ceo-su-mustafa-alparslan-oldu-2919-t.jpg",
    time: "14:27",
    hourGroup: "15:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    isSlider: true,
    isFeaturedSide: true,
    tags: ["Mustafa Alparslan", "Özok Grup", "Atama", "Eğitim Yatırımı", "CEO"],
    relatedSlug: "carrefoursa-yonetim-kadrosuna-ust-duzey-atama",
    body: [
      "Kuzey Kıbrıs Türk Cumhuriyeti’nin köklü kuruluşlarından Özok Grup bünyesinde faaliyet gösteren International University of Alasia, uluslararası büyüme vizyonu doğrultusunda üst yönetimini güçlendirdi.",
      "Yönetim tecrübesi ve kurumsal dönüşüm projeleriyle tanınan Mustafa Alparslan, üniversitenin yeni CEO’su olarak göreve başladı. Yeni dönemde uluslararası akademik iş birlikleri, kampüs altyapısı ve dijital eğitim yatırımlarının hızlandırılması planlanıyor.",
      "Özok Grup yönetimi, bölgenin eğitim ekonomisine değer katacak projelerle öğrenci deneyimini küresel standartların üzerine taşımayı hedeflediklerini açıkladı.",
    ],
  },
  {
    id: "5061",
    slug: "carrefoursa-yonetim-kadrosuna-ust-duzey-atama",
    title: "CarrefourSA Yönetim Kadrosuna Üst Düzey Atama",
    spot: "Sabancı Holding ve Carrefour Grup iştiraki CarrefourSA, perakende operasyonları ve stratejik büyüme hedefleri doğrultusunda üst düzey yönetim kadrosunu yeni atamayla güçlendirdi.",
    category: "ŞİRKETLER",
    categorySlug: "sirketler",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/carrefoursa-yonetim-kadrosuna-ust-duzey-atama-4525-t.jpg",
    time: "14:19",
    hourGroup: "15:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    isSlider: true,
    isFeaturedSide: true,
    tags: ["CarrefourSA", "Sabancı Holding", "Perakende", "Üst Düzey Atama"],
    relatedSlug: "horoz-lojistik-te-ust-duzey-atama",
    body: [
      "Türkiye organize perakende sektörünün öncü markalarından CarrefourSA, çoklu kanal (omnichannel) büyüme stratejisi ve müşteri odaklı dönüşüm hedefleri kapsamında yönetim kadrosunda önemli bir görevlendirmeye gitti.",
      "Sektörde uzun yıllara dayanan deneyime sahip yeni yönetici, şirketin tedarik zinciri optimizasyonu, mağaza verimliliği ve dijital satış kanallarının genişletilmesi süreçlerine liderlik edecek.",
      "CarrefourSA, yaygın mağaza ağı ve bayilik ekosistemiyle Türkiye genelinde istihdam ve yerel üretici desteklerini büyütmeye devam ediyor.",
    ],
  },
  {
    id: "5056",
    slug: "boyner-grup-tan-1-milyar-tl-lik-teknoloji-yatirimi",
    title: "Boyner Grup'tan 1 Milyar TL'lik Teknoloji Yatırımı",
    spot: "Perakende ve dijital ticaret deneyimini ileri taşıyan Boyner Grup, yapay zeka, veri analitiği ve bulut altyapısını kapsayan 1 milyar TL’lik yeni teknoloji yatırım paketini duyurdu.",
    category: "TEKNOLOJİ",
    categorySlug: "teknoloji",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/boyner-grup-tan-1-milyar-tl-lik-teknoloji-yatirimi-7060.jpg",
    time: "14:12",
    hourGroup: "15:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isBreaking: true,
    isSlider: true,
    isVideo: true,
    videoDuration: "02:45",
    tags: ["Boyner Grup", "Teknoloji Yatırımı", "Perakende", "Yapay Zeka", "E-Ticaret"],
    relatedSlug: "nvidia-daki-kriz-turk-sirketlerinde-kurumsal-denetim-icin-firsat-olabilir",
    body: [
      "Boyner Grup, müşterilerine kesintisiz ve kişiselleştirilmiş alışveriş deneyimi sunmak amacıyla 1 milyar TL’lik kapsamlı bir teknoloji yatırım programı başlattığını duyurdu.",
      "Yatırım bütçesinin önemli bir bölümünün yapay zeka destekli talep tahmini, stok yönetimi, hızlı teslimat altyapısı ve yeni nesil mobil uygulama teknolojilerine ayrılacağı bildirildi.",
      "Grup yetkilileri, fiziksel mağazacılık ile dijital platformların entegrasyonunu derinleştirerek hem operasyonel verimliliği hem de müşteri memnuniyetini üst seviyeye çıkarmayı amaçladıklarını ifade etti.",
    ],
  },
  {
    id: "5059",
    slug: "tosbi-baskani-metin-akdas-turkiye-nin-uretim-gucune-inaniyoruz",
    title: "TOSBİ Başkanı Metin Akdaş: Türkiye’nin Üretim Gücüne İnanıyoruz",
    spot: "Tire Organize Sanayi Bölgesi (TOSBİ) Yönetim Kurulu Başkanı Metin Akdaş, sanayicinin yatırım iştahı, ihracat hedefleri ve yeni üretim alanlarına ilişkin değerlendirmelerde bulundu.",
    category: "EKONOMİ",
    categorySlug: "ekonomi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/tosbi-baskani-metin-akdas-turkiye-nin-uretim-gucune-inaniyoruz-718.jpg",
    time: "13:52",
    hourGroup: "14:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isSlider: true,
    tags: ["TOSBİ", "Metin Akdaş", "Sanayi", "Üretim", "OSB"],
    relatedSlug: "muradiye-osb-baskani-kivircik-tan-bakan-kacir-a-ziyaret-yesil-donusum-basliyor",
    body: [
      "Tire Organize Sanayi Bölgesi (TOSBİ) Yönetim Kurulu Başkanı Metin Akdaş, küresel ekonomideki dalgalanmalara rağmen Türk sanayicisinin üretmeye, istihdam yaratmaya ve yeni pazarlara açılmaya devam ettiğini söyledi.",
      "Bölgede faaliyet gösteren yerli ve uluslararası yatırımcıların kapasite artış taleplerinin sürdüğünü belirten Akdaş, altyapı, yeşil enerji ve mesleki eğitim odaklı projelerle sanayicinin rekabetçiliğini desteklediklerini kaydetti.",
      "Akdaş, katma değerli üretim ve ihracat odaklı büyümenin Türkiye ekonomisinin en sağlam dayanağı olduğunu sözlerine ekledi.",
    ],
  },
  {
    id: "5060",
    slug: "appian-yapi-tasarruf-dogru-pencereyle-baslar",
    title: "Appian Yapı: Tasarruf doğru pencereyle başlar",
    spot: "Binalarda ısı kaybının önemli bölümünün doğrama ve yalıtım sistemlerinden kaynaklandığını vurgulayan Appian Yapı, enerji verimli pencere teknolojileriyle yüksek tasarruf sağlandığını açıkladı.",
    category: "EMLAK",
    categorySlug: "emlak",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/appian-yapi-tasarruf-dogru-pencereyle-baslar-1272.jpg",
    time: "13:44",
    hourGroup: "14:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isSlider: true,
    tags: ["Appian Yapı", "Enerji Verimliliği", "Yapı Sektörü", "İnşaat"],
    relatedSlug: "avrupa-nin-en-iyi-yuksek-katli-konut-projesi-odulunu-alan-folkart-nova-da-yasam-basladi",
    body: [
      "Yapı ve yalıtım çözümleri alanında faaliyet gösteren Appian Yapı, artan enerji maliyetleri karşısında konut ve ticari binalarda doğru pencere seçiminin stratejik önemine dikkat çekti.",
      "Şirket yetkilileri, yüksek yalıtımlı profil ve cam kombinasyonlarının ısıtma-soğutma giderlerinde yüzde 40’a varan tasarruf sağladığını, aynı zamanda akustik konforu belirgin biçimde artırdığını belirtti.",
      "Yeni nesil sürdürülebilir konut projelerinde enerji performans sertifikalarının ön plana çıktığı dönemde, kaliteli yapı bileşenlerine olan talebin hızla arttığı ifade edildi.",
    ],
  },
  {
    id: "5058",
    slug: "turk-hazir-giyim-sektorunun-duayen-ismi-abdullah-kigili-hayatini-kaybetti",
    title: "Türk Hazır Giyim Sektörünün Duayen İsmi Abdullah Kiğılı İçin Taziye Mesajları",
    spot: "Türkiye perakende ve hazır giyim sektörüne yarım asrı aşkın süre yön veren iş dünyası temsilcileri, sektörün gelişimine damga vuran duayen liderleri ve markalaşma mirasını anıyor.",
    category: "MODA - TEKSTİL",
    categorySlug: "moda-tekstil",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/turk-hazir-giyim-sektorunun-duayen-ismi-abdullah-kigili-hayatini-kaybetti-9003.jpg",
    time: "13:38",
    hourGroup: "14:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isSlider: true,
    tags: ["Hazır Giyim", "Tekstil", "Perakende", "İş Dünyası"],
    relatedSlug: "mango-dan-genclere-yonelik-yeni-marka-hamlesi",
    body: [
      "Türk hazır giyim ve erkek modası sektöründe modern mağazacılık anlayışının öncüleri arasında yer alan Kiğılı markasının kurumsal hikâyesi ve sektör derneklerinden gelen paylaşımlar iş dünyasında geniş yankı buldu.",
      "Perakende federasyonları, ticaret odaları ve sektör temsilcileri, yerli markalaşmanın Türkiye ekonomisine kazandırdığı vizyonun gelecek nesil girişimcilere ilham kaynağı olmaya devam edeceğini vurguladı.",
      "Türk tekstil ve hazır giyim sektörü, tasarım gücü ve yaygın mağaza ağıyla uluslararası arenadaki konumunu güçlendirmeyi sürdürüyor.",
    ],
  },
  {
    id: "5057",
    slug: "mango-dan-genclere-yonelik-yeni-marka-hamlesi",
    title: "MANGO'dan Gençlere Yönelik Yeni Marka Hamlesi",
    spot: "Avrupa’nın önde gelen moda perakendecilerinden MANGO, Z kuşağı ve genç tüketicilerin beklentilerine odaklanan yeni koleksiyon ve deneyim odaklı mağaza konseptini devreye alıyor.",
    category: "MODA - TEKSTİL",
    categorySlug: "moda-tekstil",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/12/mango-dan-genclere-yonelik-yeni-marka-hamlesi-9024.jpg",
    time: "13:29",
    hourGroup: "14:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    isSlider: true,
    tags: ["MANGO", "Moda", "Perakende", "Gençlik Markası"],
    relatedSlug: "boyner-grup-tan-1-milyar-tl-lik-teknoloji-yatirimi",
    body: [
      "Uluslararası moda devi MANGO, büyüme stratejisi kapsamında genç tüketicilere özel yeni ürün hattı ve dijital öncelikli pazarlama yaklaşımını tanıttı.",
      "Sürdürülebilir kumaş tercihleri, hızlı kapsül koleksiyonlar ve sosyal ticaret entegrasyonlarıyla desteklenen yeni hamlenin, markanın Avrupa ve Türkiye pazarındaki genç müşteri tabanını genişletmesi hedefleniyor.",
      "Şirket, önümüzdeki yıl içinde kilit lokasyonlarda konsept mağaza yatırımlarını artırmayı planlıyor.",
    ],
  },
  {
    id: "5055",
    slug: "liyakat-tan-longevity-zirvesi",
    title: "LİYAKAT’tan Longevity Zirvesi",
    spot: "Lider Yaratıcı Katılımcılar Derneği (LİYAKAT) tarafından düzenlenen 5. Girişim Zirvesi’nde uzun ve sağlıklı yaşam ekonomisi ile girişimcilik ekosisteminin geleceği masaya yatırıldı.",
    category: "İŞ DÜNYASI",
    categorySlug: "is-dunyasi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/11/liyakat-tan-longevity-zirvesi-5824.jpg",
    time: "13:21",
    hourGroup: "14:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isSlider: true,
    isVideo: true,
    videoDuration: "03:18",
    tags: ["LİYAKAT", "Longevity", "Girişimcilik", "İzmir", "Zirve"],
    relatedSlug: "ayto-da-kadinlara-dis-ticaret-egitimi",
    body: [
      "LİYAKAT Derneği’nin ev sahipliğinde gerçekleştirilen 5. Girişim Zirvesi, bu yıl 'Longevity Ekonomisi' ana temasıyla iş dünyası, akademi ve sağlık teknolojileri temsilcilerini bir araya getirdi.",
      "Zirvede yaşlanan nüfusun yarattığı yeni iş fırsatları, biyoteknoloji yatırımları, önleyici sağlık hizmetleri ve kadın girişimcilerin bu alandaki liderliği kapsamlı panellerle ele alındı.",
      "Katılımcılar, uzun ömür ekonomisinin önümüzdeki on yılda küresel ölçekte en hızlı büyüyen sektörlerden biri olacağı konusunda görüş birliğine vardı.",
    ],
  },
  {
    id: "5054",
    slug: "incirliova-nin-yeni-markasi-inkaa-uretime-basladi",
    title: "İncirliova’nın Yeni Markası İNKAA Üretime Başladı",
    spot: "Aydın’ın İncirliova ilçesinde yerel tarımsal değeri yüksek katma değerli ürünlere dönüştüren yeni marka İNKAA, modern tesislerinde üretime başlayarak hem iç pazara hem ihracata hazırlanıyor.",
    category: "GIDA - TARIM",
    categorySlug: "gida-tarim",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/11/incirliova-nin-yeni-markasi-inkaa-uretime-basladi-3236.jpg",
    time: "13:14",
    hourGroup: "14:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    isSlider: true,
    tags: ["İNKAA", "İncirliova", "Gıda", "Tarım", "Yerli Marka"],
    relatedSlug: "elite-garden-peyzaj-botanik-avrupa-pazarina-aciliyor",
    body: [
      "Ege’nin verimli tarım havzasında kurulan yeni gıda markası İNKAA, hijyenik ve yüksek kapasiteli üretim hattını devreye alarak bölge ekonomisine yeni bir ivme kazandırdı.",
      "Coğrafi işaretli ürünlerin işlenerek markalı biçimde tüketiciye sunulmasını amaçlayan girişim, yerel üreticilerin gelir istikrarına da doğrudan katkı sağlıyor.",
      "Markanın kısa süre içinde ulusal zincir marketler ve e-ihracat kanallarında yerini alması hedefleniyor.",
    ],
  },
  {
    id: "5050",
    slug: "insaat-muhendisi-tulay-adanur-dan-guvenli-yapilasma-uyarisi",
    title: "İnşaat Mühendisi Tülay Adanur'dan Güvenli Yapılaşma Uyarısı",
    spot: "Deprem kuşağındaki Türkiye’de zemin etüdü, yapı denetimi ve mühendislik standartlarının tavizsiz uygulanması gerektiğini belirten Tülay Adanur, kentsel dönüşümde nitelik vurgusu yaptı.",
    category: "EMLAK",
    categorySlug: "emlak",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/11/insaat-muhendisi-tulay-adanur-dan-guvenli-yapilasma-uyarisi-9813.jpg",
    time: "13:05",
    hourGroup: "14:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isSlider: true,
    tags: ["Tülay Adanur", "İnşaat", "Güvenli Yapılaşma", "Kentsel Dönüşüm"],
    relatedSlug: "kentsel-donusum-kapsaminda-532-konut-107-dukk-nin-insaati-suruyor",
    body: [
      "İnşaat Mühendisi Tülay Adanur, şehirlerin afetlere dirençli hale getirilmesinin yalnızca bina yenilemekle değil, doğru zemin analizi, yetkin mühendislik ve sıkı şantiye denetimiyle mümkün olduğunu vurguladı.",
      "Kentsel dönüşüm projelerinde malzeme kalitesi kadar yapı tasarımının güncel deprem yönetmeliklerine tam uyum göstermesinin hayati önem taşıdığını ifade eden Adanur, vatandaşların konut alırken teknik belgelere özen göstermesi gerektiğini belirtti.",
    ],
  },
  {
    id: "5039",
    slug: "cagdas-cam-solar-cam-kapasitesini-14-milyon-metrekareye-cikaracak",
    title: "Çağdaş Cam, Solar Cam Kapasitesini 14 Milyon Metrekareye Çıkaracak",
    spot: "Güneş enerjisi ekosisteminin stratejik tedarikçilerinden Çağdaş Cam, yeni hat yatırımlarıyla solar cam üretim kapasitesini 14 milyon metrekare seviyesine yükseltmeyi hedefliyor.",
    category: "ENERJİ",
    categorySlug: "enerji",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/10/cagdas-cam-solar-cam-kapasitesini-14-milyon-metrekareye-cikaracak-1316.jpg",
    time: "12:55",
    hourGroup: "13:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isBreaking: true,
    isSlider: true,
    tags: ["Çağdaş Cam", "Solar Cam", "Güneş Enerjisi", "Sanayi Yatırımı"],
    relatedSlug: "aksa-jenerator-gulf-power-in-yuzde-51-ini-almak-icin-anlasti",
    body: [
      "Türkiye’nin yenilenebilir enerji yatırımlarındaki hızlı büyümeye paralel olarak yerli güneş paneli bileşeni üreticileri de kapasitelerini büyütüyor. Çağdaş Cam, solar cam üretiminde 14 milyon metrekarelik dev kapasite hedefine ulaşmak için yeni yatırım adımlarını hızlandırdı.",
      "Yüksek ışık geçirgenliğine sahip temperli solar cam ürünleriyle hem yerli panel üreticilerinin ithalata bağımlılığını azaltan hem de Avrupa pazarlarına ihracat gerçekleştiren şirket, Ar-Ge odaklı ürün çeşitliliğini genişletiyor.",
      "Yatırımın tamamlanmasıyla birlikte bölgesel istihdamda ve ihracat gelirlerinde önemli bir sıçrama öngörülüyor.",
    ],
  },
  {
    id: "5034",
    slug: "elite-garden-peyzaj-botanik-avrupa-pazarina-aciliyor",
    title: "Elite Garden Peyzaj Botanik, Avrupa pazarına açılıyor",
    spot: "Süs bitkileri ve kurumsal peyzaj çözümleriyle dikkat çeken Elite Garden Peyzaj Botanik, yüksek kalite standartlarına sahip üretim altyapısıyla Avrupa ülkelerine ihracata başlıyor.",
    category: "EKONOMİ",
    categorySlug: "ekonomi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/10/elite-garden-peyzaj-botanik-avrupa-pazarina-aciliyor-9347.jpg",
    time: "12:46",
    hourGroup: "13:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    tags: ["Elite Garden", "Peyzaj", "İhracat", "Avrupa Pazarı"],
    relatedSlug: "incirliova-nin-yeni-markasi-inkaa-uretime-basladi",
    body: [
      "Türkiye’nin iklim çeşitliliği ve üretim avantajını modern seracılık teknikleriyle birleştiren Elite Garden Peyzaj Botanik, Avrupa pazarındaki büyük peyzaj projelerine tedarikçi olmak üzere yeni ihracat anlaşmalarına imza attı.",
      "Şirket, sürdürülebilir sulama sistemleri ve sertifikalı fidan üretimiyle uluslararası fuarlarda yoğun ilgi görüyor.",
    ],
  },
  {
    id: "5014",
    slug: "yasemin-bedir-mastercard-dogu-avrupa-orta-dogu-ve-afrika-bolgesi-baskani-oldu",
    title: "Yasemin Bedir, Mastercard Doğu Avrupa, Orta Doğu ve Afrika Bölgesi Başkanı oldu",
    spot: "Küresel ödeme teknolojileri lideri Mastercard’da önemli bir Türk yönetici başarısı daha: Yasemin Bedir, EEMEA bölgesinin başına atanarak 80’den fazla ülkenin operasyonlarını yönetecek.",
    category: "FİNANS",
    categorySlug: "finans",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/08/yasemin-bedir-mastercard-dogu-avrupa-orta-dogu-ve-afrika-bolgesi-baskani-oldu-5692-t.jpg",
    time: "12:38",
    hourGroup: "13:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    tags: ["Yasemin Bedir", "Mastercard", "Fintech", "Kadın Liderler", "Finans"],
    relatedSlug: "is-bankasi-orta-ve-dogu-avrupa-nin-en-iyi-dijital-bankasi-secildi",
    body: [
      "Türk yöneticilerin küresel finans kuruluşlarındaki yükselişi sürüyor. Mastercard bünyesinde uzun yıllardır kritik sorumluluklar üstlenen Yasemin Bedir, Doğu Avrupa, Orta Doğu ve Afrika (EEMEA) Bölgesi Başkanı olarak atandı.",
      "Bedir, yeni görevinde dijital ödeme sistemleri, açık bankacılık, KOBİ finansmanı ve siber güvenlik çözümlerinin bölgedeki büyüme stratejilerine liderlik edecek.",
      "Atama, Türk finans ve teknoloji ekosisteminde yetişen liderlerin uluslararası ölçekteki rekabet gücünü bir kez daha ortaya koydu.",
    ],
  },
  {
    id: "5003",
    slug: "horoz-lojistik-te-ust-duzey-atama",
    title: "Horoz Lojistik’te Üst Düzey Atama",
    spot: "Türkiye’nin köklü entegre lojistik şirketlerinden Horoz Lojistik, büyüme ve dijital tedarik zinciri dönüşümü hedefleri doğrultusunda üst yönetim ekibini güçlendirdi.",
    category: "İŞ DÜNYASI",
    categorySlug: "is-dunyasi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/07/horoz-lojistik-te-ust-duzey-atama-8660-t.jpg",
    time: "12:31",
    hourGroup: "13:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    tags: ["Horoz Lojistik", "Atama", "Lojistik", "İş Dünyası"],
    relatedSlug: "nurcin-erdem-izmir-lojistik-potansiyelini-iyi-degerlendirmeli",
    body: [
      "Yurt içi dağıtım, depolama, e-ticaret lojistiği ve uluslararası taşımacılık alanlarında faaliyet gösteren Horoz Lojistik, stratejik dönüşüm yolculuğunda yeni üst düzey atamasını duyurdu.",
      "Şirket, veri odaklı operasyon yönetimi ve genişleyen depolama ağıyla hem kurumsal hem de e-ticaret müşterilerine daha hızlı ve verimli hizmet sunmayı amaçlıyor.",
    ],
  },
  {
    id: "5002",
    slug: "mediamarkt-turkiye-yeni-magazasini-sivas-ta-acti",
    title: "MediaMarkt Türkiye yeni mağazasını Sivas'ta açtı",
    spot: "Avrupa’nın lider elektronik perakendecisi MediaMarkt, Anadolu’daki büyüme stratejisi kapsamında Sivas’taki yeni deneyim mağazasını teknoloji tutkunlarının hizmetine sundu.",
    category: "ŞİRKETLER",
    categorySlug: "sirketler",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/07/mediamarkt-turkiye-yeni-magazasini-sivas-ta-acti-1279-t.jpg",
    time: "12:22",
    hourGroup: "13:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    tags: ["MediaMarkt", "Sivas", "Perakende", "Elektronik", "Mağaza"],
    relatedSlug: "carrefoursa-yonetim-kadrosuna-ust-duzey-atama",
    body: [
      "MediaMarkt Türkiye, ülke genelindeki mağaza yatırımlarına bir yenisini daha ekleyerek Sivas’taki yeni şubesinin kapılarını açtı.",
      "Geniş ürün yelpazesi, akıllı ev deneyim alanları ve uzman danışmanlık hizmetleriyle dikkat çeken mağaza, bölge istihdamına da önemli katkı sağlıyor.",
    ],
  },
  {
    id: "4991",
    slug: "is-bankasi-orta-ve-dogu-avrupa-nin-en-iyi-dijital-bankasi-secildi",
    title: "İş Bankası, Orta ve Doğu Avrupa’nın en iyi dijital bankası seçildi",
    spot: "Dijital bankacılık çözümleri ve yapay zeka tabanlı müşteri deneyimiyle öne çıkan Türkiye İş Bankası, uluslararası finans yayınları tarafından Orta ve Doğu Avrupa’nın en iyi dijital bankası ödülüne layık görüldü.",
    category: "FİNANS",
    categorySlug: "finans",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/07/is-bankasi-orta-ve-dogu-avrupa-nin-en-iyi-dijital-bankasi-secildi-2226-t.jpg",
    time: "12:14",
    hourGroup: "13:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isVideo: true,
    videoDuration: "01:55",
    tags: ["İş Bankası", "Dijital Bankacılık", "Finans", "Ödül"],
    relatedSlug: "yasemin-bedir-mastercard-dogu-avrupa-orta-dogu-ve-afrika-bolgesi-baskani-oldu",
    body: [
      "Türkiye İş Bankası, mobil bankacılık platformu İşCep ve dijital kurumsal çözümleriyle uluslararası arenada önemli bir ödülün daha sahibi oldu.",
      "Değerlendirme jürisi, bankanın yüksek kullanıcı memnuniyeti, güvenli kimlik doğrulama teknolojileri, açık bankacılık entegrasyonları ve hızla büyüyen dijital işlem hacmini övgüyle vurguladı.",
      "İş Bankası yönetimi, insan odaklı teknoloji yaklaşımıyla hem bireysel hem ticari müşterilere yenilikçi finansal çözümler sunmayı sürdüreceklerini belirtti.",
    ],
  },
  {
    id: "4973",
    slug: "ozel-guvenlik-sektorunden-onemli-talep",
    title: "Özel Güvenlik Sektöründen önemli talep",
    spot: "Yüz binlerce çalışana istihdam sağlayan özel güvenlik sektörü temsilcileri, mevzuat düzenlemeleri, mesleki eğitim standartları ve maliyet dengesine yönelik çözüm önerilerini paylaştı.",
    category: "İŞ DÜNYASI",
    categorySlug: "is-dunyasi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/07/ozel-guvenlik-sektorunden-onemli-talep-6614-t.jpg",
    time: "12:04",
    hourGroup: "13:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    tags: ["Özel Güvenlik", "Sektör", "İstihdam", "Mevzuat"],
    relatedSlug: "tobb-nefes-kredisi-yeniden-basliyor",
    body: [
      "Türkiye’de istihdam hacmi en yüksek hizmet kollarından biri olan özel güvenlik sektörünün dernek ve şirket temsilcileri, sürdürülebilir hizmet kalitesi için güncel taleplerini gündeme taşıdı.",
      "Sektör paydaşları, nitelikli personel yetiştirilmesi, teknoloji destekli güvenlik çözümlerine geçiş ve kamu-özel ihale şartnamelerinde adil fiyat farkı mekanizmalarının önemine dikkat çekti.",
    ],
  },
  {
    id: "4971",
    slug: "eklemeli-imalat-pazari-2033-te-169-milyar-dolara-ulasacak",
    title: "Eklemeli İmalat Pazarı 2033'te 169 Milyar Dolara Ulaşacak",
    spot: "Havacılık, savunma, otomotiv ve medikal sektörlerinde hızla yaygınlaşan 3D yazıcı ve eklemeli imalat teknolojilerinin küresel pazar hacminin 2033 yılında 169 milyar dolara çıkması bekleniyor.",
    category: "TEKNOLOJİ",
    categorySlug: "teknoloji",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/07/eklemeli-imalat-pazari-2033-te-169-milyar-dolara-ulasacak-6361-t.jpg",
    time: "11:52",
    hourGroup: "12:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    tags: ["Eklemeli İmalat", "3D Yazıcı", "Sanayi 4.0", "Teknoloji"],
    relatedSlug: "boyner-grup-tan-1-milyar-tl-lik-teknoloji-yatirimi",
    body: [
      "Küresel sanayi raporlarına göre metal ve polimer tabanlı eklemeli imalat (3D üretim) pazarı, seri üretim süreçlerine entegre olmasıyla birlikte çift haneli büyüme ivmesi yakaladı.",
      "Özellikle karmaşık geometrili hafif parçaların daha az hammadde israfıyla üretilmesine olanak tanıyan bu teknoloji, Türkiye’deki savunma sanayii ve yan sanayi üreticilerinin de radarında bulunuyor.",
      "Uzmanlar, yerli Ar-Ge merkezlerinin eklemeli imalat yatırımlarını artırmasının ihracatta yüksek katma değer sağlayacağını ifade ediyor.",
    ],
  },
  {
    id: "4970",
    slug: "muradiye-osb-baskani-kivircik-tan-bakan-kacir-a-ziyaret-yesil-donusum-basliyor",
    title: "Muradiye OSB Başkanı Kıvırcık’tan Bakan Kacır’a ziyaret: Yeşil dönüşüm başlıyor",
    spot: "Muradiye Organize Sanayi Bölgesi Yönetim Kurulu Başkanı Osman Kıvırcık, Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır ile bir araya gelerek yeşil OSB ve altyapı projelerini görüştü.",
    category: "EKONOMİ",
    categorySlug: "ekonomi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/07/muradiye-osb-baskani-kivircik-tan-bakan-kacir-a-ziyaret-yesil-donusum-basliyor-4286.jpg",
    time: "11:44",
    hourGroup: "12:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    tags: ["Muradiye OSB", "Yeşil Dönüşüm", "Sanayi", "Manisa"],
    relatedSlug: "muradiye-osb-den-dev-cevre-yatirimi",
    body: [
      "Manisa’nın önemli üretim merkezlerinden Muradiye Organize Sanayi Bölgesi’nde sürdürülebilir sanayi dönüşümü hız kazanıyor. OSB Başkanı Osman Kıvırcık, Ankara’da Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır’ı ziyaret ederek devam eden yatırımlar hakkında bilgi verdi.",
      "Görüşmede Avrupa Yeşil Mutabakatı’na uyum, arıtma ve su geri kazanım tesisleri ile temiz enerji üretiminin bölge ihracatçılarına sağlayacağı avantajlar ele alındı.",
    ],
  },
  {
    id: "4942",
    slug: "abd-deki-feto-davasini-tmsf-kazandi",
    title: "ABD'deki davayı TMSF kazandı",
    spot: "Tasarruf Mevduatı Sigorta Fonu (TMSF), Amerika Birleşik Devletleri’nde yürütülen uzun soluklu hukuk mücadelesinde kritik bir karar elde ederek kamu alacağının korunmasını sağladı.",
    category: "GÜNCEL",
    categorySlug: "guncel",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/06/abd-deki-feto-davasini-tmsf-kazandi-6014.jpg",
    time: "11:36",
    hourGroup: "12:00",
    date: "30.12.2026",
    source: "İHA",
    readTime: "2 dk",
    tags: ["TMSF", "Hukuk", "Güncel", "Finans"],
    relatedSlug: "tobb-nefes-kredisi-yeniden-basliyor",
    body: [
      "Tasarruf Mevduatı Sigorta Fonu’nun yurt dışındaki varlık ve alacak takibi kapsamında ABD mahkemelerinde yürüttüğü hukuk süreci Türkiye lehine sonuçlandı.",
      "Kararın, uluslararası adli iş birliği ve kamu kaynaklarının korunması açısından emsal niteliği taşıdığı belirtildi.",
    ],
  },
  {
    id: "4914",
    slug: "tobb-nefes-kredisi-yeniden-basliyor",
    title: "TOBB Nefes Kredisi yeniden başlıyor",
    spot: "KOBİ’lerin işletme sermayesi ihtiyacını uygun koşullarla karşılamayı amaçlayan TOBB Nefes Kredisi, oda ve borsaların katkısıyla yeniden devreye alınıyor.",
    category: "FİNANS",
    categorySlug: "finans",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/06/tobb-nefes-kredisi-yeniden-basliyor-6300.jpg",
    time: "11:28",
    hourGroup: "12:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    tags: ["TOBB", "Nefes Kredisi", "KOBİ", "Finansman"],
    relatedSlug: "is-bankasi-orta-ve-dogu-avrupa-nin-en-iyi-dijital-bankasi-secildi",
    body: [
      "Türkiye Odalar ve Borsalar Birliği (TOBB) öncülüğünde yürütülen ve reel sektör tarafından uzun süredir beklenen Nefes Kredisi uygulaması yeni dönem finansman paketiyle başlıyor.",
      "Üretim, ticaret ve istihdamın bel kemiğini oluşturan KOBİ’ler, bağlı bulundukları ticaret ve sanayi odalarından alacakları faaliyet belgesiyle anlaşmalı bankalar üzerinden başvurularını gerçekleştirebilecek.",
      "Finansman paketinin nakit akışını rahatlatarak piyasalara canlılık kazandırması bekleniyor.",
    ],
  },
  {
    id: "4910",
    slug: "avrupa-nin-en-iyi-yuksek-katli-konut-projesi-odulunu-alan-folkart-nova-da-yasam-basladi",
    title: "Avrupa'nın En İyi Yüksek Katlı Konut Projesi Ödülünü Alan Folkart Nova'da Yaşam Başladı",
    spot: "Mimari tasarımı ve sürdürülebilir yaşam alanlarıyla uluslararası ödül kazanan İzmir’in prestijli projelerinden Folkart Nova’da anahtar teslimleriyle birlikte yaşam başladı.",
    category: "EMLAK",
    categorySlug: "emlak",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/06/avrupa-nin-en-iyi-yuksek-katli-konut-projesi-odulunu-alan-folkart-nova-da-yasam-basladi-3429.jpg",
    time: "11:20",
    hourGroup: "12:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "3 dk",
    isVideo: true,
    videoDuration: "02:14",
    tags: ["Folkart Nova", "İzmir", "Gayrimenkul", "Konut Projesi"],
    relatedSlug: "appian-yapi-tasarruf-dogru-pencereyle-baslar",
    body: [
      "İzmir’in yeni kent merkezinde yükselen ve uluslararası gayrimenkul ödüllerinde 'Avrupa’nın En İyi Yüksek Katlı Konut Projesi' seçilen Folkart Nova, sakinlerini ağırlamaya başladı.",
      "Modern mimarisi, akıllı bina otomasyonu, sosyal donatıları ve yüksek deprem güvenliği standartlarıyla dikkat çeken proje, bölgenin gayrimenkul değerine güçlü katkı sunuyor.",
    ],
  },
  {
    id: "4908",
    slug: "bayramin-dorduncu-gununde-turistik-oteller-doldu-tasti",
    title: "Bayramın dördüncü gününde turistik oteller doldu taştı",
    spot: "Ege ve Akdeniz başta olmak üzere Türkiye’nin önde gelen tatil destinasyonlarında konaklama tesisleri yüzde 95’in üzerinde doluluk oranlarına ulaştı.",
    category: "TURİZM",
    categorySlug: "turizm",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/05/bayramin-dorduncu-gununde-turistik-oteller-doldu-tasti-20260530AW71-4826.jpg",
    time: "11:12",
    hourGroup: "12:00",
    date: "30.12.2026",
    source: "İHA",
    readTime: "2 dk",
    tags: ["Turizm", "Oteller", "Tatil", "Ekonomi"],
    relatedSlug: "kahramanmaras-piazza-ya-toplumsal-katkida-altin-odul",
    body: [
      "Tatil dönemlerinde iç pazarın canlılığı ve yabancı turist talebinin birleşmesiyle turistik tesislerde yüksek doluluk oranları yakalandı.",
      "Otelciler ve turizm birlikleri, oluşan hareketliliğin hizmet sektörü, yeme-içme ve ulaşım ekonomisine pozitif yansıdığını belirterek yıl sonu turizm gelir hedeflerinin aşılmasını beklediklerini açıkladı.",
    ],
  },
  {
    id: "4897",
    slug: "kahramanmaras-piazza-ya-toplumsal-katkida-altin-odul",
    title: "Kahramanmaraş Piazza'ya toplumsal katkıda 'Altın' ödül",
    spot: "Sosyal sorumluluk, kültür ve bölge ekonomisini canlandırmaya yönelik projeleriyle öne çıkan Kahramanmaraş Piazza AVM, uluslararası perakende organizasyonundan Altın ödülle döndü.",
    category: "ŞİRKETLER",
    categorySlug: "sirketler",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/05/kahramanmaras-piazza-ya-toplumsal-katkida-altin-odul-2133.jpg",
    time: "11:04",
    hourGroup: "12:00",
    date: "30.12.2026",
    source: "Patronlar Gündemi",
    readTime: "2 dk",
    tags: ["Kahramanmaraş Piazza", "AVM", "Ödül", "Sosyal Sorumluluk"],
    relatedSlug: "mediamarkt-turkiye-yeni-magazasini-sivas-ta-acti",
    body: [
      "Bölgenin ticari ve sosyal hayatına destek veren projeleriyle takdir toplayan Kahramanmaraş Piazza, toplumsal katkı kategorisinde 'Altın Ödül'ün sahibi oldu.",
      "Yönetim ekibi, yerel girişimcileri, sanatçıları ve aileleri bir araya getiren etkinliklerle bölgeye değer katmaya devam edeceklerini bildirdi.",
    ],
  },
  {
    id: "4852",
    slug: "dto-baskani-erdogan-dgc-ye-hayirli-olsun-ziyaretinde-bulundu",
    title: "DTO Başkanı Erdoğan, DGC'ye hayırlı olsun ziyaretinde bulundu",
    spot: "Denizli Ticaret Odası Yönetim Kurulu Başkanı Uğur Erdoğan, Denizli Gazeteciler Cemiyeti’ni ziyaret ederek şehir ekonomisi ve yerel basının rolü üzerine görüş alışverişinde bulundu.",
    category: "İŞ DÜNYASI",
    categorySlug: "is-dunyasi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/05/dto-baskani-erdogan-dgcye-hayirli-olsun-ziyaretinde-bulundu-20260508AW70-thumb.jpg",
    time: "10:48",
    hourGroup: "11:00",
    date: "30.12.2026",
    source: "İHA",
    readTime: "2 dk",
    tags: ["Denizli Ticaret Odası", "Uğur Erdoğan", "İş Dünyası", "Basın"],
    relatedSlug: "ayto-da-kadinlara-dis-ticaret-egitimi",
    body: [
      "Denizli Ticaret Odası Başkanı Uğur Erdoğan ve yönetim kurulu üyeleri, Denizli Gazeteciler Cemiyeti’nin yeni yönetimine başarı dileklerini iletti.",
      "Ziyarette Denizli’nin tekstil, mermer ve kablo ihracatındaki performansı ile yerel medyanın iş dünyasının sesini duyurmadaki önemi konuşuldu.",
    ],
  },
  {
    id: "4841",
    slug: "ayto-da-kadinlara-dis-ticaret-egitimi",
    title: "AYTO'da kadınlara dış ticaret eğitimi",
    spot: "Aydın Ticaret Odası tarafından kadın girişimcilerin uluslararası pazarlara açılmasını desteklemek amacıyla uygulamalı dış ticaret ve e-ihracat eğitim programı düzenlendi.",
    category: "EKONOMİ",
    categorySlug: "ekonomi",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/05/aytoda-kadinlara-dis-ticaret-egitimi-20260507AW69-thumb.jpg",
    time: "10:35",
    hourGroup: "11:00",
    date: "30.12.2026",
    source: "İHA",
    readTime: "2 dk",
    tags: ["AYTO", "Kadın Girişimciler", "Dış Ticaret", "İhracat"],
    relatedSlug: "liyakat-tan-longevity-zirvesi",
    body: [
      "Aydın Ticaret Odası (AYTO), kadın girişimcilerin işlerini büyütmesi ve yeni ihracat pazarlarına erişmesi için kapsamlı bir dış ticaret eğitim programı gerçekleştirdi.",
      "Programda gümrük mevzuatı, ihracat teşvikleri, dijital pazarlama ve uluslararası ödeme yöntemleri uygulamalı örneklerle aktarıldı.",
    ],
  },
  {
    id: "4434",
    slug: "muradiye-osb-den-dev-cevre-yatirimi",
    title: "Muradiye OSB'den dev çevre yatırımı",
    spot: "Çevreci üretim vizyonu doğrultusunda ileri biyolojik arıtma ve su geri dönüşüm tesisini hayata geçiren Muradiye OSB, sanayide sürdürülebilirlik çıtasını yükseltiyor.",
    category: "ÇEVRE",
    categorySlug: "cevre",
    image:
      "https://www.patronlargundemi.com/images/haberler/2026/01/muradiye-osbden-dev-cevre-yatirimi-20260107AW61-thumb.jpg",
    time: "10:22",
    hourGroup: "11:00",
    date: "30.12.2026",
    source: "İHA",
    readTime: "3 dk",
    tags: ["Muradiye OSB", "Çevre Yatırımı", "Sürdürülebilirlik", "Yeşil Sanayi"],
    relatedSlug: "muradiye-osb-baskani-kivircik-tan-bakan-kacir-a-ziyaret-yesil-donusum-basliyor",
    body: [
      "Muradiye Organize Sanayi Bölgesi, çevre dostu üretim ve doğal kaynakların korunması kapsamında modern arıtma altyapısını büyütmeye yönelik büyük ölçekli yatırımını devreye aldı.",
      "Yatırım sayesinde sanayi tesislerinden kaynaklanan atık sular yüksek standartlarda arıtılarak yeniden kullanıma kazandırılıyor.",
    ],
  },
  {
    id: "3524",
    slug: "kentsel-donusum-kapsaminda-532-konut-107-dukk-nin-insaati-suruyor",
    title: "Kentsel dönüşüm kapsamında 532 konut, 107 dükkânın inşaatı sürüyor",
    spot: "Güvenli ve modern şehirleşme hedefiyle yürütülen kentsel dönüşüm projesinde 532 konut ve 107 ticari ünitenin yapım çalışmaları planlanan takvime uygun şekilde ilerliyor.",
    category: "EMLAK",
    categorySlug: "emlak",
    image:
      "https://www.patronlargundemi.com/images/haberler/2024/09/kentsel-donusum-kapsaminda-532-konut-107-dukk-nin-insaati-suruyor-6334-t.jpg",
    time: "10:08",
    hourGroup: "11:00",
    date: "30.12.2026",
    source: "İHA",
    readTime: "2 dk",
    tags: ["Kentsel Dönüşüm", "Konut", "Emlak", "İnşaat"],
    relatedSlug: "insaat-muhendisi-tulay-adanur-dan-guvenli-yapilasma-uyarisi",
    body: [
      "Depreme dayanıklı yaşam alanları oluşturmak amacıyla başlatılan kentsel dönüşüm projesinde 532 konut ve 107 dükkânın kaba ve ince inşaat süreçleri hızla devam ediyor.",
      "Projenin tamamlanmasıyla hem bölge esnafının modern ticaret alanlarına kavuşması hem de hak sahiplerinin güvenli konutlarına yerleşmesi hedefleniyor.",
    ],
  },
];

export const SLIDER_ARTICLES = NEWS_ARTICLES.filter((a) => a.isSlider).slice(0, 15);

export const FEATURED_SIDE_ARTICLES = NEWS_ARTICLES.filter((a) => a.isFeaturedSide);

export const VIDEO_ARTICLES = NEWS_ARTICLES.filter((a) => a.isVideo);

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): NewsArticle[] {
  if (categorySlug === "son-dakika") {
    return NEWS_ARTICLES;
  }
  const exact = NEWS_ARTICLES.filter((a) => a.categorySlug === categorySlug);
  return exact;
}

export function getHourlyGroups(): { hour: string; articles: NewsArticle[] }[] {
  const order = ["15:00", "14:00", "13:00", "12:00", "11:00"];
  return order
    .map((hour) => ({
      hour,
      articles: NEWS_ARTICLES.filter((a) => a.hourGroup === hour),
    }))
    .filter((g) => g.articles.length > 0);
}

export interface CategoryGroup {
  slug: string;
  name: string;
  articles: NewsArticle[];
}

export function getCategoryGroups(): CategoryGroup[] {
  const order: { slug: string; name: string }[] = [
    { slug: "is-dunyasi", name: "İş Dünyası" },
    { slug: "ekonomi", name: "Ekonomi" },
    { slug: "finans", name: "Finans" },
    { slug: "sirketler", name: "Şirketler" },
    { slug: "teknoloji", name: "Teknoloji" },
    { slug: "emlak", name: "Emlak" },
    { slug: "enerji", name: "Enerji" },
    { slug: "guncel", name: "Güncel" },
    { slug: "moda-tekstil", name: "Moda - Tekstil" },
    { slug: "turizm", name: "Turizm" },
    { slug: "gida-tarim", name: "Gıda - Tarım" },
    { slug: "cevre", name: "Çevre" },
  ];

  return order
    .map((cat) => ({
      slug: cat.slug,
      name: cat.name,
      articles: NEWS_ARTICLES.filter((a) => a.categorySlug === cat.slug),
    }))
    .filter((g) => g.articles.length > 0);
}
