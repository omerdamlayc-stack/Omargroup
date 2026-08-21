# OMAR GROUP — Kurumsal Web Sitesi

Çok sektörlü şirketler grubu OMAR GROUP'un kurumsal web sitesi.
Build gerektirmeyen, tamamen statik ve veri odaklı bir mimariyle geliştirilmiştir;
Vercel'e (veya herhangi bir statik sunucuya) doğrudan deploy edilir.

**Marka mesajı:** "Farklı Sektörler. Tek Vizyon. Güçlü Gelecek."

---

## Mimari

```
index.html                    Ana sayfa
hakkimizda.html               Kurumsal sayfalar
tarihce.html
yonetim-yaklasimi.html
vizyon-misyon-degerler.html
grup-sirketleri.html          İştirak genel görünümü
sirketler/<slug>.html         7 iştirak detay sayfası (ince kabuk)
faaliyet-alanlari.html
projeler.html / proje.html    Portföy + detay (?id=)
surdurulebilirlik.html
haberler.html / haber.html    Haber akışı + detay (?id=)
kariyer.html                  Açık pozisyonlar + genel başvuru formu
tedarikci-basvurusu.html
is-birligi.html
iletisim.html
kvkk.html, gizlilik-politikasi.html,
cerez-politikasi.html, aydinlatma-metni.html   Yasal sayfalar (TASLAK işaretli)
404.html                      Bulunamadı sayfası
panel.html                    İçerik durumu paneli (noindex — hangi veriler eksik?)

assets/css/style.css          Tasarım sistemi
assets/js/data.js             ★ TEK İÇERİK KAYNAĞI (iştirak, proje, haber, ofis…)
assets/js/i18n.js             TR/EN dil sözlüğü
assets/js/main.js             Site motoru (header/footer, animasyon, çerez, form…)
assets/img/                   Logo ve favicon
```

Sayfalar yalnızca `data-mount="..."` kancaları taşır; kartlar, listeler, filtreler
ve iştirak detay sayfaları **`assets/js/data.js`** içindeki kayıtlardan otomatik üretilir.

## İçerik yönetimi (data.js)

> Doğrulanmamış hiçbir veri yayınlanmaz. `null` / boş bırakılan alanlar arayüzde
> otomatik olarak "veri bekleniyor" veya "hazırlanıyor" durumuna düşer.
> Eksik alanların canlı listesi için `/panel` sayfasına bakın.

| Ne eklemek istiyorsunuz? | Nereye? |
|---|---|
| Yeni **iştirak** | `companies[]` dizisine kayıt + `sirketler/` altına mevcut bir kabuğu kopyalayıp slug/başlık değiştirin (10 satır). Footer, ana sayfa, sinerji diyagramı ve genel sayfa otomatik güncellenir. |
| **Kurumsal gösterge** (ülke, proje sayısı, üretim alanı, deneyim) | `stats[]` içinde `value: null` → gerçek sayı |
| **Proje** | `projects[]` — dosyadaki örnek şablona göre; `draft:true` ile TASLAK rozetiyle yayınlanır |
| **Haber** | `news[]` |
| **Kilometre taşı** (Tarihçe) | `timeline[]` |
| **Yönetici** | `leaders[]` |
| **Açık pozisyon** | `jobs[]` |
| **Ofis adres/telefon** | `offices[]` içindeki `address`, `phone`, `email` |
| **İletişim e-posta/telefon** | `config.contact` |
| **Sosyal medya** | `config.social` (boş bırakılan gizlenir) |
| **İştirakin bağımsız sitesi** | `companies[].website` |
| **Sürdürülebilirlik ölçülebilir hedef** | `values[].metric` |

Tüm metin alanları `{ tr: "...", en: "..." }` biçiminde çift dillidir.

## Yayına almadan önce yapılacaklar

1. **Alan adı**: `config.siteUrl` (data.js), `sitemap.xml`, `robots.txt` ve
   sayfa başlıklarındaki `https://omargroup.vercel.app` adreslerini gerçek alan adıyla değiştirin.
2. **Form altyapısı**: `config.formEndpoint` alanına Formspree veya kendi API uç
   noktanızı girin (JSON POST alır). Boşken formlar kibar bir bilgilendirme gösterir.
   Formlarda bal küpü (honeypot) alanı ve KVKK açık rıza kutusu hazırdır.
3. **Analitik**: `config.analyticsId` (GA4). Yalnızca çerez onayı sonrası yüklenir;
   Search Console doğrulaması için ilgili meta etiketi `index.html`'e eklenebilir.
4. **Logo**: `assets/img/logo.svg` geçici kurumsal dizgidir; resmi OMAR GROUP logosu
   temin edildiğinde aynı adla değiştirin (header/footer işareti `main.js` içindeki
   `markSvg()` fonksiyonundan üretilir — gerekirse orayı da güncelleyin).
5. **Görseller**: Sektör atmosferleri şu anda özgün, hafif SVG/CSS dokularıdır
   (stok görsel kullanılmamıştır). Gerçek üretim/mimari fotoğraflar geldiğinde
   `assets/img/` altına ekleyip `style.css` içindeki `.atm--*` sınıflarında
   `background-image` olarak tanımlayın (WebP/AVIF önerilir).
6. **Yasal metinler**: KVKK seti yapısal TASLAKTIR; köşeli parantezli alanlar
   (unvan, adres, MERSİS, e-posta) doldurulup hukuk onayı alınmadan
   TASLAK rozetleri kaldırılmamalıdır.

## Yerelde önizleme

Mutlak yollar (`/assets/...`) ve uzantısız bağlantılar kullanıldığı için bir statik
sunucuyla açın:

```bash
npx serve .        # cleanUrls varsayılan olarak açık
```

## Teknik özellikler

- Framework'süz, build'siz; ~40 KB CSS + ~40 KB JS (sıkıştırmasız), tek font ailesi çifti
- Tam responsive, mobile-first; mobilde animasyonlar sadeleştirilir
- `prefers-reduced-motion` desteği
- TR/EN dil değişimi (localStorage, `?lang=en` ile de tetiklenir)
- SEO: sayfa başına özel title/description, Open Graph, `Organization`,
  `BreadcrumbList` ve haber detayında `NewsArticle` JSON-LD şemaları, sitemap, robots
- Erişilebilirlik: skip-link, klavye navigasyonu, odak halkaları, ARIA etiketleri,
  yüksek kontrastlı renk paleti
- KVKK uyumlu çerez yönetimi: zorunlu/analitik ayrımı, açık rıza olmadan analitik
  yüklenmez, footer'dan tercih değiştirme
- Vercel: `cleanUrls`, güvenlik başlıkları, `404.html`
