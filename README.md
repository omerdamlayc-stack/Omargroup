# OMAR GROUP — Kurumsal Web Sitesi

Çok sektörlü OMAR GROUP şirketler grubunun kurumsal web sitesi.
**Türkçe + İngilizce**, tamamen statik, bağımlılıksız bir üreticiyle derlenir ve Vercel'e hazırdır.

> **Marka mesajı:** Farklı Sektörler. Tek Vizyon. Güçlü Gelecek.

---

## Hızlı Başlangıç

```bash
node build.mjs     # dist/ altına 52 sayfayı üretir (26 TR + 26 EN)
node serve.mjs     # http://localhost:4173 önizleme
```

Node 18+ yeterlidir; **hiçbir npm paketi gerekmez**.

### Vercel'e dağıtım

Depo Vercel'e bağlandığında `vercel.json` gereken her şeyi içerir
(`buildCommand: node build.mjs`, `outputDirectory: dist`, temiz URL'ler, güvenlik başlıkları,
varlıklar için 1 yıllık immutable önbellek). `dist/` ayrıca depoya dahil edilmiştir; build
çalıştırılamayan ortamlarda bile site statik olarak yayınlanabilir.

---

## Mimari

```
content/          ← TÜM YÖNETİLEBİLİR İÇERİK (JSON) — "yönetim paneli" budur
  site.json         site geneli ayarlar: alan adı, formlar, analytics, sosyal medya, taslak modu
  subsidiaries.json grup şirketleri (7 iştirak; yenisi eklenebilir)
  sectors.json      faaliyet alanları
  stats.json        kurumsal göstergeler (doğrulanmamışlar yayınlanmaz)
  locations.json    ofisler ve pazarlar
  projects.json     proje portföyü (şu an boş — sahte proje yayınlamıyoruz)
  news.json         haberler
  values.json       değerler + sürdürülebilirlik kanıt alanları
  milestones.json   tarihçe kilometre taşları (arşiv doğrulaması bekliyor)
  i18n.json         arayüz metinleri (menü, butonlar, formlar)
templates/        sayfa şablonları (JS template literal)
lib/              yardımcılar + jeneratif SVG görsel sistemi (art.mjs)
assets/           tasarım sistemi CSS + istemci JS
build.mjs         statik site üreticisi
serve.mjs         yerel önizleme sunucusu
dist/             üretilmiş site (build çıktısı)
```

### İçerik nasıl güncellenir?

Her şey `content/` altındaki JSON dosyalarından yönetilir. Değişiklikten sonra
`node build.mjs` çalıştırılır (Vercel'de otomatik). Örnekler:

| Yapılacak iş | Dosya | Not |
|---|---|---|
| Yeni iştirak eklemek | `subsidiaries.json` | Diziye kayıt ekleyin; liste, ana sayfa paneli, detay sayfası, menü, footer ve sitemap otomatik oluşur |
| Proje yayınlamak | `projects.json` | `_template` şablonunu kopyalayın; filtreler ve detay sayfası otomatik |
| Haber yayınlamak | `news.json` | `Article` schema ve listeler otomatik |
| Ofis eklemek | `locations.json` | Harita bölümü, iletişim ve footer otomatik |
| Sayaç değeri girmek | `stats.json` | `verified: true` yapılmadan **yayınlanmaz** |
| Alan adını bağlamak | `site.json → siteUrl` | `status: "live"` yapınca canonical/OG/sitemap mutlak URL üretilir |
| Form endpoint'i | `site.json → forms` | Formspree/Basin vb.; boşken form kullanıcıyı nazikçe bilgilendirir |
| GA4 + Search Console | `site.json → analytics` | Analytics yalnızca **çerez onayı sonrası** yüklenir |

### Taslak / doğrulama modeli

- `site.json → showDraftBadges: true` iken `draft: true` işaretli içerikler
  **“TASLAK — yayın öncesi doğrulanacak”** rozetiyle görünür.
- Doğrulanmamış veriler (`status: "pending"`, `verified: false`) hiçbir koşulda
  yayınlanmaz — sahte istatistik, proje, sertifika veya iletişim bilgisi üretilmez.
- Yayına çıkarken: içerikleri doğrulayın → `showDraftBadges: false` yapın.

### Görsel yönetimi

Stok görsel kullanılmaz. Her sektör için **jeneratif SVG atmosferleri**
(`lib/art.mjs`) build sırasında üretilir: ahşap dokusu, devre izleri, molekül ağı,
ticaret rotaları, mimari perspektif… Gerçek fotoğraf/video arşivi hazır olduğunda:

- Hero filmi: `site.json → hero.video`
- Proje görselleri: `projects.json → images[]` (WebP/AVIF önerilir; `loading="lazy"` hazır)
- İştirak galerisi: `subsidiaries.json → gallery.images[]`
- Resmî logo: `assets/img/` altına ekleyip `lib/art.mjs` içindeki mark/wordmark ile değiştirin.
  Mevcut işaret, yedi iştiraki tek çatıda birleştiren **yedi parçalı halka** monogramıdır.

---

## Özellikler

- **TR kökte, EN `/en/` altında** — hreflang, `og:locale`, dil anahtarı her sayfada
- **SEO**: sayfa başına özel title/description, Organization + BreadcrumbList + NewsArticle
  schema, Open Graph görseli, sitemap.xml (alan adı bağlanınca), robots.txt, 404
- **Performans**: framework yok; ana sayfa ~16 KB gzip HTML, ~9 KB gzip CSS; Google Fonts
  `display=swap` + sistem fallback; lazy loading; Core Web Vitals hedefli
- **Erişilebilirlik**: skip-link, klavye navigasyonu, `:focus-visible`, ARIA etiketleri,
  `prefers-reduced-motion` tam desteği, AA kontrast
- **KVKK**: açık rızaya dayalı çerez yönetimi (zorunlu/analitik ayrımı), rıza olmadan
  analytics yüklenmez; KVKK, Gizlilik, Çerez ve Aydınlatma sayfaları (hukuk incelemesi
  için taslak işaretli)
- **Formlar**: iletişim, kariyer, tedarikçi, iş birliği — bal küpü + zaman eşiği spam
  koruması, açık rıza onay kutusu, endpoint yapılandırılabilir
- **Animasyon**: oturum başına bir kez logo çizim introsu, kaydırmada yumuşak belirme,
  ölçülü paralaks, iştirak panellerinde sinematik hover, interaktif sinerji diyagramı —
  tamamı mobilde sadeleştirilmiş, reduced-motion'da kapalı

## Yayın Öncesi Kontrol Listesi

1. [ ] Gerçek alan adı → `site.json → siteUrl` (`status: "live"`)
2. [ ] Form endpoint'i → `site.json → forms`
3. [ ] Kurumsal e-posta/telefon → `site.json → contact` + `locations.json`
4. [ ] Sosyal medya URL'leri → `site.json → social`
5. [ ] GA4 + Search Console → `site.json → analytics`
6. [ ] Yasal metinlerin hukuk incelemesi → `templates/legal.mjs`
7. [ ] Kilometre taşları, sayaçlar, sertifikalar için doğrulanmış veriler
8. [ ] Resmî logo dosyaları
9. [ ] `showDraftBadges: false` → `node build.mjs` → yayın
