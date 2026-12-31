import type { Locale } from "@/lib/data/portfolio";
import { toSeoSlug } from "@/lib/routes";

export type BlogGroup = "web" | "ai" | "mobile";

export type BlogSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  points?: string[];
  code?: {
    filename?: string;
    snippet: string;
  };
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
};

export type BlogPost = {
  id: string;
  slug: string;
  group: BlogGroup;
  visual: "architecture" | "next" | "craft";
  publishedIso: string;
  coverImage?: string;
  coverAlt?: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  visualLabel: string;
};

type LocalizedBlogRecord = {
  id: string;
  group: BlogGroup;
  visual: "architecture" | "next" | "craft";
  publishedIso: string;
  coverImage?: string;
  copy: Record<
    Locale,
    {
      category: string;
      date: string;
      readTime: string;
      title: string;
      excerpt: string;
      intro: string;
      coverAlt?: string;
      sections: BlogSection[];
      visualLabel: string;
    }
  >;
};

const blogPostRecords: LocalizedBlogRecord[] = [
  {
    id: "nextjs-app-router-architecture",
    group: "web",
    visual: "next",
    publishedIso: "2027-01-01",
    copy: {
      tr: {
        category: "WEB GELİŞTİRME",
        date: "1 Ocak 2027",
        readTime: "6 dk okuma",
        title:
          "Next.js App Router projelerinde bileşen ve önbellek sınırlarını kurmak",
        excerpt:
          "Server ve Client Component ayrımını doğru noktada çizmek hem istemci JavaScript yükünü azaltıyor hem sayfa geçişlerini hızlandırıyor.",
        intro:
          "Modern bir Next.js uygulamasında gerçek performans kazancı çoğu zaman karmaşık optimizasyonlardan değil, sunucu ve istemci bileşenleri arasındaki sınırı baştan net çizmekten geliyor.",
        sections: [
          {
            id: "sunucu-ve-istemci-siniri",
            heading: "Sunucu ve istemci sınırını yaprak bileşenlerde tutmak",
            paragraphs: [
              "App Router ile çalışırken yapılan en yaygın hatalardan biri, tek bir filtre butonu veya form alanı için tüm sayfa ağacını istemci bileşenine dönüştürmektir. Etkileşim gerektirmeyen içerik bölümlerini Server Component olarak bırakmak, tarayıcıya indirilen JavaScript paketini doğrudan küçültür.",
              "Yalnızca arama kutusu, açılır menü, tema anahtarı veya form durumu taşıyan yaprak bileşenleri istemci tarafına açtığımızda, sayfanın ana gövdesi sıfır istemci maliyetiyle HTML olarak anında kullanıcıya ulaşır.",
            ],
            code: {
              filename: "app/[locale]/[[...slug]]/page.tsx",
              snippet: `// Server Component — istemciye gereksiz JS taşımaz
export default async function LocalizedPage({ params }) {
  const { locale } = await params;
  return <PageShell page="about" locale={locale} />;
}`,
            },
          },
          {
            id: "onbellek-ve-cok-dilli-mimari",
            heading: "Önbellek stratejileri ve çok dilli rota düzeni",
            paragraphs: [
              "Çok dilli içerik ve önbellek politikalarını rota düzeyinde tanımladığımızda hem ilk yükleme hızı iyileşir hem de kullanıcı sayfalar arasında gezinirken tarayıcı belleği gereksiz yere şişmez.",
              "İçeriği sabit kalan sayfaları derleme aşamasında statik olarak üretip, yalnızca harici servislerden (örneğin GitHub API istatistikleri) beslenen uç noktaları kontrollü yeniden doğrulama süresiyle önbelleğe almak hız ile güncellik arasında ideal dengeyi kurar.",
            ],
            points: [
              "Statik sayfa ve makaleler derleme anında HTML olarak önceden üretilir.",
              "Harici API yanıtları 30 dakikalık sunucu önbelleği ve stale while revalidate başlığıyla korunur.",
              "Statik görseller ve logolar uzun süreli CDN önbellek başlıklarıyla tekrar indirilmeden sunulur.",
            ],
          },
          {
            id: "font-ve-varlik-optimizasyonu",
            heading: "Font yükleme, görsel biçimleri ve ilk boyama hızı",
            paragraphs: [
              "İlk ekran boyama süresini (LCP) belirleyen en kritik etkenler arasında harici font istekleri ve optimize edilmemiş arka plan görselleri yer alır. Fontları kendi sunucumuzdan WOFF2 alt kümesiyle ve swap stratejisiyle sunmak görünmez metin gecikmesini ortadan kaldırır.",
              "Görsellerde AVIF ve WebP desteğini aktif tutup kurum logolarını şeffaf SVG olarak sunmak, hem yüksek çözünürlüklü ekranlarda keskin görünüm sağlar hem de toplam aktarım boyutunu kilobayt seviyesinde tutar.",
            ],
          },
          {
            id: "uygulama-notlari",
            heading: "Gerçek projede öne çıkan kazanımlar",
            paragraphs: [
              "Kendi portfolyom berataydin.com'u kurgularken bu ilkelerin tamamını baştan uyguladım: gereksiz üçüncü parti bağımlılıklardan arındırılmış bir paket yapısı, net klasör mimarisi, tip güvenli veri modülleri ve öngörülebilir rota önbelleklemesi.",
              "Sonuç olarak üç dilde onlarca sayfa saniyenin altında derleniyor, tarayıcı tarafında yalnızca gerçekten gerekli olan etkileşim kodu çalışıyor ve site ileride büyüse bile bakım maliyeti düşük kalıyor.",
            ],
          },
        ],
        visualLabel: "Next.js sunucu ve istemci bileşen akışını gösteren şema",
      },
      en: {
        category: "WEB DEVELOPMENT",
        date: "Jan 1, 2027",
        readTime: "6 min read",
        title:
          "Structuring component and cache boundaries in Next.js App Router",
        excerpt:
          "Drawing the line between Server and Client Components in the right place cuts client JavaScript weight and keeps navigation instant.",
        intro:
          "In modern Next.js applications, meaningful speed rarely comes from micro optimizations. It starts with clean boundaries between server rendered markup and interactive client leaves.",
        sections: [
          {
            id: "server-client-boundary",
            heading: "Pushing client boundaries down to interactive leaves",
            paragraphs: [
              "One of the most common App Router pitfalls is marking an entire page tree as a client component just to support a single filter or form control. Keeping non interactive sections as Server Components directly shrinks the JavaScript bundle shipped to the browser.",
              "When only interactive leaves such as search inputs, dropdown menus, theme toggles, and forms opt into client state, the core content renders immediately as lean HTML without unnecessary hydration overhead.",
            ],
            code: {
              filename: "app/[locale]/[[...slug]]/page.tsx",
              snippet: `// Server Component — ships zero unnecessary client JS
export default async function LocalizedPage({ params }) {
  const { locale } = await params;
  return <PageShell page="about" locale={locale} />;
}`,
            },
          },
          {
            id: "caching-and-localized-routes",
            heading: "Caching strategies and multilingual route structure",
            paragraphs: [
              "Defining multilingual content and cache headers at the route level improves first load latency while preventing browser memory and HTTP caches from growing unchecked during navigation.",
              "Prerendering stable pages at build time while giving external endpoints such as GitHub repository stats an explicit server revalidation window strikes the cleanest balance between freshness and speed.",
            ],
            points: [
              "Static pages and articles are prerendered into HTML at build time.",
              "External API responses use a 30 minute server cache with stale while revalidate headers.",
              "Brand assets and organization logos are served with long lived cache headers to avoid repeat downloads.",
            ],
          },
          {
            id: "fonts-and-assets",
            heading: "Font delivery, image formats, and first paint speed",
            paragraphs: [
              "Largest Contentful Paint (LCP) is heavily influenced by external font round trips and oversized background media. Self hosting WOFF2 font subsets with swap display eliminates invisible text flashes.",
              "Enabling AVIF and WebP formats alongside clean SVG icons keeps every element razor sharp on high DPI displays while holding total transfer size down to kilobytes.",
            ],
          },
          {
            id: "practical-takeaways",
            heading: "Practical takeaways from production",
            paragraphs: [
              "While building berataydin.com, applying these principles from day one resulted in a lean dependency tree, readable folder architecture, typed data modules, and predictable route caching.",
              "Every localized route compiles in seconds, only essential interactive code executes in the browser, and adding new pages or articles stays effortless as the project grows.",
            ],
          },
        ],
        visualLabel:
          "Diagram showing Next.js server and client component boundaries",
      },
      de: {
        category: "WEBENTWICKLUNG",
        date: "1. Januar 2027",
        readTime: "6 Min. Lesezeit",
        title:
          "Komponenten und Cache Grenzen im Next.js App Router sauber ziehen",
        excerpt:
          "Die gezielte Trennung von Server und Client Components reduziert das JavaScript Bundle spürbar und beschleunigt Seitenwechsel.",
        intro:
          "Hohe Performance in modernen Next.js Anwendungen entsteht selten durch späte Mikrooptimierungen, sondern durch klare Grenzen zwischen serverseitigem Rendering und interaktiven Client Komponenten.",
        sections: [
          {
            id: "server-client-trennung",
            heading: "Client Grenzen gezielt auf interaktive Elemente begrenzen",
            paragraphs: [
              "Ein häufiger Fehler im App Router besteht darin, wegen eines einzelnen Filters oder Formulars den gesamten Seitenbaum als Client Component zu markieren. Statische Bereiche als Server Components zu belassen, verkleinert das JavaScript Bundle unmittelbar.",
              "Wenn nur echte Bedienelemente wie Suche, Auswahlmenüs, Theme Umschalter oder Formulare im Browser laufen, erreicht der Hauptinhalt den Nutzer sofort als leichtgewichtiges HTML.",
            ],
            code: {
              filename: "app/[locale]/[[...slug]]/page.tsx",
              snippet: `// Server Component — kein unnötiges Client JS
export default async function LocalizedPage({ params }) {
  const { locale } = await params;
  return <PageShell page="about" locale={locale} />;
}`,
            },
          },
          {
            id: "caching-und-mehrsprachigkeit",
            heading: "Caching Strategien und mehrsprachige Routen",
            paragraphs: [
              "Wer mehrsprachige Inhalte und Cache Header direkt auf Routenebene definiert, verkürzt die erste Ladezeit und verhindert unnötiges Aufblähen des Browser Caches bei Seitenwechseln.",
              "Stabile Seiten bereits beim Build vorzurendern und externe Endpunkte wie GitHub Statistiken über ein festes Revalidierungsintervall abzusichern, verbindet Aktualität mit hoher Geschwindigkeit.",
            ],
            points: [
              "Statische Seiten und Fachartikel werden beim Build vollständig als HTML erzeugt.",
              "Externe API Antworten nutzen einen 30 Minuten Server Cache mit stale while revalidate.",
              "Markengrafiken und Logos werden mit langlebigen Cache Headern ohne wiederholte Downloads ausgeliefert.",
            ],
          },
          {
            id: "schriften-und-medien",
            heading: "Schriftarten, Bildformate und schnelles Rendering",
            paragraphs: [
              "Externe Font Anfragen und zu große Hintergrundgrafiken bremsen das erste Rendering oft am stärksten. Lokal eingebundene WOFF2 Schriften mit Swap Verhalten vermeiden unsichtbaren Text zuverlässig.",
              "Moderne Bildformate wie AVIF und WebP kombiniert mit sauberen SVG Logos sorgen auf hochauflösenden Displays für gestochen scharfe Darstellung bei minimalem Datenvolumen.",
            ],
          },
          {
            id: "praxis-erkenntnisse",
            heading: "Erkenntnisse aus der Praxis",
            paragraphs: [
              "Bei der Umsetzung von berataydin.com führten diese Prinzipien zu einer schlanken Paketliste, einer klaren Ordnerstruktur, typsicheren Datenmodulen und nachvollziehbarem Caching.",
              "Alle dreisprachigen Routen bauen in wenigen Sekunden, im Browser läuft ausschließlich notwendige Interaktionslogik und künftige Erweiterungen bleiben jederzeit gut wartbar.",
            ],
          },
        ],
        visualLabel:
          "Darstellung der Server und Client Component Grenzen in Next.js",
      },
    },
  },
  {
    id: "ai-ux-streaming-patterns",
    group: "ai",
    visual: "architecture",
    publishedIso: "2027-01-01",
    copy: {
      tr: {
        category: "YAPAY ZEKA & AI",
        date: "1 Ocak 2027",
        readTime: "6 dk okuma",
        title:
          "Web uygulamalarına LLM entegre ederken akıcı kullanıcı deneyimi tasarlamak",
        excerpt:
          "Streaming yanıtlar, yapılandırılmış JSON çıktıları ve açık hata durumları yapay zeka özelliklerini gerçek bir ürüne dönüştürüyor.",
        intro:
          "Bir web uygulamasına dil modeli API'si bağlamak birkaç dakika sürer; asıl mühendislik farkı yanıt gecikmesini, çıktı şemasını ve hata senaryolarını kullanıcıya hissettirmeden yönetebilmektedir.",
        sections: [
          {
            id: "streaming-yanit-akisi",
            heading: "Algılanan hızı streaming yanıtlarla iyileştirmek",
            paragraphs: [
              "Büyük dil modelleri uzun bir yanıtı tamamen üretirken birkaç saniye bekletebilir. Kullanıcıyı bu sürede boş bir yükleme animasyonuna bakmaya zorlamak yerine Python (FastAPI) veya Node.js API katmanı üzerinden token bazlı streaming yanıt döndürmek algılanan hızı kökten değiştirir.",
              "İlk anlamlı kelimelerin yarım saniyenin altında ekrana akmaya başlaması, toplam üretim süresi aynı kalsa bile arayüzün çok daha canlı ve tepkisel hissedilmesini sağlar.",
            ],
            code: {
              filename: "ai-stream-pipeline.ts",
              snippet: `const stream = new ReadableStream({
  async start(controller) {
    for await (const chunk of modelResponse) {
      controller.enqueue(encoder.encode(chunk.text));
    }
    controller.close();
  },
});`,
            },
          },
          {
            id: "sema-guvenligi",
            heading: "Yapılandırılmış çıktılar ve şema doğrulama",
            paragraphs: [
              "Gerçek bir üründe dil modelinden yalnızca serbest metin değil, arayüzün doğrudan işleyebileceği kartlar, özet maddeleri veya kaynak referansları beklenir. Model yanıtlarını kesin şemalarla doğrulamak beklenmedik biçim sapmalarının arayüzü bozmasını önler.",
              "Ayrıca modele tüm ham veriyi tek seferde göndermek yerine yalnızca soruyla ilgili bağlam parçalarını seçerek aktarmak hem yanıt kalitesini artırır hem de gecikme ve token maliyetini düşürür.",
            ],
            points: [
              "Her yapılandırılmış çıktı çalışma zamanında şema doğrulamasından geçer.",
              "Daraltılmış ve odaklı bağlam seçimi halüsinasyon riskini azaltır.",
              "İstek iptali (AbortController) ile kullanıcı yeni soru sorduğunda eski akış güvenle sonlandırılır.",
            ],
          },
          {
            id: "hata-ve-limit-yonetimi",
            heading: "Zaman aşımı, hız sınırı ve güvenli geri dönüşler",
            paragraphs: [
              "Harici yapay zeka servisleri zaman zaman yavaşlayabilir veya hız sınırına (rate limit) takılabilir. Bu durumlarda ham hata kodları göstermek yerine kullanıcıya ne olduğunu sade bir dille anlatan ve tek tıkla yeniden deneme imkanı sunan bir ara katman kurmak kritik önem taşır.",
              "Sunucu tarafında IP bazlı hız sınırlandırma ve girdi uzunluğu kontrolü uygulamak ise hem servis bütçesini hem de API kararlılığını korur.",
            ],
          },
          {
            id: "urun-butunlugu",
            heading: "Yapay zekayı ürünün doğal parçasına dönüştürmek",
            paragraphs: [
              "En başarılı yapay zeka özellikleri kullanıcıya gösterişli bir demo gibi değil, iş akışını sessizce hızlandıran güvenilir bir araç gibi hissettirir.",
              "Hızlı akan yanıtlar, öngörülebilir veri yapıları ve net hata geri dönüşleri bir araya geldiğinde dil modelleri uygulamanın doğal ve kalıcı bir katmanına dönüşür.",
            ],
          },
        ],
        visualLabel:
          "Web arayüzü, API katmanı ve LLM akışını gösteren mimari şema",
      },
      en: {
        category: "AI & LLMS",
        date: "Jan 1, 2027",
        readTime: "6 min read",
        title: "Designing responsive UX when integrating LLMs into web apps",
        excerpt:
          "Streaming responses, structured JSON outputs, and graceful fallbacks turn raw AI API calls into reliable product features.",
        intro:
          "Calling an LLM endpoint from a web app takes minutes. Turning it into a dependable user experience comes down to managing latency, output schemas, and failure states cleanly.",
        sections: [
          {
            id: "streaming-responses",
            heading: "Improving perceived speed with token streaming",
            paragraphs: [
              "Large language models can take several seconds to finish a long response. Instead of holding the interface behind a static loading spinner, streaming tokens incrementally from Python (FastAPI) or Node.js route handlers transforms how fast the product feels.",
              "Rendering the first meaningful words within milliseconds keeps the user engaged and makes the application feel responsive even when total generation time stays identical.",
            ],
            code: {
              filename: "ai-stream-pipeline.ts",
              snippet: `const stream = new ReadableStream({
  async start(controller) {
    for await (const chunk of modelResponse) {
      controller.enqueue(encoder.encode(chunk.text));
    }
    controller.close();
  },
});`,
            },
          },
          {
            id: "structured-outputs",
            heading: "Structured schemas and focused context retrieval",
            paragraphs: [
              "In production products, models rarely return plain chat text alone. UI components often expect typed summaries, tags, or citations, so validating outputs against strict schemas prevents unexpected formatting drift from breaking the layout.",
              "Passing concise, relevant context chunks rather than dumping raw documents into the prompt improves answer accuracy while lowering both latency and token costs.",
            ],
            points: [
              "Every structured payload is validated at runtime before reaching UI state.",
              "Focused context selection reduces hallucination and response time.",
              "AbortController support cleanly cancels in flight streams when a user submits a new query.",
            ],
          },
          {
            id: "resilience-and-limits",
            heading: "Timeouts, rate limits, and graceful fallbacks",
            paragraphs: [
              "External AI providers occasionally experience latency spikes or quota limits. Translating upstream failures into clear user messages with one click retry keeps trust intact.",
              "Pairing client feedback with server side IP rate limiting and input length checks protects both API reliability and operating budgets.",
            ],
          },
          {
            id: "natural-product-fit",
            heading: "Blending AI naturally into the product",
            paragraphs: [
              "The strongest AI features rarely feel like a flashy demo. They feel like a dependable tool that quietly removes friction from the workflow.",
              "When fast streaming, strict schemas, and thoughtful fallback paths work together, language models become a seamless, durable layer of the application.",
            ],
          },
        ],
        visualLabel:
          "Architecture diagram connecting web UI, API handler, and LLM stream",
      },
      de: {
        category: "KI & LLMS",
        date: "1. Januar 2027",
        readTime: "6 Min. Lesezeit",
        title: "Flüssige Nutzererlebnisse bei der LLM Integration in Web Apps",
        excerpt:
          "Streaming Antworten, strukturierte JSON Schemata und saubere Fallbacks machen aus KI Schnittstellen verlässliche Produktfunktionen.",
        intro:
          "Einen LLM Endpunkt anzusprechen ist in wenigen Minuten erledigt. Ein verlässliches Nutzererlebnis entsteht jedoch erst durch sauberen Umgang mit Latenz, Antwortschemata und Fehlerfällen.",
        sections: [
          {
            id: "token-streaming",
            heading: "Wahrgenommene Geschwindigkeit durch Streaming",
            paragraphs: [
              "Große Sprachmodelle benötigen für längere Antworten oft mehrere Sekunden. Statt Nutzer vor einem leeren Ladeindikator warten zu lassen, verändert tokenbasiertes Streaming über Python (FastAPI) oder Node.js Routen das Geschwindigkeitsempfinden grundlegend.",
              "Sobald die ersten Inhalte innerhalb von Millisekunden erscheinen, wirkt die Oberfläche deutlich reaktionsschneller, selbst wenn die gesamte Antwortzeit unverändert bleibt.",
            ],
            code: {
              filename: "ai-stream-pipeline.ts",
              snippet: `const stream = new ReadableStream({
  async start(controller) {
    for await (const chunk of modelResponse) {
      controller.enqueue(encoder.encode(chunk.text));
    }
    controller.close();
  },
});`,
            },
          },
          {
            id: "strukturierte-schemata",
            heading: "Schema Validierung und gezielter Kontext",
            paragraphs: [
              "In produktiven Anwendungen liefern Sprachmodelle selten nur freien Text. Oberflächen erwarten oft strukturierte Zusammenfassungen oder Quellenangaben, weshalb strenge Laufzeitprüfungen vor Darstellungsfehlern schützen.",
              "Gezielt ausgewählte Kontextabschnitte statt vollständiger Rohdokumente erhöhen die Antwortqualität und senken gleichzeitig Latenz und Tokenkosten.",
            ],
            points: [
              "Jede strukturierte Antwort wird zur Laufzeit gegen ein festes Schema geprüft.",
              "Kompakter, relevanter Kontext verringert Halluzinationen und verkürzt Wartezeiten.",
              "Mit AbortController werden laufende Streams bei neuen Anfragen sauber abgebrochen.",
            ],
          },
          {
            id: "fehler-und-limits",
            heading: "Timeouts, Rate Limits und verlässliche Fallbacks",
            paragraphs: [
              "Externe KI Dienste können zeitweise langsamer reagieren oder Ratenbegrenzungen erreichen. Verständliche Rückmeldungen mit direkter Wiederholungsoption erhalten das Vertrauen der Nutzer.",
              "Serverseitiges Rate Limiting und Eingabeprüfungen sichern zugleich Stabilität und laufende Kosten ab.",
            ],
          },
          {
            id: "natuerliche-integration",
            heading: "Verlässlichkeit im Produktalltag",
            paragraphs: [
              "Gute KI Funktionen wirken nicht wie eine isolierte Spielerei, sondern wie ein ruhiges Werkzeug, das Arbeitsabläufe spürbar vereinfacht.",
              "Erst im Zusammenspiel aus schnellem Streaming, klaren Schemata und durchdachten Fallbacks wird künstliche Intelligenz zu einem dauerhaften Bestandteil moderner Webanwendungen.",
            ],
          },
        ],
        visualLabel: "Architekturskizze zu Web UI, API Layer und LLM Streaming",
      },
    },
  },
  {
    id: "react-native-mobile-architecture",
    group: "mobile",
    visual: "craft",
    publishedIso: "2027-01-01",
    copy: {
      tr: {
        category: "MOBİL GELİŞTİRME",
        date: "1 Ocak 2027",
        readTime: "6 dk okuma",
        title:
          "React Native ve TypeScript ile ölçeklenebilir mobil uygulama mimarisi",
        excerpt:
          "Ekran navigasyonu, çevrimdışı durum yönetimi ve ortak bileşen yapısını baştan net kurarak iOS ve Android'de tutarlı deneyim üretmek.",
        intro:
          "Çapraz platform mobil geliştirmede gerçek hız, aynı kodu iki platformda çalıştırmaktan çok ekran akışlarını, yerel önbelleği ve dokunma hissini doğal tutabilmekten geliyor.",
        sections: [
          {
            id: "katmanli-klasor-yapisi",
            heading: "Ekran, servis ve tasarım katmanlarını ayırmak",
            paragraphs: [
              "Web tarafında edindiğim React ve TypeScript disiplinini React Native katmanına taşırken, kodu özellik bazlı modüller altında ekran, veri servisi ve ortak arayüz bileşenleri olarak ayırmak proje büyüdükçe karmaşayı önler.",
              "Navigasyon parametrelerini TypeScript tipleriyle tanımlamak, ekranlar arasında eksik veya yanlış veri taşınmasından kaynaklanan çalışma zamanı hatalarını henüz geliştirme anında yakalar.",
            ],
            code: {
              filename: "mobile-navigation.tsx",
              snippet: `type RootStackParamList = {
  Home: undefined;
  Detail: { id: string; offline?: boolean };
};

export function useSyncedScreen(id: string) {
  return useOfflineStore<RootStackParamList["Detail"]>(id);
}`,
            },
          },
          {
            id: "cevrimdisi-durum-yonetimi",
            heading: "Çevrimdışı dayanıklılık ve iyimser güncellemeler",
            paragraphs: [
              "Masaüstü web uygulamalarının aksine mobil cihazlarda bağlantı metroda, asansörde veya zayıf hücresel ağda her an kopabilir. Uygulamayı baştan yerel önbellek ve iyimser arayüz (optimistic UI) yaklaşımıyla tasarlamak kesintisiz bir kullanım hissi verir.",
              "Kullanıcı bir işlem yaptığında arayüz anında güncellenir, ağ isteği arka planda kuyruklanır ve olası bir başarısızlıkta durum temiz biçimde geri alınır.",
            ],
            points: [
              "Sık erişilen ekran verileri cihazda kalıcı olarak önbelleğe alınır.",
              "Bağlantı geri geldiğinde bekleyen değişiklikler sırayla sunucuyla eşitlenir.",
              "Ağ hataları sessizce yutulmaz; kullanıcıya anlaşılır ve müdahale edilebilir durum bilgisi sunulur.",
            ],
          },
          {
            id: "platform-uyumu-ve-ergonomi",
            heading: "iOS ve Android ergonomisini korumak",
            paragraphs: [
              "Ortak bir kod tabanı kullanmak, iki platformun kendi alışkanlıklarını yok saymak anlamına gelmez. Güvenli ekran alanları (safe area), geri kaydırma hareketleri, dokunsal geri bildirimler ve klavye davranışları her platformun doğal standartlarına uyumlu olmalıdır.",
              "Tasarım token'larını tek noktadan yönetirken bu küçük platform detaylarına özen göstermek uygulamanın kalitesini ilk dokunuşta hissettirir.",
            ],
          },
          {
            id: "akici-performans",
            heading: "iOS ve Android genelinde akıcı kare hızı",
            paragraphs: [
              "Hafif liste sanallaştırma, görsel önbellekleme, kontrollü yeniden render sınırları ve sade animasyonlar sayesinde orta segment cihazlarda dahi tutarlı kare hızları yakalanabilir.",
              "Sağlam bir tip mimarisi ve temiz katman ayrımı birleştiğinde hem yeni özellik ekleme hızı artar hem de uzun vadeli bakım yükü minimumda kalır.",
            ],
          },
        ],
        visualLabel:
          "React Native ve TypeScript mobil bileşen akışını gösteren kod şeması",
      },
      en: {
        category: "MOBILE DEVELOPMENT",
        date: "Jan 1, 2027",
        readTime: "6 min read",
        title:
          "Scalable mobile app architecture with React Native and TypeScript",
        excerpt:
          "Structuring navigation, offline ready state, and shared UI primitives early to keep iOS and Android experiences smooth and maintainable.",
        intro:
          "In cross platform mobile engineering, real velocity comes less from sharing code once and more from keeping navigation flows, local caching, and touch responsiveness genuinely native feeling.",
        sections: [
          {
            id: "layered-structure",
            heading: "Decoupling screens, services, and design tokens",
            paragraphs: [
              "Carrying React and TypeScript discipline from web into React Native works best when features separate screens, API services, and shared UI primitives cleanly from day one.",
              "Typing navigation parameters with strict TypeScript definitions catches missing or mismatched screen arguments at compile time rather than crashing in production.",
            ],
            code: {
              filename: "mobile-navigation.tsx",
              snippet: `type RootStackParamList = {
  Home: undefined;
  Detail: { id: string; offline?: boolean };
};

export function useSyncedScreen(id: string) {
  return useOfflineStore<RootStackParamList["Detail"]>(id);
}`,
            },
          },
          {
            id: "offline-state",
            heading: "Offline resilience and optimistic updates",
            paragraphs: [
              "Unlike desktop web apps, mobile devices lose connectivity constantly in transit or weak cellular areas. Designing around local persistence and optimistic UI updates keeps every interaction instantaneous.",
              "Changes reflect in the interface immediately while network requests queue in the background, rolling back gracefully if the server rejects an action.",
            ],
            points: [
              "Frequently viewed screen data persists locally on the device.",
              "Pending mutations synchronize automatically once connectivity returns.",
              "Network failures surface clear, actionable recovery states instead of silent stalls.",
            ],
          },
          {
            id: "platform-ergonomics",
            heading: "Respecting iOS and Android ergonomics",
            paragraphs: [
              "Sharing one codebase does not mean ignoring platform conventions. Safe areas, swipe back gestures, haptic feedback, and keyboard handling should align with what iOS and Android users naturally expect.",
              "Centralizing design tokens while respecting these subtle platform details makes the product feel intentional from the very first tap.",
            ],
          },
          {
            id: "smooth-frame-rates",
            heading: "Preserving smooth frame rates across platforms",
            paragraphs: [
              "Combining virtualized lists, image caching, disciplined re render boundaries, and lightweight native animations keeps frame rates steady even on mid range hardware.",
              "Paired with strict TypeScript contracts and clean module boundaries, shipping new features stays fast while long term maintenance remains effortless.",
            ],
          },
        ],
        visualLabel:
          "Code illustration of a React Native and TypeScript mobile architecture",
      },
      de: {
        category: "MOBILE ENTWICKLUNG",
        date: "1. Januar 2027",
        readTime: "6 Min. Lesezeit",
        title:
          "Skalierbare Mobile App Architektur mit React Native und TypeScript",
        excerpt:
          "Navigation, Offline Zustand und gemeinsame UI Bausteine früh klar trennen, um auf iOS und Android dauerhaft flüssige Apps zu liefern.",
        intro:
          "In der plattformübergreifenden Mobile Entwicklung entscheidet nicht nur geteilter Code, sondern wie sauber Navigation, lokales Caching und Reaktionsgeschwindigkeit zusammenspielen.",
        sections: [
          {
            id: "klare-schichten",
            heading: "Screens, Datendienste und Design Tokens sauber trennen",
            paragraphs: [
              "Bewährte React und TypeScript Muster aus dem Web lassen sich in React Native besonders gut nutzen, wenn Screens, API Dienste und gemeinsame UI Bausteine von Anfang an klar entkoppelt bleiben.",
              "Streng typisierte Navigationsparameter erkennen fehlende oder fehlerhafte Bildschirmargumente bereits beim Kompilieren statt erst zur Laufzeit.",
            ],
            code: {
              filename: "mobile-navigation.tsx",
              snippet: `type RootStackParamList = {
  Home: undefined;
  Detail: { id: string; offline?: boolean };
};

export function useSyncedScreen(id: string) {
  return useOfflineStore<RootStackParamList["Detail"]>(id);
}`,
            },
          },
          {
            id: "offline-resilienz",
            heading: "Offline Zustand und optimistische Updates",
            paragraphs: [
              "Anders als am Desktop schwanken mobile Verbindungen unterwegs ständig. Wer von Beginn an auf lokale Speicherung und optimistische UI Updates setzt, bietet eine durchgängig flüssige Bedienung.",
              "Eingaben erscheinen sofort auf dem Bildschirm, während Netzwerkanfragen im Hintergrund synchronisiert und im Fehlerfall sauber zurückgesetzt werden.",
            ],
            points: [
              "Häufig genutzte Ansichtsdaten bleiben lokal auf dem Gerät zwischengespeichert.",
              "Ausstehende Änderungen werden bei wiederhergestellter Verbindung automatisch abgeglichen.",
              "Netzwerkfehler führen zu klaren, verständlichen Hinweisen statt zu blockierten Ansichten.",
            ],
          },
          {
            id: "plattform-ergonomie",
            heading: "Ergonomie auf iOS und Android respektieren",
            paragraphs: [
              "Eine gemeinsame Codebasis bedeutet nicht, plattformspezifische Gewohnheiten zu ignorieren. Safe Areas, Wischgesten, haptisches Feedback und Tastaturverhalten sollten den jeweiligen Standards entsprechen.",
              "Zentrale Design Tokens kombiniert mit diesen feinen Details verleihen der App bereits beim ersten Öffnen eine hochwertige Anmutung.",
            ],
          },
          {
            id: "fluessige-performance",
            heading: "Konstante Bildraten auf iOS und Android",
            paragraphs: [
              "Durch Listen Virtualisierung, Bild Caching, gezielte Render Grenzen und schlanke Animationen bleiben Übergänge auch auf Mittelklasse Geräten dauerhaft flüssig.",
              "Zusammen mit klaren TypeScript Verträgen und sauberer Modultrennung lassen sich neue Funktionen schnell umsetzen und langfristig zuverlässig pflegen.",
            ],
          },
        ],
        visualLabel:
          "Code Skizze einer React Native und TypeScript Mobile Architektur",
      },
    },
  },
];

