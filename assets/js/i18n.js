/* ============================================================
   OMAR GROUP — TR / EN Dil Sözlüğü
   ------------------------------------------------------------
   HTML'de data-i18n="anahtar" taşıyan her öğenin metni buradan
   okunur. Türkçe metinler HTML içinde de (JS çalışmadığında
   görünmek üzere) yer alır; sözlük her iki dili birlikte tutar.
   Nitelik çevirisi için: data-i18n-attr="placeholder:anahtar"
   ============================================================ */

window.OMAR_I18N = {

  /* ---------- Genel / gezinme ---------- */
  "nav.corporate":        { tr: "Kurumsal",           en: "Corporate" },
  "nav.about":            { tr: "Hakkımızda",         en: "About Us" },
  "nav.history":          { tr: "Tarihçe ve Kilometre Taşları", en: "History & Milestones" },
  "nav.management":       { tr: "Yönetim Yaklaşımı",  en: "Management Approach" },
  "nav.vision":           { tr: "Vizyon, Misyon ve Değerler", en: "Vision, Mission & Values" },
  "nav.career":           { tr: "Kariyer",            en: "Careers" },
  "nav.companies":        { tr: "Grup Şirketleri",    en: "Group Companies" },
  "nav.sectors":          { tr: "Faaliyet Alanları",  en: "Areas of Activity" },
  "nav.projects":         { tr: "Projeler",           en: "Projects" },
  "nav.sustainability":   { tr: "Sürdürülebilirlik",  en: "Sustainability" },
  "nav.news":             { tr: "Haberler",           en: "News" },
  "nav.contact":          { tr: "İletişim",           en: "Contact" },
  "nav.supplier":         { tr: "Tedarikçi Başvurusu", en: "Supplier Application" },
  "nav.partnership":      { tr: "İş Birliği ve Yatırım", en: "Partnership & Investment" },
  "nav.menuOpen":         { tr: "Menüyü aç",          en: "Open menu" },
  "nav.menuClose":        { tr: "Menüyü kapat",       en: "Close menu" },
  "nav.home":             { tr: "Ana Sayfa",          en: "Home" },
  "common.skip":          { tr: "İçeriğe geç",        en: "Skip to content" },
  "common.explore":       { tr: "İncele",             en: "Explore" },
  "common.all":           { tr: "Tümü",               en: "All" },
  "common.detail":        { tr: "Detay",              en: "Details" },
  "common.back":          { tr: "Geri dön",           en: "Go back" },
  "common.pending":       { tr: "Veri bekleniyor",    en: "Data pending" },
  "common.draft":         { tr: "Taslak",             en: "Draft" },
  "common.updating":      { tr: "Güncelleniyor",      en: "Being updated" },
  "common.soon":          { tr: "Hazırlanıyor",       en: "In preparation" },
  "common.website":       { tr: "Web Sitesi",         en: "Website" },
  "common.required":      { tr: "zorunlu alan",       en: "required field" },

  /* ---------- Ana sayfa ---------- */
  "home.kicker":          { tr: "Çok Sektörlü Şirketler Grubu", en: "Multi-Sector Group of Companies" },
  "home.hero.l1":         { tr: "Farklı Sektörler.",  en: "Different Sectors." },
  "home.hero.l2":         { tr: "Tek Vizyon.",        en: "One Vision." },
  "home.hero.l3":         { tr: "Güçlü Gelecek.",     en: "A Strong Future." },
  "home.hero.sub": {
    tr: "Üretimden teknolojiye, tasarımdan uluslararası ticarete uzanan yapımızla geleceğin değerlerini bugünden inşa ediyoruz.",
    en: "From manufacturing to technology, from design to international trade — we are building tomorrow's values today.",
  },
  "home.hero.cta1":       { tr: "Grubu Keşfedin",     en: "Discover the Group" },
  "home.hero.cta2":       { tr: "Şirketlerimizi İnceleyin", en: "Explore Our Companies" },
  "home.hero.scroll":     { tr: "Keşfedin",           en: "Scroll" },
  "home.hero.field":      { tr: "Faaliyet Alanı",     en: "Field of Activity" },

  "home.intro.eyebrow":   { tr: "OMAR GROUP'a Bakış", en: "OMAR GROUP at a Glance" },
  "home.intro.statement": {
    tr: "OMAR GROUP; farklı sektörlerde faaliyet gösteren uzman şirketleri, ortak değerler ve uzun vadeli bir büyüme vizyonu altında bir araya getirir.",
    en: "OMAR GROUP brings together specialist companies from different sectors under shared values and a long-term vision for growth.",
  },
  "home.intro.body": {
    tr: "Üretim gücümüzü, uluslararası deneyimimizi ve girişimci yaklaşımımızı sürdürülebilir değer üretmek için kullanıyoruz.",
    en: "We channel our production strength, international experience and entrepreneurial approach into creating sustainable value.",
  },
  "home.intro.more":      { tr: "Kurumsal Profil",    en: "Corporate Profile" },

  "home.cos.eyebrow":     { tr: "Grup Şirketlerimiz", en: "Our Group Companies" },
  "home.cos.title":       { tr: "Bağımsız uzmanlıklar, ortak vizyon", en: "Independent expertise, shared vision" },
  "home.cos.sub": {
    tr: "Her iştirakimiz kendi alanında derinleşir; grup çatısı altında birbirini tamamlar.",
    en: "Each of our companies goes deep in its own field — and complements the others under the group umbrella.",
  },
  "home.cos.all":         { tr: "Tüm Şirketleri Görüntüle", en: "View All Companies" },
  "home.cos.visit":       { tr: "Şirketi İncele",     en: "Explore Company" },

  "home.sectors.eyebrow": { tr: "Faaliyet Alanları",  en: "Areas of Activity" },
  "home.sectors.title":   { tr: "Yedi alanda entegre güç", en: "Integrated strength across seven fields" },
  "home.sectors.sub": {
    tr: "Sektörler arasında kurduğumuz bağlar, tek başına hiçbir şirketin ulaşamayacağı bir bütün oluşturur.",
    en: "The connections we build between sectors form a whole that no single company could achieve alone.",
  },

  "home.syn.eyebrow":     { tr: "Grup Sinerjisi",     en: "Group Synergy" },
  "home.syn.title":       { tr: "Birlikte çalışan bir ekosistem", en: "An ecosystem that works together" },
  "home.syn.body": {
    tr: "Bir projenin tasarımından üretimine, elektrik altyapısından ürün tedariğine, markalaşmasından uluslararası pazarlara taşınmasına kadar farklı uzmanlıkları tek çatı altında buluşturuyoruz.",
    en: "From a project's design to its production, from electrical infrastructure to product supply, from branding to international markets — we bring different areas of expertise together under one roof.",
  },
  "home.syn.hint":        { tr: "Şirketlere dokunarak grup içindeki rollerini keşfedin.", en: "Tap a company to explore its role within the group." },
  "home.syn.coreNote":    { tr: "Grup merkezi; strateji, yatırım ve koordinasyonu yönetir.", en: "The group centre manages strategy, investment and coordination." },

  "home.projects.eyebrow": { tr: "Seçkin Projeler",   en: "Selected Projects" },
  "home.projects.title":  { tr: "Grup portföyünden",  en: "From the group portfolio" },
  "home.projects.all":    { tr: "Tüm Projeler",       en: "All Projects" },

  "home.global.eyebrow":  { tr: "Küresel Varlık",     en: "Global Presence" },
  "home.global.title":    { tr: "Yerel üretim, uluslararası bağlantı", en: "Local production, international reach" },
  "home.global.body": {
    tr: "Yerel üretim gücümüzü uluslararası bağlantılarımızla birleştiriyoruz.",
    en: "We combine our local production strength with our international connections.",
  },

  "home.values.eyebrow":  { tr: "Sürdürülebilirlik ve Değerler", en: "Sustainability & Values" },
  "home.values.title":    { tr: "Uzun vadeli değerin ilkeleri", en: "The principles of long-term value" },
  "home.values.more":     { tr: "Sürdürülebilirlik Yaklaşımımız", en: "Our Sustainability Approach" },

  "home.news.eyebrow":    { tr: "Haberler ve Gelişmeler", en: "News & Updates" },
  "home.news.title":      { tr: "Gruptan güncel",     en: "Latest from the group" },
  "home.news.all":        { tr: "Tüm Haberler",       en: "All News" },

  "home.cta.title":       { tr: "Birlikte Daha Büyük Değerler Üretelim.", en: "Let's Create Greater Value Together." },
  "home.cta.body": {
    tr: "Yatırım, tedarik, proje geliştirme ve uluslararası iş birliği fırsatları için OMAR GROUP ile iletişime geçin.",
    en: "Get in touch with OMAR GROUP for investment, supply, project development and international partnership opportunities.",
  },
  "home.cta.b1":          { tr: "İş Birliği Teklifi", en: "Partnership Proposal" },
  "home.cta.b2":          { tr: "İletişime Geçin",    en: "Contact Us" },

  /* ---------- Footer ---------- */
  "footer.about": {
    tr: "OMAR GROUP; üretim, mimari tasarım, elektrik ve enerji, kimya, uluslararası ticaret ve iletişim alanlarında faaliyet gösteren çok sektörlü bir şirketler grubudur.",
    en: "OMAR GROUP is a multi-sector group of companies active in manufacturing, architectural design, electrical and energy, chemicals, international trade and communications.",
  },
  "footer.companies":     { tr: "Grup Şirketleri",    en: "Group Companies" },
  "footer.quick":         { tr: "Hızlı Bağlantılar",  en: "Quick Links" },
  "footer.offices":       { tr: "Ofisler",            en: "Offices" },
  "footer.contactPending":{ tr: "İletişim bilgileri güncelleniyor", en: "Contact details being updated" },
  "footer.rights":        { tr: "Tüm hakları saklıdır.", en: "All rights reserved." },
  "footer.kvkk":          { tr: "KVKK",               en: "PDPL (KVKK)" },
  "footer.privacy":       { tr: "Gizlilik Politikası", en: "Privacy Policy" },
  "footer.cookies":       { tr: "Çerez Politikası",   en: "Cookie Policy" },
  "footer.disclosure":    { tr: "Aydınlatma Metni",   en: "Disclosure Statement" },

  /* ---------- Boş durumlar ---------- */
  "empty.projects.title": { tr: "Proje portföyü hazırlanıyor", en: "Project portfolio in preparation" },
  "empty.projects.body": {
    tr: "Grup şirketlerimizin tamamladığı projeler, doğrulama süreci tamamlandıkça bu alanda yayınlanacaktır.",
    en: "Projects completed by our group companies will be published here as verification is completed.",
  },
  "empty.news.title":     { tr: "Haber akışı hazırlanıyor", en: "News feed in preparation" },
  "empty.news.body": {
    tr: "Yatırımlar, iş birlikleri, fuarlar ve grup şirketlerimizden gelişmeler yakında bu alanda yer alacak.",
    en: "Investments, partnerships, trade fairs and updates from our group companies will appear here soon.",
  },
  "empty.timeline.title": { tr: "Kilometre taşları derleniyor", en: "Milestones being compiled" },
  "empty.timeline.body": {
    tr: "Grubumuzun kuruluşundan bugüne uzanan kilometre taşları, kurumsal arşiv çalışması tamamlandığında yayınlanacaktır.",
    en: "The milestones of our group, from its foundation to today, will be published once the corporate archive work is complete.",
  },
  "empty.jobs.title":     { tr: "Şu anda açık pozisyon bulunmuyor", en: "No open positions at the moment" },
  "empty.jobs.body": {
    tr: "Açık pozisyonlar bu alanda yayınlanır. Genel başvurunuzu aşağıdaki form üzerinden her zaman iletebilirsiniz.",
    en: "Open positions are published here. You can always submit a general application using the form below.",
  },

  /* ---------- Formlar ---------- */
  "form.name":            { tr: "Ad Soyad",           en: "Full Name" },
  "form.email":           { tr: "E-posta",            en: "Email" },
  "form.phone":           { tr: "Telefon",            en: "Phone" },
  "form.company":         { tr: "Kurum / Şirket",     en: "Organisation / Company" },
  "form.subject":         { tr: "Konu",               en: "Subject" },
  "form.message":         { tr: "Mesajınız",          en: "Your Message" },
  "form.topic":           { tr: "İlgili Alan",        en: "Related Area" },
  "form.country":         { tr: "Ülke",               en: "Country" },
  "form.position":        { tr: "İlgilendiğiniz Alan", en: "Area of Interest" },
  "form.cv":              { tr: "Özgeçmiş bağlantısı (LinkedIn, portfolyo vb.)", en: "CV link (LinkedIn, portfolio, etc.)" },
  "form.products":        { tr: "Ürün / Hizmet Kategorisi", en: "Product / Service Category" },
  "form.send":            { tr: "Gönder",             en: "Send" },
  "form.sending":         { tr: "Gönderiliyor…",      en: "Sending…" },
  "form.consent": {
    tr: "Kişisel verilerimin, Aydınlatma Metni kapsamında başvurumun değerlendirilmesi amacıyla işlenmesine açık rıza veriyorum.",
    en: "I consent to the processing of my personal data for the evaluation of my application, as described in the Disclosure Statement.",
  },
  "form.ok": {
    tr: "Mesajınız alındı. En kısa sürede size dönüş yapacağız.",
    en: "Your message has been received. We will get back to you shortly.",
  },
  "form.err": {
    tr: "Gönderim sırasında bir sorun oluştu. Lütfen daha sonra tekrar deneyin.",
    en: "Something went wrong while sending. Please try again later.",
  },
  "form.noEndpoint": {
    tr: "Form altyapısı yapılandırma aşamasındadır. Talebinizi şimdilik iletişim sayfamızdaki diğer kanallardan iletebilirsiniz.",
    en: "The form infrastructure is still being configured. For now, please use the other channels on our contact page.",
  },
  "form.consentRequired": {
    tr: "Devam etmek için açık rıza kutusunu işaretlemeniz gerekir.",
    en: "You must tick the consent box to continue.",
  },

  /* ---------- Çerez yönetimi ---------- */
  "cookie.title":         { tr: "Çerez Tercihleri",   en: "Cookie Preferences" },
  "cookie.body": {
    tr: "Sitemizde zorunlu çerezlerin yanı sıra, deneyimi geliştirmek için isteğe bağlı analitik çerezler kullanılır. Tercihlerinizi dilediğiniz zaman güncelleyebilirsiniz.",
    en: "In addition to strictly necessary cookies, we use optional analytics cookies to improve your experience. You can update your preferences at any time.",
  },
  "cookie.acceptAll":     { tr: "Tümünü Kabul Et",    en: "Accept All" },
  "cookie.rejectAll":     { tr: "Yalnızca Zorunlu",   en: "Necessary Only" },
  "cookie.prefs":         { tr: "Tercihleri Yönet",   en: "Manage Preferences" },
  "cookie.save":          { tr: "Tercihleri Kaydet",  en: "Save Preferences" },
  "cookie.necessary":     { tr: "Zorunlu Çerezler",   en: "Strictly Necessary" },
  "cookie.necessaryDesc": { tr: "Sitenin çalışması için gereklidir; devre dışı bırakılamaz.", en: "Required for the site to function; cannot be disabled." },
  "cookie.analytics":     { tr: "Analitik Çerezler",  en: "Analytics Cookies" },
  "cookie.analyticsDesc": { tr: "Site kullanımını anonim olarak ölçmemize yardımcı olur.", en: "Help us measure site usage anonymously." },
  "cookie.settingsLink":  { tr: "Çerez Ayarları",     en: "Cookie Settings" },

  /* ---------- İştirak detay ---------- */
  "co.nav.about":         { tr: "Marka",              en: "Brand" },
  "co.nav.fields":        { tr: "Faaliyet Alanları",  en: "Fields of Activity" },
  "co.nav.capabilities":  { tr: "Kabiliyetler",       en: "Capabilities" },
  "co.nav.projects":      { tr: "Projeler",           en: "Projects" },
  "co.nav.quality":       { tr: "Kalite",             en: "Quality" },
  "co.nav.gallery":       { tr: "Galeri",             en: "Gallery" },
  "co.nav.contact":       { tr: "İletişim",           en: "Contact" },
  "co.about.title":       { tr: "Marka Tanımı",       en: "Brand Definition" },
  "co.fields.title":      { tr: "Faaliyet Alanları",  en: "Fields of Activity" },
  "co.cap.title":         { tr: "Üretim ve Teknik Kabiliyetler", en: "Production & Technical Capabilities" },
  "co.markets.title":     { tr: "Hizmet Verilen Pazarlar", en: "Markets Served" },
  "co.markets.pending": {
    tr: "Pazar ve referans bilgileri doğrulama sürecindedir; kısa süre içinde yayınlanacaktır.",
    en: "Market and reference information is being verified and will be published shortly.",
  },
  "co.quality.title":     { tr: "Kalite Yaklaşımı ve Sertifikalar", en: "Quality Approach & Certifications" },
  "co.quality.body": {
    tr: "Kalite yönetim sistemi ve sertifika bilgileri, belge doğrulama süreci tamamlandığında bu alanda yayınlanacaktır.",
    en: "Quality management system and certification details will be published here once document verification is complete.",
  },
  "co.gallery.title":     { tr: "Galeri",             en: "Gallery" },
  "co.gallery.pending":   { tr: "Görsel arşiv hazırlanıyor", en: "Visual archive in preparation" },
  "co.projects.title":    { tr: "Projeler",           en: "Projects" },
  "co.contact.title":     { tr: "İletişim",           en: "Contact" },
  "co.contact.body": {
    tr: "Bu iştirakimizle ilgili talepleriniz için grup iletişim kanallarını kullanabilirsiniz.",
    en: "For enquiries about this company, please use the group's contact channels.",
  },
  "co.website.pending":   { tr: "Bağımsız web sitesi hazırlanıyor", en: "Independent website in preparation" },
  "co.otherCompanies":    { tr: "Diğer Grup Şirketleri", en: "Other Group Companies" },

  /* ---------- Sayaç / durum ---------- */
  "stats.pendingNote": {
    tr: "Bazı göstergeler veri doğrulama sürecindedir; doğrulandıkça yayınlanacaktır.",
    en: "Some indicators are undergoing data verification and will be published as confirmed.",
  },

  /* ---------- Projeler sayfası ---------- */
  "projects.filter.sector":  { tr: "Sektör",          en: "Sector" },
  "projects.filter.company": { tr: "Grup Şirketi",    en: "Group Company" },
  "projects.filter.country": { tr: "Ülke",            en: "Country" },

  /* ---------- Küresel ağ ---------- */
  "global.mapNote": {
    tr: "Harita şematiktir; yalnızca doğrulanmış lokasyonlar gösterilir.",
    en: "The map is schematic; only verified locations are shown.",
  },

  /* ---------- Hakkımızda ---------- */
  "about.lead": {
    tr: "OMAR GROUP; üretim, mobilya, mimari tasarım, elektrik ve enerji, kimya, ev kimyasalları, uluslararası ticaret, iletişim ve marka yönetimi alanlarında faaliyet gösteren çok sektörlü bir şirketler grubudur.",
    en: "OMAR GROUP is a multi-sector group of companies active in manufacturing, furniture, architectural design, electrical and energy, chemicals, home care, international trade, communications and brand management.",
  },
  "about.statement": {
    tr: "Gücümüz; farklı sektörlerdeki uzmanlığımızı, üretim kabiliyetimizi, uluslararası iş ağımızı ve proje geliştirme deneyimimizi tek bir kurumsal vizyon altında birleştirmemizden gelir.",
    en: "Our strength comes from uniting sector expertise, production capability, an international business network and project development experience under a single corporate vision.",
  },
  "about.p1": {
    tr: "Grup şirketlerimizin her biri kendi sektöründe bağımsız bir uzmanlık merkezi olarak çalışır. OMAR GROUP çatısı; bu uzmanlıkları ortak değerler, ortak kalite anlayışı ve uzun vadeli bir büyüme stratejisiyle bir araya getirir.",
    en: "Each of our group companies operates as an independent centre of expertise in its own sector. The OMAR GROUP umbrella brings these together through shared values, a common understanding of quality and a long-term growth strategy.",
  },
  "about.p2": {
    tr: "Kararlarımızı kısa vadeli kazanımlara göre değil; iş ortaklarımıza, çalışanlarımıza ve topluma kalıcı değer üretme hedefine göre veririz. Bu yaklaşım, farklı sektörlerdeki tüm yatırımlarımızın ortak paydasıdır.",
    en: "We make decisions based not on short-term gains, but on creating lasting value for our partners, employees and society. This approach is the common denominator of all our investments across sectors.",
  },
  "about.pillars.eyebrow": { tr: "Kurumsal Güç", en: "Corporate Strength" },
  "about.pillars.title":   { tr: "Bizi biz yapan dört güç", en: "The four strengths that define us" },
  "about.pillar1.t": { tr: "Üretim Kabiliyeti", en: "Production Capability" },
  "about.pillar1.b": {
    tr: "Mobilyadan kimyaya uzanan alanlarda kendi üretim altyapımızla çalışır, kaliteyi kaynağında yönetiriz.",
    en: "From furniture to chemicals, we work with our own production infrastructure and manage quality at the source.",
  },
  "about.pillar2.t": { tr: "Çok Sektörlü Uzmanlık", en: "Multi-Sector Expertise" },
  "about.pillar2.b": {
    tr: "Her iştirakimiz alanında derinleşir; grup bu uzmanlıkları ortak projelerde birleştirir.",
    en: "Each company goes deep in its field; the group combines these strengths in joint projects.",
  },
  "about.pillar3.t": { tr: "Uluslararası İş Ağı", en: "International Network" },
  "about.pillar3.b": {
    tr: "Türkiye'deki üretim gücümüzü uluslararası bağlantılarımızla küresel pazarlara taşırız.",
    en: "We carry our production strength in Türkiye to global markets through our international connections.",
  },
  "about.pillar4.t": { tr: "Proje Geliştirme Deneyimi", en: "Project Development Experience" },
  "about.pillar4.b": {
    tr: "Fikir aşamasından uygulamaya, projeleri uçtan uca planlama ve hayata geçirme birikimine sahibiz.",
    en: "From idea to implementation, we plan and deliver projects end to end.",
  },
  "about.figures.title": { tr: "Rakamlarla OMAR GROUP", en: "OMAR GROUP in Figures" },

  /* ---------- Tarihçe ---------- */
  "history.lead": {
    tr: "Grubumuzun bugününü anlamanın yolu, adım adım inşa edilen bir üretim ve girişim hikâyesinden geçer.",
    en: "To understand our group today, follow a story of production and enterprise built step by step.",
  },
  "history.cta.title": {
    tr: "Hikâyemizin bir sonraki bölümünü birlikte yazalım.",
    en: "Let's write the next chapter of our story together.",
  },

  /* ---------- Yönetim yaklaşımı ---------- */
  "mgmt.lead": {
    tr: "Yönetim anlayışımız; merkezi strateji ile yerinden yönetimin dengesine, hesap verebilirliğe ve uzun vadeli bakışa dayanır.",
    en: "Our management approach rests on the balance of central strategy and local autonomy, accountability and a long-term view.",
  },
  "mgmt.principles.eyebrow": { tr: "Yönetim İlkeleri", en: "Management Principles" },
  "mgmt.principles.title":   { tr: "Beş ilke, tek disiplin", en: "Five principles, one discipline" },
  "mgmt.principles.sub": {
    tr: "Bu ilkeler, grup merkezinden en yeni iştirakimize kadar tüm yapıda aynı kararlılıkla uygulanır.",
    en: "These principles are applied with the same rigour across the whole structure, from group headquarters to our newest company.",
  },
  "mgmt.p1.t": { tr: "Uzun Vadeli Bakış", en: "Long-Term View" },
  "mgmt.p1.b": { tr: "Yatırım ve büyüme kararlarında çeyrek dönemleri değil, nesilleri düşünürüz.", en: "In investment and growth decisions, we think in generations, not quarters." },
  "mgmt.p2.t": { tr: "Merkezi Strateji, Yerinden Yönetim", en: "Central Strategy, Local Autonomy" },
  "mgmt.p2.b": { tr: "Grup merkezi yönü belirler; iştirakler kendi alanlarında hızlı ve özerk karar alır.", en: "The centre sets the direction; companies decide fast and autonomously in their own fields." },
  "mgmt.p3.t": { tr: "Risk Yönetimi ve Finansal Disiplin", en: "Risk Management & Financial Discipline" },
  "mgmt.p3.b": { tr: "Çok sektörlü yapımız dengeli bir portföy oluşturur; her yatırım ölçülebilir kriterlerle değerlendirilir.", en: "Our multi-sector structure forms a balanced portfolio; every investment is judged by measurable criteria." },
  "mgmt.p4.t": { tr: "Etik ve Uyum", en: "Ethics & Compliance" },
  "mgmt.p4.b": { tr: "Mevzuata tam uyum ve adil rekabet, tüm grup şirketlerinde tavizsiz uygulanır.", en: "Full regulatory compliance and fair competition are applied without compromise across all companies." },
  "mgmt.p5.t": { tr: "İnsan Odaklılık", en: "People First" },
  "mgmt.p5.b": { tr: "Çalışanlarımızın gelişimi ve iş güvenliği, operasyonel her kararın ön şartıdır.", en: "Employee development and occupational safety are preconditions of every operational decision." },
  "mgmt.team.eyebrow": { tr: "Kadro", en: "Team" },
  "mgmt.team.title":   { tr: "Yönetim Kadrosu", en: "Leadership Team" },
  "empty.leaders.title": { tr: "Yönetim kadrosu bilgileri hazırlanıyor", en: "Leadership information in preparation" },
  "empty.leaders.body": {
    tr: "Yönetim kurulu ve üst yönetim bilgileri, kurumsal doğrulama süreci tamamlandığında yayınlanacaktır.",
    en: "Board and senior management details will be published once corporate verification is complete.",
  },

  /* ---------- Vizyon Misyon Değerler ---------- */
  "vmv.lead": {
    tr: "Yedi farklı sektörde tek pusula: uzun vadeli değer, güvenilirlik ve uluslararası standartlar.",
    en: "One compass across seven sectors: long-term value, reliability and international standards.",
  },
  "vmv.vision.title": { tr: "Vizyon", en: "Vision" },
  "vmv.vision.body": {
    tr: "Farklı sektörlerdeki uzmanlığını tek bir vizyon altında birleştiren; üretim gücü, güvenilirliği ve uluslararası bağlantılarıyla referans gösterilen bir şirketler grubu olmak.",
    en: "To be a group of companies that unites sector expertise under a single vision — cited as a reference for its production strength, reliability and international connections.",
  },
  "vmv.mission.title": { tr: "Misyon", en: "Mission" },
  "vmv.mission.body": {
    tr: "Üretimden ticarete uzanan değer zincirinde; iş ortaklarımıza güvenilir çözümler, çalışanlarımıza gelişim alanı, topluma ve çevreye kalıcı değer üreten işler ortaya koymak.",
    en: "Across a value chain from production to trade: reliable solutions for our partners, room to grow for our people, and lasting value for society and the environment.",
  },
  "vmv.values.eyebrow": { tr: "Ortak İlkeler", en: "Shared Principles" },
  "vmv.values.title":   { tr: "Değerlerimiz", en: "Our Values" },
  "vmv.values.sub": {
    tr: "Bu yedi değer, grup çatısı altındaki her şirketin günlük kararlarına yön verir.",
    en: "These seven values guide the daily decisions of every company under the group umbrella.",
  },

  /* ---------- Grup şirketleri sayfası ---------- */
  "cos.eyebrow": { tr: "İştiraklerimiz", en: "Our Subsidiaries" },
  "cos.lead": {
    tr: "Her biri kendi sektöründe bağımsız bir uzmanlık merkezi; hepsi tek kurumsal vizyonun parçası. Grup yapımız, yeni iştiraklerin katılımına açık şekilde tasarlanmıştır.",
    en: "Each an independent centre of expertise in its own sector; all part of one corporate vision. Our group structure is designed to welcome new subsidiaries.",
  },

  /* ---------- Faaliyet alanları sayfası ---------- */
  "sectors.lead": {
    tr: "Faaliyet alanlarımız birbirinden bağımsız iş kolları değil; ortak projelerde birleşen, birbirini besleyen bir değer zinciridir. Her alanın hangi grup şirketi tarafından taşındığını aşağıda görebilirsiniz.",
    en: "Our fields of activity are not isolated business lines; they form a value chain that converges in joint projects. Below you can see which group company carries each field.",
  },
  "sectors.chain.title": { tr: "Değer zinciri nasıl çalışır?", en: "How does the value chain work?" },
  "sectors.chain.s1": { tr: "OMART DESIGN mekânı tasarlar; OMAR AHŞAP mobilya ve iç mekân üretimini üstlenir.", en: "OMART DESIGN designs the space; OMAR WOOD manufactures the furniture and interiors." },
  "sectors.chain.s2": { tr: "OMAR ELEKTRİK aynı projenin elektrik altyapısını ve otomasyonunu kurar.", en: "OMAR ELECTRIC builds the same project's electrical infrastructure and automation." },
  "sectors.chain.s3": { tr: "ART KİMYA ve ODAK GLOBAL, yapı ve işletme aşamasının kimyasal ürün ihtiyacını karşılar.", en: "ART CHEMICALS and ODAK GLOBAL supply the chemical products for construction and operation." },
  "sectors.chain.s4": { tr: "OMAR AJANS markayı ve iletişimini inşa eder; OMAR TRADECO ürünü uluslararası pazarlara taşır.", en: "OMAR AGENCY builds the brand and its communication; OMAR TRADECO carries the product to international markets." },

  /* ---------- Projeler sayfası ---------- */
  "projects.lead": {
    tr: "Grup şirketlerimizin tamamladığı projeleri tek portföy altında sunuyoruz. Projeleri sektöre, ülkeye ve grup şirketine göre filtreleyebilirsiniz.",
    en: "We present the projects completed by our group companies in a single portfolio. Filter by sector, country and group company.",
  },
  "projects.cta.title": { tr: "Bir sonraki projeyi birlikte hayata geçirelim.", en: "Let's bring the next project to life together." },

  /* ---------- Sürdürülebilirlik ---------- */
  "sust.title": { tr: "Bugünün işi, yarının sorumluluğu", en: "Today's work, tomorrow's responsibility" },
  "sust.lead": {
    tr: "Sürdürülebilirliği bir iletişim başlığı olarak değil; üretim, tedarik ve yönetim süreçlerimizin tasarım ilkesi olarak ele alıyoruz.",
    en: "We treat sustainability not as a communications theme, but as a design principle of our production, supply and management processes.",
  },
  "sust.approach.eyebrow": { tr: "Yaklaşımımız", en: "Our Approach" },
  "sust.approach.statement": {
    tr: "Ölçemediğimiz hiçbir hedefi taahhüt olarak sunmayız; her değerin altına doğrulanabilir veri koymayı ilke ediniriz.",
    en: "We never present a target we cannot measure as a commitment; our principle is to back every value with verifiable data.",
  },
  "sust.approach.p1": {
    tr: "Çok sektörlü bir grup olmak, sürdürülebilirlikte de geniş bir sorumluluk alanı demektir: ahşap üretiminde malzeme verimliliği, kimyada güvenli formülasyon ve atık yönetimi, elektrikte enerji verimliliği, ticarette sorumlu tedarik zinciri.",
    en: "Being a multi-sector group means a broad field of responsibility: material efficiency in wood production, safe formulation and waste management in chemicals, energy efficiency in electrical works, and a responsible supply chain in trade.",
  },
  "sust.approach.p2": {
    tr: "Bu sayfadaki her ilke için ölçülebilir hedefler ve proje verileri tanımlama çalışmamız devam ediyor. Doğrulanan her veri, ilgili değerin altında yayınlanacaktır.",
    en: "Work is under way to define measurable targets and project data for every principle on this page. Each verified figure will be published under its value.",
  },
  "sust.values.title": { tr: "Değerler ve hedef alanları", en: "Values and target areas" },
  "sust.values.sub": {
    tr: "Her değerin altındaki gösterge alanı, ölçülebilir hedef ve proje verileriyle doldurulmak üzere tasarlanmıştır.",
    en: "The indicator area under each value is designed to hold measurable targets and project data.",
  },
  "sust.focus.eyebrow": { tr: "Odak Alanları", en: "Focus Areas" },
  "sust.focus.title":   { tr: "Sektörlere göre sorumluluklarımız", en: "Our responsibilities by sector" },
  "sust.f1.t": { tr: "Malzeme ve Kaynak Verimliliği", en: "Material & Resource Efficiency" },
  "sust.f1.b": { tr: "Üretim süreçlerinde fire azaltımı, geri kazanım ve verimli malzeme planlaması.", en: "Waste reduction, recovery and efficient material planning in production." },
  "sust.f2.t": { tr: "Güvenli Kimya", en: "Safe Chemistry" },
  "sust.f2.b": { tr: "Formülasyonlarda insan ve çevre sağlığını önceleyen bileşen seçimi; mevzuata tam uyum.", en: "Ingredient choices that put human and environmental health first; full regulatory compliance." },
  "sust.f3.t": { tr: "Enerji Verimliliği", en: "Energy Efficiency" },
  "sust.f3.b": { tr: "Elektrik altyapısı projelerinde verimlilik odaklı mühendislik ve otomasyon çözümleri.", en: "Efficiency-driven engineering and automation in electrical infrastructure projects." },
  "sust.f4.t": { tr: "Sorumlu Tedarik", en: "Responsible Sourcing" },
  "sust.f4.b": { tr: "Uluslararası ticaret operasyonlarında izlenebilir ve adil tedarik zinciri ilişkileri.", en: "Traceable and fair supply chain relationships in international trade operations." },
  "sust.f5.t": { tr: "İnsana Yatırım", en: "Investing in People" },
  "sust.f5.b": { tr: "İş güvenliği, gelişim ve adil çalışma koşulları; tüm grup şirketlerinde ortak standart.", en: "Occupational safety, development and fair working conditions — a shared standard across the group." },

  /* ---------- Haberler sayfası ---------- */
  "news.lead": {
    tr: "Yeni yatırımlar, iş birlikleri, projeler, fuarlar, ihracat faaliyetleri ve grup şirketlerimizden gelişmeler.",
    en: "New investments, partnerships, projects, trade fairs, export activities and updates from our group companies.",
  },

  /* ---------- Kariyer ---------- */
  "career.title": { tr: "Geleceği birlikte üretelim", en: "Let's build the future together" },
  "career.lead": {
    tr: "Üretimden tasarıma, mühendislikten uluslararası ticarete uzanan yapımızda farklı disiplinlerden yeteneklerle çalışıyoruz.",
    en: "From production to design, engineering to international trade, we work with talent from many disciplines.",
  },
  "career.jobs.eyebrow": { tr: "Açık Pozisyonlar", en: "Open Positions" },
  "career.jobs.title":   { tr: "Şu anda aradıklarımız", en: "What we're looking for now" },
  "career.form.eyebrow": { tr: "Genel Başvuru", en: "General Application" },
  "career.form.title":   { tr: "Bize kendinizden bahsedin", en: "Tell us about yourself" },
  "career.form.sub": {
    tr: "Açık pozisyon olmasa da yetkinliğinize uygun bir ihtiyaç doğduğunda değerlendirilmek üzere başvurunuzu bırakabilirsiniz.",
    en: "Even without an open position, you can leave your application to be considered when a matching need arises.",
  },

  /* ---------- Tedarikçi ---------- */
  "supplier.title": { tr: "Tedarik ağımıza katılın", en: "Join our supply network" },
  "supplier.lead": {
    tr: "Hammadde, yarı mamul, hizmet ve lojistik alanlarında; kaliteyi ve sürekliliği önceleyen tedarikçilerle uzun vadeli ilişkiler kuruyoruz.",
    en: "In raw materials, semi-finished goods, services and logistics, we build long-term relationships with suppliers who put quality and continuity first.",
  },
  "supplier.how.eyebrow": { tr: "Süreç", en: "Process" },
  "supplier.how.title":   { tr: "Başvurunuz nasıl değerlendirilir?", en: "How is your application evaluated?" },
  "supplier.how.s1": { tr: "Başvurunuz ilgili grup şirketinin satın alma ekibine yönlendirilir.", en: "Your application is forwarded to the purchasing team of the relevant group company." },
  "supplier.how.s2": { tr: "Kalite, kapasite ve uyum kriterlerine göre ön değerlendirme yapılır.", en: "A preliminary assessment is made against quality, capacity and compliance criteria." },
  "supplier.how.s3": { tr: "Uygun bulunan başvurular için numune ve/veya saha değerlendirme süreci başlatılır.", en: "Suitable applications proceed to sample and/or site evaluation." },
  "supplier.how.s4": { tr: "Onaylanan tedarikçiler, ihtiyaç doğduğunda teklif süreçlerine davet edilir.", en: "Approved suppliers are invited to tender processes as needs arise." },

  /* ---------- İş birliği ---------- */
  "partner.title": { tr: "Birlikte Daha Büyük Değerler Üretelim", en: "Let's Create Greater Value Together" },
  "partner.lead": {
    tr: "Yatırım, ortak girişim, proje geliştirme, distribütörlük ve uluslararası iş birliği fırsatlarını değerlendirmek için doğru adrestesiniz.",
    en: "You are in the right place to explore investment, joint venture, project development, distribution and international partnership opportunities.",
  },
  "partner.models.eyebrow": { tr: "İş Birliği Modelleri", en: "Partnership Models" },
  "partner.models.title":   { tr: "Nasıl çalışabiliriz?", en: "How can we work together?" },
  "partner.m1.t": { tr: "Yatırım ve Ortak Girişim", en: "Investment & Joint Venture" },
  "partner.m1.b": { tr: "Büyüme potansiyeli taşıyan alanlarda sermaye ve know-how ortaklıkları.", en: "Capital and know-how partnerships in areas with growth potential." },
  "partner.m2.t": { tr: "Proje Bazlı İş Birliği", en: "Project-Based Collaboration" },
  "partner.m2.b": { tr: "Tasarım, üretim, taahhüt ve tedarik zincirini kapsayan anahtar teslim projeler.", en: "Turnkey projects covering design, production, contracting and supply chain." },
  "partner.m3.t": { tr: "Distribütörlük ve Temsilcilik", en: "Distribution & Representation" },
  "partner.m3.b": { tr: "Ürünlerimizin uluslararası pazarlarda satış ve dağıtım ortaklıkları.", en: "Sales and distribution partnerships for our products in international markets." },
  "partner.m4.t": { tr: "Sözleşmeli Üretim", en: "Contract Manufacturing" },
  "partner.m4.b": { tr: "Mobilya ve kimya alanlarında markanız için üretim (private label / OEM).", en: "Manufacturing for your brand in furniture and chemicals (private label / OEM)." },
  "partner.form.send": { tr: "Teklif Gönder", en: "Send Proposal" },

  /* ---------- İletişim ---------- */
  "contact.title": { tr: "Sizi dinliyoruz", en: "We're listening" },
  "contact.lead": {
    tr: "Sorularınız, talepleriniz ve iş birliği önerileriniz için bize ulaşın; mesajınızı ilgili grup şirketine yönlendirelim.",
    en: "Reach out with your questions, requests and partnership proposals; we will route your message to the relevant group company.",
  },

  /* ---------- 404 ---------- */
  "nf.title": { tr: "Aradığınız sayfa bulunamadı", en: "The page you're looking for cannot be found" },
  "nf.body": {
    tr: "Sayfa taşınmış veya kaldırılmış olabilir. Ana sayfadan devam edebilir ya da grup şirketlerimize göz atabilirsiniz.",
    en: "The page may have been moved or removed. Continue from the home page or browse our group companies.",
  },
};
