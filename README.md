# Teknoloji Haberleri

Yapay zekâ, mobil, yazılım, donanım ve oyun dünyasından güncel gelişmeleri sade bir dille sunan haber sitesi. HTML, CSS ve JavaScript ile, herhangi bir kütüphane ya da framework kullanılmadan geliştirildi.

**Canlı site:** https://kaanata-dev.github.io/teknoloji-haberleri/

![Teknoloji Haberleri ana sayfası](docs/ekran-goruntusu.webp)

## Özellikler

- **Manşet ve haber listesi:** Haberler bir JSON dosyasından okunur, en yeniden en eskiye sıralanır ve kartlar JavaScript ile oluşturulur.
- **Kategori filtresi:** Yapay Zekâ, Mobil, Yazılım, Donanım ve Oyun kategorilerine göre süzme.
- **Canlı arama:** Yazarken başlık ve özette arama yapılır; Türkçe büyük/küçük harf (I/ı, İ/i) ve şapkalı harf (â, î, û) farkları yok sayılır.
- **Haber detay sayfası:** Adresteki `?id=` değerine göre doğru haber gösterilir; okuma süresi hesaplanır, sekme başlığı ve meta açıklama habere göre güncellenir.
- **Benzer haberler:** Önce aynı kategoriden, eksik kalırsa en yeni diğer haberlerden üç öneri.
- **Paylaş düğmesi:** Cihazın paylaşım penceresi (Web Share API); desteklenmeyen tarayıcılarda bağlantıyı panoya kopyalama.
- **Yükleniyor, hata ve "bulunamadı" durumları:** Bağlantı hatasında "Tekrar dene" düğmesi.
- **Mobil uyumlu tasarım:** 320px'ten geniş ekranlara kadar tüm boyutlarda çalışır.

## Kullanılan teknolojiler

- HTML5 (anlamsal etiketler: `header`, `main`, `article`, `section`, `time`, `footer`)
- CSS3 (değişkenler, Flexbox, Grid, `clamp()`, `aspect-ratio`, `:focus-visible`, `:focus-within`)
- JavaScript (ES modülleri, `fetch`, `async/await`, `Intl.DateTimeFormat`, `URLSearchParams`)

## Teknik detaylar

**Erişilebilirlik**

- "İçeriğe atla" bağlantısı, yalnızca klavyeyle gezinirken görünen odak çerçeveleri
- `aria-pressed` ile işaretlenen filtre düğmeleri, `aria-current` ile işaretlenen menü bağlantısı
- `aria-live` ile ekran okuyuculara duyurulan durum mesajları
- Kartların tamamı tıklanabilir, ama HTML'de tek bir bağlantı var (genişletilmiş link tekniği)
- Animasyonları kapatmış kullanıcılar için `prefers-reduced-motion` desteği

**Performans**

- Manşet görseli `fetchpriority="high"` ile öncelikli, diğer görseller `loading="lazy"` ile gerektiğinde yükleniyor
- Görsellerde `width` ve `height` değerleri ve JavaScript içeriği gelmeden ayrılan alan sayesinde sayfa yüklenirken kayma yok
- WebP biçiminde sıkıştırılmış görseller

**Kod düzeni**

- CSS, genelden özele dosyalara ayrıldı: `base` → `layout` → `components` → sayfa stilleri
- BEM adlandırma (`news-card__title`, `status--error`)
- JavaScript modüllere ayrıldı; ortak fonksiyonlar (`getNews`, `createCard`, `formatDate`) iki sayfada da kullanılıyor
- JavaScript kapalıyken menü açık kalıyor (aşamalı iyileştirme)
- Conventional Commits ile commit mesajları, her özellik için ayrı dal ve Pull Request

## Lighthouse sonuçları

| Sayfa                 | Performans | Erişilebilirlik | En İyi Uygulamalar | SEO |
| --------------------- | ---------- | --------------- | ------------------ | --- |
| Ana sayfa (masaüstü)  | 100        | 100             | 100                | 100 |
| Ana sayfa (mobil)     | 94         | 100             | 100                | 100 |
| Haber sayfası (mobil) | 99         | 100             | 100                | 100 |

## Proje yapısı

```
teknoloji-haberleri/
├── index.html          Ana sayfa
├── haber.html          Haber detay sayfası
├── hakkimizda.html     Hakkımızda sayfası
├── css/
│   ├── base.css        Değişkenler, sıfırlama, tipografi, erişilebilirlik
│   ├── layout.css      Container, header, menü, footer
│   ├── components.css  Haber kartı, ızgara, durum mesajları
│   ├── home.css        Manşet, arama, filtreler
│   └── article.css     Haber ve hakkımızda sayfalarının metin düzeni
├── js/
│   ├── main.js         Mobil menü (tüm sayfalar)
│   ├── news.js         Haber verilerini okuma
│   ├── ui.js           Haber kartı ve tarih biçimi
│   ├── home.js         Ana sayfa: liste, filtre, arama
│   └── article.js      Haber sayfası
├── data/news.json      Haber verileri
└── images/             Haber görselleri
```

## Yerelde çalıştırma

Haberler `fetch` ile okunduğu için sayfalar dosya olarak açıldığında (`file://`) çalışmaz, bir yerel sunucu gerekir:

1. Depoyu klonlayın: `git clone https://github.com/KaanAta-Dev/teknoloji-haberleri.git`
2. Klasörü VS Code'da açın.
3. `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçin.

## Notlar

- Haberler kaynaklardan derlenmiş örnek içeriklerdir. Her haberin sonunda kaynağı belirtilmiştir.
- Haber görselleri temsilidir ve yapay zekâ ile üretilmiştir.

## Geliştirici

**Kaan Ata**: [Portfolyo](https://kaanata-dev.github.io/portfolyo/) · [GitHub](https://github.com/KaanAta-Dev)