function mapRecordToPost(record: LocalizedBlogRecord, locale: Locale): BlogPost {
  const localized = record.copy[locale];
  return {
    id: record.id,
    slug: toSeoSlug(localized.title),
    group: record.group,
    visual: record.visual,
    publishedIso: record.publishedIso,
    coverImage: record.coverImage,
    ...localized,
  };
}

export function getHomeBlogPosts(locale: Locale): BlogPost[] {
  return blogPostRecords
    .slice(0, 3)
    .map((record) => mapRecordToPost(record, locale));
}

export function getBlogPagePosts(locale: Locale): BlogPost[] {
  return blogPostRecords.map((record) => mapRecordToPost(record, locale));
}

export function getAllBlogPosts(locale: Locale): BlogPost[] {
  return blogPostRecords.map((record) => mapRecordToPost(record, locale));
}

export function getRelatedBlogPosts(
  currentId: string,
  locale: Locale,
): BlogPost[] {
  return blogPostRecords
    .filter((record) => record.id !== currentId)
    .map((record) => mapRecordToPost(record, locale));
}

export function getBlogPostUrl(locale: Locale, slug: string): string {
  return `/${locale}/blog/${slug}`;
}

export function findBlogPostBySlug(
  slug: string,
  locale: Locale,
): { post: BlogPost; canonicalSlug: string; matchedLocale: Locale } | null {
  const normalized = slug.trim().toLowerCase();

  for (const record of blogPostRecords) {
    const targetPost = mapRecordToPost(record, locale);
    if (targetPost.slug === normalized || record.id === normalized) {
      return {
        post: targetPost,
        canonicalSlug: targetPost.slug,
        matchedLocale: locale,
      };
    }
    for (const loc of ["tr", "en", "de"] as const) {
      if (toSeoSlug(record.copy[loc].title) === normalized) {
        return {
          post: targetPost,
          canonicalSlug: targetPost.slug,
          matchedLocale: loc,
        };
      }
    }
  }
  return null;
}

