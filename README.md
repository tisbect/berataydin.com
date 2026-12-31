<div id="top" align="center">

<a href="https://berataydin.com">
  <img src="public/assets/brand/social-preview.png" alt="Berat Aydın — berataydin.com" width="100%" />
</a>

<br />
<br />

# berataydin.com

**Berat Aydın — Kişisel Yazılım Geliştirici Portfolyosu · Personal Software Developer Portfolio · Persönliches Softwareentwickler-Portfolio**

<p>
  <a href="#tr-turkce"><img src="https://img.shields.io/badge/TR-T%C3%BCrk%C3%A7e-c7eafb?style=for-the-badge&labelColor=101216" alt="TR Türkçe" /></a>
  <a href="#en-english"><img src="https://img.shields.io/badge/EN-English-c7eafb?style=for-the-badge&labelColor=101216" alt="EN English" /></a>
  <a href="#de-deutsch"><img src="https://img.shields.io/badge/DE-Deutsch-c7eafb?style=for-the-badge&labelColor=101216" alt="DE Deutsch" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-API-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/i18n-TR%20%7C%20EN%20%7C%20DE-a9d8ee?style=flat-square&labelColor=101216" alt="TR EN DE" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-c7eafb?style=flat-square&labelColor=101216" alt="MIT License" /></a>
</p>

<p>
  <a href="https://berataydin.com"><strong>berataydin.com</strong></a> ·
  <a href="https://github.com/tisbect">GitHub</a> ·
  <a href="https://www.linkedin.com/in/tisbect/">LinkedIn</a> ·
  <a href="https://x.com/tisbect">X</a> ·
  <a href="mailto:hello@berataydin.com">hello@berataydin.com</a>
</p>

</div>

---

<a id="tr-turkce"></a>

## TR · Türkçe

**berataydin.com**, modern web mühendisliği (Frontend & Backend), yapay zeka entegrasyonları ve mobil geliştirme odağında geliştirdiğim, üç dilli (`TR` / `EN` / `DE`), yüksek performanslı ve SEO uyumlu kişisel yazılım geliştirici portfolyomdur.

### Öne Çıkan Özellikler

- **Üç Dilli Mimari & Kanonik SEO URL'leri:** Türkçe, İngilizce ve Almanca dillerinin tamamında ASCII/tireli sayfa ve blog makalesi URL'leri, otomatik dil algılama (`proxy.ts`) ve `308` kanonik yönlendirme.
- **Canlı GitHub API Entegrasyonu:** `/api/github-stats` uç noktası üzerinden repoların yıldız (`stars`), `forks` ve en çok kullanılan programlama dili bilgisi resmi GitHub dil renkleriyle 30 dakika sunucu önbelleğiyle canlı çekilir.
- **Aktif İletişim Formu & Blog Bülteni:** Spam korumalı (honeypot + rate-limit) `/api/contact` ve `/api/newsletter` API rotaları üzerinden doğrudan e-posta teslimatı ve yeni blog yazısı aboneliği.
- **Çift Tema & Kış Kar Modu:** Sistem ayarını algılayan Karanlık / Aydınlık tema desteği ve üst menüden tek tıkla açılıp kapatılabilen hafif `<canvas>` kar efekti.
- **Çift Modlu 404 Sayfası:** Gerçek `HTTP 404` statüsü döndüren, kar modu açıkken interaktif kar topu sayacı sunan, kapalıyken sade kurumsal tasarıma geçen üç dilli 404 deneyimi.
- **Tam SEO & Performans Optimizasyonu:** Dinamik `sitemap.xml`, `robots.txt`, `hreflang`, `canonical`, `JSON-LD (Person + WebSite)`, özel `1200×630` OpenGraph/Twitter kartı, kendi sunucusundan sunulan `Inter` & `JetBrains Mono` fontları ve AVIF/WebP desteği.

### Çok Dilli URL Yapısı

| Bölüm | Türkçe (`tr`) | İngilizce (`en`) | Almanca (`de`) |
| :--- | :--- | :--- | :--- |
| **Ana Sayfa** | `/tr` | `/en` | `/de` |
| **Hakkımda** | `/tr/hakkimda` | `/en/about` | `/de/uber-mich` |
| **Projeler** | `/tr/projeler` | `/en/projects` | `/de/projekte` |
| **Blog** | `/tr/blog` | `/en/blog` | `/de/blog` |
| **İletişim** | `/tr/iletisim` | `/en/contact` | `/de/kontakt` |
| **Örnek Makale** | `/tr/blog/nextjs-app-router-projelerinde-bilesen-ve-onbellek-sinirlarini-kurmak` | `/en/blog/structuring-component-and-cache-boundaries-in-nextjs-app-router` | `/de/blog/komponenten-und-cache-grenzen-im-nextjs-app-router-sauber-ziehen` |

