# İçerik Yönetim Rehberi

Sitenin tüm içeriği bu klasördeki JSON dosyalarındadır. Her metin alanı iki dillidir:

```json
{ "tr": "Türkçe metin", "en": "English text" }
```

Bir dosyayı düzenledikten sonra `node scripts/build.mjs` çalıştırın (veya yayın platformunuz her push'ta otomatik derler).

## Sık Yapılan İşlemler

### Yeni iştirak (grup şirketi) eklemek — `companies.json`

`items` dizisine yeni bir kayıt ekleyin; mevcut bir kaydı kopyalayıp düzenlemek en kolayıdır.

| Alan | Açıklama |
|---|---|
| `id` | Benzersiz kimlik (küçük harf, tire): `omar-yeni` |
| `order` | Listeleme sırası |
| `active` | `false` yapılırsa site genelinde gizlenir |
| `slug` | URL: `{tr, en}` |
| `sectorId` | `sectors.json` içindeki bir sektör `id`'si |
| `accent` | Şirkete özgü vurgu rengi (hex). Koyu zeminde okunaklı, pastel-toprak tonları önerilir |
| `artStyle` | Sanat stili: `wood`, `homechem`, `energy`, `creative`, `chem`, `trade`, `architecture`, `group` |
| `capabilities` | Uzmanlık maddeleri listesi |
| `website/email/phone` | Boş bırakılırsa "bilgi eklenecek" durumu gösterilir |

Detay sayfası, menüler, ana sayfa paneli, sinerji diyagramı, footer ve sitemap **otomatik** güncellenir.

### Proje yayınlamak — `projects.json`

Şablon kayıt (`draft: true`) hazırdır. Gerçek proje bilgilerini girin ve `draft: false` yapın. `company` ve `sector` alanları ilgili `id`'lerle eşleşmelidir. Projeler sayfasındaki sektör/şirket/ülke filtreleri yayınlanan kayıtlardan otomatik oluşur.

### Haber yayınlamak — `news.json`

Aynı taslak mantığı geçerlidir. `date` alanı `YYYY-AA-GG` biçimindedir; liste tarihe göre sıralanır. Haber detayında paragraf ayrımı için metinde boş satır (`\n\n`) kullanın.

### Göstergeleri güncellemek — `stats.json`

`value: null` → sitede zarif bir "veri bekleniyor" durumu gösterilir. Sayı girildiğinde kaydırma ile tetiklenen animasyonlu sayaç devreye girer. **Doğrulanmamış sayı girmeyin.**

### Ofis eklemek — `locations.json`

`lat/lon` harita işareti için kullanılır. `labelAnchor` (`start`/`end`) ve `labelDy` etiketin işarete göre konumunu ayarlar (yakın şehirlerde çakışmayı önlemek için). Adres/telefon boş bırakılırsa "bilgi eklenecek" gösterilir.

### Tarihçe — `milestones.json`

Yıl ve olay doğrulandıkça kayıt ekleyin, `draft: false` yapın; zaman çizelgesi otomatik oluşur.

### Yasal metinler — `legal/legal.json`

Metinler **taslaktır** ve sayfalarda taslak uyarısıyla yayınlanır. Hukuk onayından sonra `[ŞİRKET UNVANI]`, `[ADRES]` alanlarını doldurup ilgili dokümanın `draft` değerini `false` yapın (uyarı kalkar).

## Fotoğraflar (sinematik görsel katmanı)

Site fotoğrafsız da çalışır: her alan, sektöre özgü sinematik SVG sahnesiyle üretilir.
Gerçek/sinematik fotoğraflar hazır olduğunda tek yapmanız gereken dosyayı
`assets/img/photos/` klasörüne doğru adla koymaktır — build otomatik algılar,
JSON düzenlemek gerekmez:

| Dosya adı                     | Kullanıldığı yer                                   |
| ----------------------------- | -------------------------------------------------- |
| `hero-1` … `hero-4`           | Ana sayfa hero rotasyonu (1. kare ilk görünendir)  |
| `omar-ahsap`, `odak-global`, `omar-elektrik`, `omar-ajans`, `art-kimya`, `omar-tradeco`, `omart-design` | İlgili iştirakin ana sayfa paneli + detay hero'su |
| `project-<proje-id>`          | Proje kartı + proje detay sayfası medya bandı      |
| `group`                       | Hakkımızda sayfası medya bandı                     |

- Desteklenen uzantılar: `.avif`, `.webp`, `.jpg`, `.jpeg`, `.png`.
- Aynı adla birden çok format koyarsanız (`omar-ahsap.avif` + `omar-ahsap.webp` + `omar-ahsap.jpg`) tarayıcıya en verimli olan sunulur (`<picture>`).
- Önerilen boyut: yatay 16:9, uzun kenar 1920–2400 px, WebP kalite ~80.
- Fotoğraflar koyu zeminle harmanlanır (üzerine degrade gölge biner); koyu, sinematik, insansız kareler en iyi sonucu verir.

## Kurallar

- Doğrulanmamış istatistik, sertifika, müşteri veya ülke bilgisi **girmeyin** — sistem eksik alanlar için tasarlanmış "hazırlanıyor" durumlarına sahiptir; boş bırakmak sahte veriden her zaman iyidir.
- `id` ve `slug` değerlerini yayın sonrası değiştirmeyin (URL'ler kırılır).
- Görselleri `assets/img/` altına ekleyin; büyük fotoğrafları eklemeden önce WebP/AVIF'e dönüştürüp uzun kenarı ≤ 2000 px tutun.