export function getBlogPostAlternatePaths(postId: string): Record<Locale, string> {
  const record = blogPostRecords.find((r) => r.id === postId);
  if (!record) {
    return { tr: "/tr/blog", en: "/en/blog", de: "/de/blog" };
  }
  return {
    tr: `/tr/blog/${toSeoSlug(record.copy.tr.title)}`,
    en: `/en/blog/${toSeoSlug(record.copy.en.title)}`,
    de: `/de/blog/${toSeoSlug(record.copy.de.title)}`,
  };
}

export function getAllLocalizedBlogStaticParams(): {
  locale: Locale;
  slug: string[];
}[] {
  const locales: Locale[] = ["tr", "en", "de"];
  return locales.flatMap((locale) =>
    blogPostRecords.map((record) => ({
      locale,
      slug: ["blog", toSeoSlug(record.copy[locale].title)],
    })),
  );
}

export const blogPageCopy: Record<
  Locale,
  {
    title: string;
    lead: string;
    filterGroupLabel: string;
    mobileFilterButtonLabel: string;
    categories: { id: "all" | BlogGroup; label: string }[];
    searchLabel: string;
    searchPlaceholder: string;
    readAction: string;
    empty: string;
    newsletterEyebrow: string;
    newsletterTitle: string;
    newsletterLead: string;
    newsletterEmailLabel: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterSending: string;
    newsletterSubscribedButton: string;
    newsletterSuccess: string;
    newsletterAlready: string;
    newsletterError: string;
    backToBlog: string;
    backToTop: string;
    tocHeading: string;
    shareHeading: string;
    moreArticlesHeading: string;
    publishedLabel: string;
    readTimeLabel: string;
    shareLinkedinLabel: string;
    shareXLabel: string;
    copyLinkLabel: string;
    copiedLinkLabel: string;
    copyPrompt: string;
  }