### Proje Klasör Yapısı

```text
berataydin.com/
├── app/
│   ├── [locale]/[[...slug]]/   # TR / EN / DE dinamik sayfa & blog makale rotaları
│   ├── api/                    # contact, newsletter, github-stats API uç noktaları
│   ├── layout.tsx              # Fontlar, SEO meta etiketleri, JSON-LD & global katman
│   ├── manifest.ts             # Web App Manifest (PWA meta verisi)
│   ├── not-found.tsx           # Çift modlu 404 sınırı
│   ├── robots.ts & sitemap.ts  # Dinamik SEO tarama & site haritası
│   └── globals.css & pages.css # Tasarım sistemi stilleri
├── components/
│   ├── brand/                  # BA logo ve X marka ikon bileşenleri
│   ├── effects/                # Hafif açılır-kapanır canvas kar efekti
│   ├── layout/                 # Header, Footer ve ortak PageShell çerçevesi
│   └── pages/                  # Ana Sayfa, Hakkımda, Projeler, Blog, Makale Detay, İletişim ve 404
├── content/
│   └── home-template.json      # Ana sayfa hero şablon verisi
├── lib/
│   ├── data/                   # Çok dilli portfolyo ve blog içerik modülleri
│   ├── hooks/                  # Canlı GitHub API önbellek hook'u
│   ├── hero-icons.ts           # Hero bölümü satır içi SVG ikon eşleştiricisi
│   └── routes.ts               # Kanonik TR/EN/DE SEO URL haritası
└── public/assets/
    ├── brand/                  # BA logo varyantları, favicon ve sosyal medya önizleme görseli
    ├── logos/                  # Şeffaf kurum & üniversite SVG logoları
    └── textures/               # Arka plan dokuları
```

### Kurulum ve Çalıştırma

```bash
git clone https://github.com/tisbect/berataydin.com.git
cd berataydin.com
npm install
cp .env.example .env.local
npm run dev
```

Canlı (`production`) derleme ve kalite kontrolleri:

```bash
npm run lint
npm run build
npm run start
```

> **Not:** GitHub API (`stars`, `forks`, ana dil) ek bir anahtar olmadan otomatik çalışır. Canlı ortamda `NEXT_PUBLIC_SITE_URL=https://berataydin.com` ve isteğe bağlı olarak `RESEND_API_KEY` / `GITHUB_TOKEN` tanımlanabilir (bkz. `.env.example`).

### Lisans

Bu projenin kaynak kodu [MIT Lisansı](LICENSE) altında paylaşılmıştır. Kişisel biyografi metinleri, blog yazıları, **BA** marka kimliği/logoları ve `public/assets/logos/` altındaki kurum logoları bu lisans kapsamı dışındadır ve izinsiz kopyalanamaz.

<p align="right"><a href="#top">↑ Dil seçimine dön</a></p>

---

<a id="en-english"></a>

## EN · English

**berataydin.com** is my trilingual (`TR` / `EN` / `DE`), high-performance, SEO-optimized personal software developer portfolio focused on modern frontend & backend web engineering, applied AI integrations, and mobile development.

### Key Highlights

- **Trilingual Architecture & Canonical SEO URLs:** Localized ASCII hyphenated routes for every page and blog article across Turkish, English, and German, with automatic language detection (`proxy.ts`) and `308` canonical redirects.
- **Live GitHub API Integration:** `/api/github-stats` syncs live stars, forks, and primary repository languages (mapped to official GitHub Linguist colors) with 30-minute server-side revalidation caching.
- **Active Contact Form & Blog Newsletter:** Spam-protected (honeypot + IP rate-limiting) `/api/contact` and `/api/newsletter` route handlers for direct inbox delivery and new-article subscriptions.
- **Dual Theme & Toggleable Snow Mode:** System-aware Dark / Light mode plus a lightweight, toggleable `<canvas>` snowfall overlay that pauses in background tabs and respects `prefers-reduced-motion`.
- **Dual-Mode 404 Page:** Serves a true `HTTP 404` status across all invalid paths, switching seamlessly between an interactive snowball 404 when Snow Mode is active and a clean architectural 404 when disabled.
- **Full Technical SEO & Performance:** Dynamic `sitemap.xml`, `robots.txt`, `hreflang` alternates, `JSON-LD (Person + WebSite)` schema, custom `1200×630` OpenGraph/Twitter social card, self-hosted `Inter` & `JetBrains Mono` fonts, and AVIF/WebP image formats.

### Localized Route Map

