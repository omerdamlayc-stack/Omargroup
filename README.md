# OMAR GROUP — Kurumsal Web Sitesi

Çok sektörlü bir şirketler grubu olan **OMAR GROUP** için tasarlanmış, iki dilli (TR/EN), tamamen statik ve bağımlılıksız kurumsal web sitesi.

**Tasarım dili:** koyu antrasit zemin, kırık beyaz editoryal alanlar, ölçülü şampanya altını vurgular; Marcellus (display) + Manrope (metin) tipografisi. Fotoğraf yerine her sektöre özgü, programatik olarak üretilen ince çizgili SVG sanat sistemi kullanılır — gerçek marka fotoğrafçılığı hazır olduğunda içerik sisteminden eklenebilir.

## Hızlı Başlangıç

```bash
node scripts/build.mjs   # dist/ klasörüne siteyi üretir (bağımlılık yok, Node 18+)
node scripts/serve.mjs   # http://localhost:4173 üzerinde önizleme
# veya: npm run dev
```

## Yapı

```
content/          → TÜM içerik burada (JSON, TR/EN çift dilli)
  site.json       → marka, alan adı, iletişim, form/analitik ayarları
  companies.json  → grup şirketleri (yeni iştirak eklemek için buraya kayıt ekleyin)
  sectors.json    → faaliyet alanları
  projects.json   → proje portföyü (draft:false yapılan kayıtlar yayınlanır)
  news.json       → haber merkezi
  stats.json      → ana sayfa göstergeleri (null = "veri bekleniyor")
  locations.json  → ofisler ve harita işaretleri
  values.json     → değerler ve sürdürülebilirlik taahhütleri
  milestones.json → tarihçe zaman çizelgesi
  legal/          → KVKK, gizlilik, çerez, aydınlatma metinleri (TASLAK)
scripts/          → statik site üretimi (şablonlar, SVG sanat sistemi, rotalar)
assets/           → CSS, JS, self-host edilen fontlar, görseller
admin/            → Decap CMS yönetim paneli yapılandırması (isteğe bağlı)
dist/             → üretilen site (git'e dahil değildir)
```

## İçerik Yönetimi

İçeriğin tamamı `content/` altındaki JSON dosyalarındadır; her metin `{ "tr": "...", "en": "..." }` çiftidir. Ayrıntılı rehber: [`content/README.md`](content/README.md).

**Yeni iştirak ekleme:** `content/companies.json` → `items` dizisine yeni kayıt ekleyin (mevcut bir kaydı şablon olarak kopyalayın). Sayfası, menüleri, ana sayfa paneli, sinerji diyagramı ve site haritası otomatik üretilir.

**Taslak sistemi:** `draft: true` olan proje/haber/kilometre taşı kayıtları yayınlanmaz; sayfalarda zarif bir "içerik hazırlanıyor" durumu gösterilir. Sahte içerik üretmek yerine gerçek veriler doğrulandıkça `draft: false` yapın.

### Yönetim Paneli (isteğe bağlı)

`admin/` klasöründe git tabanlı [Decap CMS](https://decapcms.org) yapılandırması hazırdır. Etkinleştirmek için:

1. `admin/config.yml` içindeki `repo` ve `branch` değerlerini doğrulayın.
2. Bir GitHub OAuth uygulaması tanımlayıp bir OAuth aracı servisine bağlayın (ör. Netlify, [decap-server proxy'leri](https://decapcms.org/docs/backends-overview/)).
3. Yayınlanan sitede `/admin/` adresinden giriş yapın. Panel; haber, proje, gösterge, lokasyon, iştirak ve site ayarlarını düzenleyip doğrudan repoya commit eder.

## Yayınlama

**Vercel:** repo kökünü içe aktarın — `vercel.json` build komutunu (`node scripts/build.mjs`), çıktı klasörünü (`dist`), önbellek ve güvenlik başlıklarını hazır getirir.

**Netlify / Cloudflare Pages / GitHub Pages:** build komutu `node scripts/build.mjs`, çıktı klasörü `dist`.

Yayın öncesi kontrol listesi:

- [ ] `content/site.json` → `domain` değerini gerçek alan adıyla güncelleyin (canonical, sitemap ve hreflang bu değeri kullanır).
- [ ] İletişim e-posta/telefonunu ve ofis adreslerini girin.
- [ ] `content/legal/legal.json` taslak metinlerini hukuk danışmanınıza onaylatın; `[ŞİRKET UNVANI]` ve `[ADRES]` alanlarını doldurun.
- [ ] Form gönderimi için `site.json → forms.endpoint` değerine kendi API'nizi veya bir form servisini yazın (formlar bal küpü + zaman kontrolü ile spam korumalıdır).
- [ ] Analitik isteniyorsa `site.json → analytics.gtagId` girin — betik yalnızca çerez onayı verilirse yüklenir (KVKK uyumlu).
- [ ] `stats.json` göstergelerini doğrulanmış verilerle doldurun.

## Teknik Özellikler

- Saf statik çıktı; harici bağımlılık ve izleme yok, fontlar self-host (KVKK dostu)
- Küresel varlık haritası: Natural Earth 110m verisinden üretilmiş nokta-matris dünya haritası (`scripts/lib/world-dots.json`; yenilemek için `scripts/tools/generate-world-dots.mjs`) — build sırasında ağ erişimi gerekmez
- TR varsayılan, EN `/en/` altında; her sayfada `hreflang` + canonical + Open Graph + Twitter Card
- Organization, BreadcrumbList ve NewsArticle JSON-LD şemaları; `sitemap.xml` + `robots.txt`
- Erişilebilirlik: klavye navigasyonu, atlama bağlantısı, `aria` etiketleri, `prefers-reduced-motion` desteği
- Çerez onayı: kategori bazlı (zorunlu/analitik/pazarlama), onaysız hiçbir üçüncü taraf betiği yüklenmez
- Performans: tek CSS + tek JS dosyası, ~63 KB font, inline SVG görseller, `content-visibility` gerektirmeyecek kadar hafif sayfalar
