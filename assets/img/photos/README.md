# Fotoğraflar

Sinematik marka fotoğraflarını bu klasöre koyun; build otomatik algılar (JSON düzenlemek gerekmez).

| Dosya adı | Kullanıldığı yer |
| --- | --- |
| `hero-1` … `hero-4` | Ana sayfa hero rotasyonu (hero-1 ilk görünen karedir) |
| `omar-ahsap`, `odak-global`, `omar-elektrik`, `omar-ajans`, `art-kimya`, `omar-tradeco`, `omart-design` | İştirak paneli + iştirak detay hero'su |
| `project-<proje-id>` | Proje kartı + proje detay medya bandı |
| `group` | Hakkımızda sayfası medya bandı |

- Uzantılar: `.avif`, `.webp`, `.jpg`, `.jpeg`, `.png` (aynı adla birden çok format → `<picture>` ile en verimlisi sunulur).
- Önerilen: 16:9 yatay, uzun kenar 1920–2400 px, WebP kalite ~80, insansız/sinematik kareler.
- Fotoğraf yoksa ilgili alan programatik SVG sahnesiyle üretilir; site fotoğrafsız da tam çalışır.
