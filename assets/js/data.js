/* ============================================================
   OMAR GROUP — Merkezi İçerik Katmanı
   ------------------------------------------------------------
   Bu dosya sitenin tek içerik kaynağıdır. Yeni bir iştirak,
   sektör, proje, haber veya ofis eklemek için ilgili diziye
   kayıt eklemek yeterlidir; kartlar, listeler, filtreler ve
   detay sayfaları otomatik oluşur.

   Kural: Doğrulanmamış hiçbir veri yayınlanmaz.
   - Sayısal göstergelerde value:null  → arayüzde "veri bekleniyor"
   - Koleksiyon boşsa                  → şık bir "hazırlanıyor" durumu
   - draft:true işaretli içerik        → "TASLAK" rozetiyle gösterilir
   ============================================================ */

window.OMAR = {

  /* ----------------------------------------------------------
     GENEL YAPILANDIRMA
     ---------------------------------------------------------- */
  config: {
    siteName: "OMAR GROUP",
    // Canlı alan adı bağlandığında güncelleyin (sitemap.xml ve
    // robots.txt içindeki adreslerle birlikte):
    siteUrl: "https://omargroup.vercel.app",

    // İletişim — doğrulanmış bilgiler girilene kadar boş bırakın;
    // boş alanlar arayüzde "güncelleniyor" olarak işaretlenir.
    contact: {
      email: "",           // örn. "info@omargroup.com"
      phone: "",           // örn. "+90 212 000 00 00"
    },

    // Sosyal medya — boş bırakılan hesaplar gösterilmez.
    social: {
      linkedin:  "",
      instagram: "",
      x:         "",
      youtube:   "",
    },

    // Form gönderimleri için uç nokta (Formspree, kendi API'niz vb.).
    // Boş bırakılırsa formlar gönderim yerine bilgilendirme gösterir.
    formEndpoint: "",

    // Analitik — yalnızca çerez onayı sonrasında yüklenir.
    analyticsId: "",       // örn. "G-XXXXXXXXXX"
  },

  /* ----------------------------------------------------------
     KURUMSAL GÖSTERGELER
     value:null → sayı yayınlanmaz, "veri bekleniyor" gösterilir.
     ---------------------------------------------------------- */
  stats: [
    { id: "sectors",    value: 7,    suffix: "",   label: { tr: "Faaliyet Sektörü",        en: "Sectors of Activity" } },
    { id: "companies",  value: 7,    suffix: "",   label: { tr: "Grup Şirketi",            en: "Group Companies" } },
    { id: "countries",  value: null, suffix: "",   label: { tr: "Hizmet Verilen Ülke",     en: "Countries Served" } },
    { id: "projects",   value: null, suffix: "",   label: { tr: "Tamamlanan Proje",        en: "Completed Projects" } },
    { id: "area",       value: null, suffix: "m²", label: { tr: "Üretim Alanı",            en: "Production Area" } },
    { id: "experience", value: null, suffix: "",   label: { tr: "Yıllık Deneyim",          en: "Years of Experience" } },
  ],

  /* ----------------------------------------------------------
     GRUP ŞİRKETLERİ
     Yeni iştirak: buraya kayıt ekleyin + sirketler/ altında
     10 satırlık bir sayfa kabuğu oluşturun (README'ye bakın).
     ---------------------------------------------------------- */
  companies: [
    {
      slug: "omar-ahsap",
      name: "OMAR AHŞAP",
      nameEn: "OMAR WOOD",
      accent: "#C08A5A",
      atm: "atm--wood",
      sectorKey: "mobilya-uretim",
      sector:   { tr: "Mobilya ve Üretim", en: "Furniture & Manufacturing" },
      tagline:  {
        tr: "Üretim gücünü tasarım ve işlevsellikle buluşturan mobilya çözümleri.",
        en: "Furniture solutions that unite manufacturing strength with design and functionality.",
      },
      about: {
        tr: "OMAR AHŞAP; okul ve ofis mobilyaları, özel üretim mobilyalar, mutfak ve iç mekân uygulamaları ile proje bazlı üretim çözümleri geliştirir. Malzeme bilgisi, üretim disiplini ve tasarım hassasiyetini aynı çatı altında birleştirir.",
        en: "OMAR WOOD develops school and office furniture, custom-made pieces, kitchen and interior applications, and project-based manufacturing solutions — combining material knowledge, production discipline and design precision under one roof.",
      },
      fields: [
        { tr: "Okul ve ofis mobilyaları",            en: "School and office furniture" },
        { tr: "Özel üretim mobilyalar",              en: "Custom-made furniture" },
        { tr: "Mutfak ve iç mekân uygulamaları",     en: "Kitchen and interior applications" },
        { tr: "Proje bazlı üretim çözümleri",        en: "Project-based manufacturing solutions" },
        { tr: "Sözleşmeli üretim ve montaj",         en: "Contract manufacturing and installation" },
      ],
      capabilities: {
        tr: "CNC destekli üretim hattı, panel işleme, kaplama ve montaj süreçleri; proje ölçeğine göre esneyen üretim planlaması.",
        en: "CNC-supported production line, panel processing, veneering and assembly; production planning that scales with project size.",
      },
      website: null,   // bağımsız site yayınlandığında URL girin
    },
    {
      slug: "odak-global",
      name: "ODAK GLOBAL",
      nameEn: "ODAK GLOBAL",
      accent: "#5FB5C9",
      atm: "atm--chem-home",
      sectorKey: "kimya",
      sector:   { tr: "Ev Kimyasalları", en: "Home Care Chemicals" },
      tagline:  {
        tr: "Günlük yaşam için güvenilir, etkili ve yenilikçi kimyasal ürünler.",
        en: "Reliable, effective and innovative chemical products for everyday life.",
      },
      about: {
        tr: "ODAK GLOBAL; ev kimyasalları ile temizlik ve bakım ürünlerinin geliştirilmesi, üretimi, markalaştırılması ve ulusal/uluslararası pazarlara sunulması alanlarında faaliyet gösterir.",
        en: "ODAK GLOBAL develops, manufactures and brands home care, cleaning and maintenance products, bringing them to national and international markets.",
      },
      fields: [
        { tr: "Ev kimyasalları geliştirme ve üretim", en: "Home care product development and manufacturing" },
        { tr: "Temizlik ve bakım ürünleri",           en: "Cleaning and maintenance products" },
        { tr: "Özel markalı üretim (private label)",  en: "Private label manufacturing" },
        { tr: "Markalaştırma ve pazara sunum",        en: "Branding and go-to-market" },
        { tr: "Ulusal ve uluslararası dağıtım",       en: "National and international distribution" },
      ],
      capabilities: {
        tr: "Formülasyon geliştirme, dolum ve ambalaj süreçleri; kalite kontrol ve pazar mevzuatına uyum odaklı üretim yaklaşımı.",
        en: "Formulation development, filling and packaging; a production approach focused on quality control and regulatory compliance.",
      },
      website: null,
    },
    {
      slug: "omar-elektrik",
      name: "OMAR ELEKTRİK",
      nameEn: "OMAR ELECTRIC",
      accent: "#6B93D6",
      atm: "atm--electric",
      sectorKey: "elektrik-enerji",
      sector:   { tr: "Elektrik ve Enerji", en: "Electrical & Energy" },
      tagline:  {
        tr: "Güvenli altyapı, güçlü mühendislik, sürdürülebilir enerji.",
        en: "Safe infrastructure, strong engineering, sustainable energy.",
      },
      about: {
        tr: "OMAR ELEKTRİK; konut, ticari alan, sanayi tesisi ve kamu projelerine yönelik elektrik altyapısı, taahhüt, uygulama, otomasyon ve enerji çözümleri sunar.",
        en: "OMAR ELECTRIC delivers electrical infrastructure, contracting, implementation, automation and energy solutions for residential, commercial, industrial and public projects.",
      },
      fields: [
        { tr: "Elektrik taahhüt ve uygulama",           en: "Electrical contracting and implementation" },
        { tr: "Konut ve ticari alan altyapısı",         en: "Residential and commercial infrastructure" },
        { tr: "Sanayi tesisi elektrifikasyonu",         en: "Industrial facility electrification" },
        { tr: "Otomasyon ve zayıf akım sistemleri",     en: "Automation and low-current systems" },
        { tr: "Enerji verimliliği çözümleri",           en: "Energy efficiency solutions" },
      ],
      capabilities: {
        tr: "Keşif ve projelendirmeden devreye almaya uzanan uçtan uca taahhüt süreci; iş güvenliği ve standartlara uyum önceliklidir.",
        en: "End-to-end contracting from survey and design to commissioning; occupational safety and standards compliance come first.",
      },
      website: null,
    },
    {
      slug: "omar-ajans",
      name: "OMAR AJANS",
      nameEn: "OMAR AGENCY",
      accent: "#C983B7",
      atm: "atm--agency",
      sectorKey: "iletisim",
      sector:   { tr: "İletişim ve Marka Yönetimi", en: "Communications & Brand Management" },
      tagline:  {
        tr: "Markaları görünür, güçlü ve değerli hâle getiren yaratıcı iletişim.",
        en: "Creative communication that makes brands visible, strong and valuable.",
      },
      about: {
        tr: "OMAR AJANS; marka stratejisi, kurumsal kimlik, dijital iletişim, sosyal medya, reklam, içerik üretimi ve yaratıcı tasarım hizmetleri sunar.",
        en: "OMAR AGENCY provides brand strategy, corporate identity, digital communication, social media, advertising, content production and creative design services.",
      },
      fields: [
        { tr: "Marka stratejisi ve konumlandırma", en: "Brand strategy and positioning" },
        { tr: "Kurumsal kimlik tasarımı",          en: "Corporate identity design" },
        { tr: "Dijital iletişim ve sosyal medya",  en: "Digital communication and social media" },
        { tr: "Reklam ve kampanya yönetimi",       en: "Advertising and campaign management" },
        { tr: "İçerik üretimi ve yaratıcı tasarım", en: "Content production and creative design" },
      ],
      capabilities: {
        tr: "Strateji, tasarım ve üretim ekiplerinin bir arada çalıştığı bütünleşik yaratıcı süreç; grup içi markalar için de merkez stüdyo görevi görür.",
        en: "An integrated creative process where strategy, design and production work side by side; it also serves as the in-house studio for group brands.",
      },
      website: null,
    },
    {
      slug: "art-kimya",
      name: "ART KİMYA",
      nameEn: "ART CHEMICALS",
      accent: "#74BFA0",
      atm: "atm--chem-ind",
      sectorKey: "kimya",
      sector:   { tr: "Endüstriyel Kimya", en: "Industrial Chemicals" },
      tagline:  {
        tr: "Bilim, tecrübe ve teknolojiyle geliştirilen endüstriyel çözümler.",
        en: "Industrial solutions developed with science, experience and technology.",
      },
      about: {
        tr: "ART KİMYA; endüstriyel kimyasallar, özel formülasyonlar ile yapı ve enerji sektörlerine yönelik teknik kimyasal çözümler geliştirir.",
        en: "ART CHEMICALS develops industrial chemicals, custom formulations and technical chemical solutions for the construction and energy sectors.",
      },
      fields: [
        { tr: "Endüstriyel kimyasallar",                     en: "Industrial chemicals" },
        { tr: "Özel formülasyon geliştirme",                 en: "Custom formulation development" },
        { tr: "Yapı sektörüne yönelik teknik çözümler",      en: "Technical solutions for construction" },
        { tr: "Enerji sektörüne yönelik teknik çözümler",    en: "Technical solutions for energy" },
        { tr: "Teknik danışmanlık ve uygulama desteği",      en: "Technical consultancy and application support" },
      ],
      capabilities: {
        tr: "İhtiyaca özel formülasyon geliştirme yaklaşımı; hammadde seçiminden saha uygulamasına uzanan teknik destek süreci.",
        en: "A need-driven formulation approach with technical support that extends from raw material selection to on-site application.",
      },
      website: null,
    },
    {
      slug: "omar-tradeco",
      name: "OMAR TRADECO",
      nameEn: "OMAR TRADECO",
      accent: "#D08770",
      atm: "atm--trade",
      sectorKey: "ticaret",
      sector:   { tr: "Uluslararası Ticaret", en: "International Trade" },
      tagline:  {
        tr: "Yerel üretimi küresel pazarlarla buluşturan ticaret ağı.",
        en: "A trade network connecting local production with global markets.",
      },
      about: {
        tr: "OMAR TRADECO; uluslararası ticaret, ihracat, ithalat, pazar araştırması, tedarik ve yatırım geliştirme hizmetleri sunar. Grubun üretim gücünü dış pazarlara taşıyan köprüdür.",
        en: "OMAR TRADECO provides international trade, export, import, market research, sourcing and investment development services — the bridge that carries the group's production strength to foreign markets.",
      },
      fields: [
        { tr: "İhracat ve ithalat operasyonları", en: "Export and import operations" },
        { tr: "Pazar araştırması ve giriş stratejisi", en: "Market research and entry strategy" },
        { tr: "Tedarik zinciri ve kaynak bulma",  en: "Supply chain and sourcing" },
        { tr: "Yatırım geliştirme",               en: "Investment development" },
        { tr: "Uluslararası iş ortaklıkları",     en: "International business partnerships" },
      ],
      capabilities: {
        tr: "Pazar analizi, mevzuat ve lojistik süreç yönetimi; grup şirketlerinin ürünleri için uluslararası satış kanalları geliştirme.",
        en: "Market analysis, regulatory and logistics process management; building international sales channels for group products.",
      },
      website: null,
    },
    {
      slug: "omart-design",
      name: "OMART DESIGN",
      nameEn: "OMART DESIGN",
      accent: "#B0A98F",
      atm: "atm--design",
      sectorKey: "mimari-tasarim",
      sector:   { tr: "Mimari ve İç Mekân", en: "Architecture & Interiors" },
      tagline:  {
        tr: "Fikirleri yaşanabilir ve değerli mekânlara dönüştüren tasarım.",
        en: "Design that turns ideas into livable, valuable spaces.",
      },
      about: {
        tr: "OMART DESIGN; mimari tasarım, iç mimarlık, proje geliştirme, uygulama ve anahtar teslim mekân çözümleri sunar. Tasarımdan uygulamaya kesintisiz bir süreç yönetir.",
        en: "OMART DESIGN offers architectural design, interior architecture, project development, implementation and turnkey space solutions — managing a seamless process from design to delivery.",
      },
      fields: [
        { tr: "Mimari tasarım",                   en: "Architectural design" },
        { tr: "İç mimarlık",                      en: "Interior architecture" },
        { tr: "Proje geliştirme",                 en: "Project development" },
        { tr: "Uygulama ve saha yönetimi",        en: "Implementation and site management" },
        { tr: "Anahtar teslim mekân çözümleri",   en: "Turnkey space solutions" },
      ],
      capabilities: {
        tr: "Konsept tasarımdan anahtar teslime uzanan bütünleşik süreç; grup içi üretim ve taahhüt kabiliyetleriyle doğrudan entegrasyon.",
        en: "An integrated process from concept design to turnkey delivery, directly connected to the group's manufacturing and contracting capabilities.",
      },
      website: null,
    },
  ],

  /* ----------------------------------------------------------
     FAALİYET ALANLARI
     ---------------------------------------------------------- */
  sectors: [
    {
      key: "mobilya-uretim",
      num: "01",
      atm: "atm--wood",
      title: { tr: "Mobilya ve Üretim", en: "Furniture & Manufacturing" },
      desc: {
        tr: "Okul, ofis ve yaşam alanları için seri ve özel üretim mobilya; proje bazlı imalat çözümleri.",
        en: "Serial and custom furniture for schools, offices and living spaces; project-based manufacturing.",
      },
      companies: ["omar-ahsap"],
    },
    {
      key: "mimari-tasarim",
      num: "02",
      atm: "atm--design",
      title: { tr: "Mimari ve İç Mekân", en: "Architecture & Interiors" },
      desc: {
        tr: "Mimari tasarım, iç mimarlık ve anahtar teslim mekân uygulamaları.",
        en: "Architectural design, interior architecture and turnkey space implementation.",
      },
      companies: ["omart-design"],
    },
    {
      key: "elektrik-enerji",
      num: "03",
      atm: "atm--electric",
      title: { tr: "Elektrik ve Enerji", en: "Electrical & Energy" },
      desc: {
        tr: "Elektrik altyapısı, taahhüt, otomasyon ve enerji verimliliği uygulamaları.",
        en: "Electrical infrastructure, contracting, automation and energy efficiency.",
      },
      companies: ["omar-elektrik"],
    },
    {
      key: "kimya",
      num: "04",
      atm: "atm--chem-ind",
      title: { tr: "Kimya ve Ev Kimyasalları", en: "Chemicals & Home Care" },
      desc: {
        tr: "Endüstriyel kimyasallar, özel formülasyonlar ve günlük yaşam için ev kimyasalları.",
        en: "Industrial chemicals, custom formulations and home care products for everyday life.",
      },
      companies: ["art-kimya", "odak-global"],
    },
    {
      key: "ticaret",
      num: "05",
      atm: "atm--trade",
      title: { tr: "Uluslararası Ticaret", en: "International Trade" },
      desc: {
        tr: "İhracat, ithalat, tedarik ve pazar geliştirme operasyonları.",
        en: "Export, import, sourcing and market development operations.",
      },
      companies: ["omar-tradeco"],
    },
    {
      key: "iletisim",
      num: "06",
      atm: "atm--agency",
      title: { tr: "Medya, Reklam ve Marka Yönetimi", en: "Media, Advertising & Brand Management" },
      desc: {
        tr: "Marka stratejisi, kurumsal kimlik, dijital iletişim ve yaratıcı üretim.",
        en: "Brand strategy, corporate identity, digital communication and creative production.",
      },
      companies: ["omar-ajans"],
    },
    {
      key: "yatirim",
      num: "07",
      atm: "atm--group",
      title: { tr: "Yatırım ve Proje Geliştirme", en: "Investment & Project Development" },
      desc: {
        tr: "Grup vizyonu doğrultusunda yeni girişimler, iştirakler ve stratejik yatırımlar.",
        en: "New ventures, subsidiaries and strategic investments aligned with the group vision.",
      },
      companies: [],
    },
  ],

  /* ----------------------------------------------------------
     DEĞERLER
     metric alanları ölçülebilir hedefler/veriler doğrulandıkça
     doldurulur; boşsa "hedef verisi hazırlanıyor" gösterilir.
     ---------------------------------------------------------- */
  values: [
    {
      name: { tr: "Güven", en: "Trust" },
      desc: {
        tr: "Verdiğimiz sözün arkasında dururuz. İş ortaklarımızla ilişkilerimizi şeffaflık ve öngörülebilirlik üzerine kurarız.",
        en: "We stand behind our word. Our relationships with partners are built on transparency and predictability.",
      },
      metric: null,
    },
    {
      name: { tr: "Kalite", en: "Quality" },
      desc: {
        tr: "Üretimden hizmete her aşamada standartlara uygunluk ve sürekli iyileştirme prensibiyle çalışırız.",
        en: "From production to service, we work to recognised standards with a principle of continuous improvement.",
      },
      metric: null,
    },
    {
      name: { tr: "Yenilikçilik", en: "Innovation" },
      desc: {
        tr: "Ürünlerimizi, süreçlerimizi ve iş modellerimizi teknoloji ve tasarımla sürekli geliştiririz.",
        en: "We continuously improve our products, processes and business models through technology and design.",
      },
      metric: null,
    },
    {
      name: { tr: "Sürdürülebilirlik", en: "Sustainability" },
      desc: {
        tr: "Kaynakları verimli kullanmayı, çevresel etkiyi azaltmayı ve uzun ömürlü değer üretmeyi hedefleriz.",
        en: "We aim to use resources efficiently, reduce environmental impact and create long-lasting value.",
      },
      metric: null,
    },
    {
      name: { tr: "Uzun Vadeli İş Ortaklığı", en: "Long-Term Partnership" },
      desc: {
        tr: "Tek seferlik işler değil, birlikte büyüyen ilişkiler kurarız. Ortaklarımızın başarısını kendi başarımız sayarız.",
        en: "We build relationships that grow over time, not one-off transactions. Our partners' success is our success.",
      },
      metric: null,
    },
    {
      name: { tr: "Etik Yönetim", en: "Ethical Governance" },
      desc: {
        tr: "Mevzuata tam uyum, adil rekabet ve hesap verebilirlik; tüm şirketlerimizde geçerli ortak ilkelerdir.",
        en: "Full regulatory compliance, fair competition and accountability are shared principles across all our companies.",
      },
      metric: null,
    },
    {
      name: { tr: "Uluslararası Standartlar", en: "International Standards" },
      desc: {
        tr: "Ürün, süreç ve yönetim sistemlerimizi uluslararası normlara göre yapılandırır ve belgelendirmeyi hedefleriz.",
        en: "We structure our products, processes and management systems around international norms and pursue certification.",
      },
      metric: null,
    },
  ],

  /* ----------------------------------------------------------
     KÜRESEL VARLIK — OFİSLER
     Yalnızca doğrulanmış lokasyonlar. address/phone/email boşsa
     arayüzde "iletişim bilgileri güncelleniyor" gösterilir.
     x,y → globe diyagramındaki konum (0-100 yüzde).
     ---------------------------------------------------------- */
  offices: [
    {
      city:   { tr: "İstanbul", en: "Istanbul" },
      country:{ tr: "Türkiye",  en: "Türkiye" },
      role:   { tr: "Grup Merkezi", en: "Group Headquarters" },
      address: null, phone: null, email: null,
      x: 66, y: 42,
    },
    {
      city:   { tr: "Tekirdağ / Çorlu", en: "Tekirdağ / Çorlu" },
      country:{ tr: "Türkiye",  en: "Türkiye" },
      role:   { tr: "Üretim Operasyonları", en: "Production Operations" },
      address: null, phone: null, email: null,
      x: 57, y: 52,
    },
    {
      city:   { tr: "Zürih", en: "Zurich" },
      country:{ tr: "İsviçre", en: "Switzerland" },
      role:   { tr: "Uluslararası Ofis", en: "International Office" },
      address: null, phone: null, email: null,
      x: 31, y: 30,
    },
  ],

  /* ----------------------------------------------------------
     TARİHÇE — KİLOMETRE TAŞLARI
     Doğrulanmış kurumsal tarih verisi girilene kadar boş.
     Örnek kayıt:
     { year:"2015", draft:false,
       title:{tr:"...",en:"..."}, body:{tr:"...",en:"..."} }
     ---------------------------------------------------------- */
  timeline: [],

  /* ----------------------------------------------------------
     PROJELER
     Doğrulanmış proje verisi girilene kadar boş. Örnek kayıt:
     {
       id: "ornek-proje",
       draft: true,                       // doğrulanana kadar TASLAK rozeti
       title: { tr: "Proje Adı", en: "Project Name" },
       location: { tr: "İstanbul, Türkiye", en: "Istanbul, Türkiye" },
       country: "TR",
       year: "2024",
       company: "omar-ahsap",             // companies[].slug
       sectorKey: "mobilya-uretim",       // sectors[].key
       summary: { tr: "...", en: "..." },
       body: { tr: "...", en: "..." },
       images: []                         // /assets/img/projeler/... yolları
     }
     ---------------------------------------------------------- */
  projects: [],

  /* ----------------------------------------------------------
     HABERLER
     Örnek kayıt:
     {
       id: "ornek-haber",
       draft: true,
       date: "2025-01-15",                // ISO tarih
       category: { tr: "Yatırım", en: "Investment" },
       title: { tr: "...", en: "..." },
       excerpt: { tr: "...", en: "..." },
       body: { tr: "...", en: "..." }     // paragraflar \n\n ile ayrılır
     }
     ---------------------------------------------------------- */
  news: [],

  /* ----------------------------------------------------------
     YÖNETİM KADROSU
     Doğrulanmış bilgilerle doldurulur; boşken arayüzde
     "hazırlanıyor" durumu gösterilir. Örnek kayıt:
     { name:"Ad Soyad",
       role:{tr:"Yönetim Kurulu Başkanı",en:"Chairman"},
       company:null,              // veya companies[].slug
       bio:{tr:"...",en:"..."} }
     ---------------------------------------------------------- */
  leaders: [],

  /* ----------------------------------------------------------
     KARİYER — AÇIK POZİSYONLAR
     Örnek kayıt:
     { id:"uretim-muhendisi", company:"omar-ahsap",
       title:{tr:"Üretim Mühendisi",en:"Production Engineer"},
       location:{tr:"Çorlu, Tekirdağ",en:"Çorlu, Tekirdağ"},
       type:{tr:"Tam zamanlı",en:"Full-time"} }
     ---------------------------------------------------------- */
  jobs: [],
};