| Section | Turkish (`tr`) | English (`en`) | German (`de`) |
| :--- | :--- | :--- | :--- |
| **Home** | `/tr` | `/en` | `/de` |
| **About** | `/tr/hakkimda` | `/en/about` | `/de/uber-mich` |
| **Projects** | `/tr/projeler` | `/en/projects` | `/de/projekte` |
| **Blog** | `/tr/blog` | `/en/blog` | `/de/blog` |
| **Contact** | `/tr/iletisim` | `/en/contact` | `/de/kontakt` |

### Local Development

```bash
git clone https://github.com/tisbect/berataydin.com.git
cd berataydin.com
npm install
cp .env.example .env.local
npm run dev
```

Production verification:

```bash
npm run lint
npm run build
npm run start
```

> **Environment Variables:** Live GitHub stats work out of the box without a key. For production deployment, set `NEXT_PUBLIC_SITE_URL=https://berataydin.com` and optionally configure `RESEND_API_KEY` and `GITHUB_TOKEN` (see `.env.example`).

### License

The source code of this project is licensed under the [MIT License](LICENSE). Personal biography copy, blog articles, the **BA** brand assets, and third-party organization logos under `public/assets/logos/` are excluded from this license and may not be reused as personal identity.

<p align="right"><a href="#top">↑ Back to language selector</a></p>

---

<a id="de-deutsch"></a>

## DE · Deutsch

**berataydin.com** ist mein dreisprachiges (`TR` / `EN` / `DE`), performantes und SEO-optimiertes persönliches Softwareentwickler-Portfolio mit Fokus auf moderne Frontend- & Backend-Webentwicklung, praxisnahe KI-Integrationen und mobile Entwicklung.

### Zentrale Funktionen

- **Dreisprachige Architektur & kanonische SEO-URLs:** Lokalisierte ASCII-Routen mit Bindestrichen für alle Seiten und Fachartikel auf Türkisch, Englisch und Deutsch, inklusive automatischer Spracherkennung (`proxy.ts`) und `308`-Weiterleitungen.
- **Live-GitHub-API-Integration:** `/api/github-stats` lädt Sterne (`Stars`), `Forks` und die meistgenutzte Programmiersprache (inkl. offizieller GitHub-Sprachfarben) mit 30-minütigem serverseitigem Caching.
- **Aktives Kontaktformular & Blog-Newsletter:** Spamgeschützte API-Routen (`/api/contact`, `/api/newsletter`) mit Honeypot und Rate-Limiting für direkte Nachrichten und Benachrichtigungen bei neuen Artikeln.
- **Dark/Light-Theme & optionaler Schneemodus:** Systemgesteuerter Hell-/Dunkelmodus sowie ein schlankes, jederzeit umschaltbares `<canvas>`-Schneefall-Overlay mit `prefers-reduced-motion`-Unterstützung.
- **Zweistufige 404-Seite:** Liefert echten `HTTP 404`-Status für ungültige URLs und wechselt nahtlos zwischen interaktivem Schneeball-Design (bei aktivem Schneemodus) und minimalistischem Standard-Design.
- **Technisches SEO & Performance:** Dynamische `sitemap.xml`, `robots.txt`, `hreflang`-Verweise, `JSON-LD (Person + WebSite)`, eigene `1200×630` OpenGraph-/Twitter-Vorschaugrafik, lokal eingebundene `Inter`- & `JetBrains Mono`-Schriften sowie AVIF/WebP-Optimierung.

### Lokalisierte URL-Struktur

| Bereich | Türkisch (`tr`) | Englisch (`en`) | Deutsch (`de`) |
| :--- | :--- | :--- | :--- |
| **Startseite** | `/tr` | `/en` | `/de` |
| **Über mich** | `/tr/hakkimda` | `/en/about` | `/de/uber-mich` |
| **Projekte** | `/tr/projeler` | `/en/projects` | `/de/projekte` |
| **Blog** | `/tr/blog` | `/en/blog` | `/de/blog` |
| **Kontakt** | `/tr/iletisim` | `/en/contact` | `/de/kontakt` |

### Lokale Installation

```bash
git clone https://github.com/tisbect/berataydin.com.git
cd berataydin.com
npm install
cp .env.example .env.local
npm run dev
```

Produktions-Build prüfen:

```bash
npm run lint
npm run build
npm run start
```

> **Hinweis:** Die GitHub-Statistiken funktionieren standardmäßig ohne API-Schlüssel. Für den Produktivbetrieb empfiehlt sich `NEXT_PUBLIC_SITE_URL=https://berataydin.com` sowie optional `RESEND_API_KEY` und `GITHUB_TOKEN` (siehe `.env.example`).

### Lizenz

Der Quellcode dieses Projekts steht unter der [MIT-Lizenz](LICENSE). Persönliche Texte, Blogartikel, die **BA**-Markengrafiken sowie Organisationslogos unter `public/assets/logos/` sind von dieser Lizenz ausgenommen.

<p align="right"><a href="#top">↑ Zur Sprachauswahl</a></p>