> = {
  tr: {
    title: "Blog",
    lead: "Web geliştirme, yapay zeka entegrasyonları ve mobil geliştirme üzerine teknik yazılarım.",
    filterGroupLabel: "Yazı kategorisi",
    mobileFilterButtonLabel: "Kategori",
    categories: [
      { id: "all", label: "Tümü" },
      { id: "web", label: "Web Geliştirme" },
      { id: "ai", label: "Yapay Zeka & AI" },
      { id: "mobile", label: "Mobil Geliştirme" },
    ],
    searchLabel: "Makale veya konu ara",
    searchPlaceholder: "Makale veya konu ara...",
    readAction: "Makaleyi Oku",
    empty: "Aramanızla eşleşen yazı bulunamadı.",
    newsletterEyebrow: "BLOG BÜLTENİ",
    newsletterTitle: "Yeni blog yazılarından haberdar olun.",
    newsletterLead:
      "Sitede yeni bir teknik makale veya proje notu yayınladığımda e-posta bildirimi almak için abone olabilirsiniz. Spam yok, yalnızca yeni yazılar.",
    newsletterEmailLabel: "E-posta adresiniz",
    newsletterPlaceholder: "ornek@eposta.com",
    newsletterButton: "Abone Ol",
    newsletterSending: "Kaydediliyor...",
    newsletterSubscribedButton: "Abone Olundu",
    newsletterSuccess:
      "Abone kaydınız alındı! Yeni blog yazılarında görüşmek üzere.",
    newsletterAlready: "Bu e-posta adresi zaten blog bültenine kayıtlı.",
    newsletterError:
      "Kayıt sırasında bir hata oluştu. Lütfen geçerli bir e-posta girin.",
    backToBlog: "Tüm Yazılar",
    backToTop: "Yukarı Çık",
    tocHeading: "İçindekiler",
    shareHeading: "Paylaş",
    moreArticlesHeading: "Diğer Yazılar",
    publishedLabel: "Yayın tarihi",
    readTimeLabel: "Okuma süresi",
    shareLinkedinLabel: "LinkedIn",
    shareXLabel: "X",
    copyLinkLabel: "Kopyala",
    copiedLinkLabel: "Kopyalandı",
    copyPrompt: "Bağlantıyı kopyalayın",
  },
  en: {
    title: "Blog",
    lead: "Technical articles on web development, applied AI integrations, and mobile development.",
    filterGroupLabel: "Article category",
    mobileFilterButtonLabel: "Category",
    categories: [
      { id: "all", label: "All" },
      { id: "web", label: "Web Development" },
      { id: "ai", label: "AI & LLMs" },
      { id: "mobile", label: "Mobile Development" },
    ],
    searchLabel: "Search article or topic",
    searchPlaceholder: "Search article or topic...",
    readAction: "Read Article",
    empty: "No articles matched your search.",
    newsletterEyebrow: "BLOG UPDATES",
    newsletterTitle: "Get notified when I publish new articles.",
    newsletterLead:
      "Subscribe with your email to be notified whenever a new blog post or engineering write up goes live on the site. No spam, only new posts.",
    newsletterEmailLabel: "Your email address",
    newsletterPlaceholder: "you@example.com",
    newsletterButton: "Subscribe",
    newsletterSending: "Subscribing...",
    newsletterSubscribedButton: "Subscribed",
    newsletterSuccess:
      "You’re subscribed! You’ll hear when new articles go live.",
    newsletterAlready:
      "This email address is already subscribed to blog updates.",
    newsletterError:
      "Could not complete subscription. Please enter a valid email.",
    backToBlog: "All Articles",
    backToTop: "Back to Top",
    tocHeading: "On this page",
    shareHeading: "Share",
    moreArticlesHeading: "More Articles",
    publishedLabel: "Published",
    readTimeLabel: "Reading time",
    shareLinkedinLabel: "LinkedIn",
    shareXLabel: "X",
    copyLinkLabel: "Copy Link",
    copiedLinkLabel: "Copied",
    copyPrompt: "Copy link",
  },
  de: {
    title: "Blog",
    lead: "Fachbeiträge zu Webentwicklung, praxisnahen KI Integrationen und mobiler Entwicklung.",
    filterGroupLabel: "Artikelkategorie",
    mobileFilterButtonLabel: "Kategorie",
    categories: [
      { id: "all", label: "Alle" },
      { id: "web", label: "Webentwicklung" },
      { id: "ai", label: "KI & LLMs" },
      { id: "mobile", label: "Mobile Entwicklung" },
    ],
    searchLabel: "Artikel oder Thema suchen",
    searchPlaceholder: "Artikel oder Thema suchen...",
    readAction: "Artikel lesen",
    empty: "Keine passenden Beiträge gefunden.",
    newsletterEyebrow: "BLOG UPDATES",
    newsletterTitle: "Bei neuen Blogbeiträgen benachrichtigt werden.",
    newsletterLead:
      "Abonniere mit deiner E-Mail-Adresse, um informiert zu werden, sobald ein neuer Fachartikel auf der Website erscheint. Kein Spam, nur neue Beiträge.",
    newsletterEmailLabel: "Deine E-Mail-Adresse",
    newsletterPlaceholder: "name@beispiel.de",
    newsletterButton: "Abonnieren",
    newsletterSending: "Wird gespeichert...",
    newsletterSubscribedButton: "Abonniert",
    newsletterSuccess:
      "Erfolgreich abonniert! Du erhältst Updates zu neuen Beiträgen.",
    newsletterAlready:
      "Diese E-Mail-Adresse ist bereits für Blog-Updates eingetragen.",
    newsletterError:
      "Anmeldung fehlgeschlagen. Bitte gib eine gültige E-Mail-Adresse ein.",
    backToBlog: "Alle Artikel",
    backToTop: "Nach oben",
    tocHeading: "Inhaltsverzeichnis",
    shareHeading: "Teilen",
    moreArticlesHeading: "Weitere Artikel",
    publishedLabel: "Veröffentlicht",
    readTimeLabel: "Lesezeit",
    shareLinkedinLabel: "LinkedIn",
    shareXLabel: "X",
    copyLinkLabel: "Kopieren",
    copiedLinkLabel: "Kopiert",
    copyPrompt: "Link kopieren",
  },
};
