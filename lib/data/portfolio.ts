import type { GithubRepoStat } from "@/app/api/github-stats/route";

export type Locale = "tr" | "en" | "de";

export function resolveLocale(value?: string | null): Locale {
  if (value === "en" || value === "de") return value;
  return "tr";
}

export const roleByLocale: Record<Locale, string> = {
  tr: "Yazılım Geliştirici",
  en: "Software Developer",
  de: "Softwareentwickler",
};

export const pageKeywordsByLocale: Record<Locale, string[]> = {
  tr: [
    "Berat Aydın",
    "Yazılım Geliştirici",
    "Node.js",
    "React",
    "Next.js",
    "TypeScript",
    "Web Geliştirme",
    "Yapay Zeka",
    "Mobil Geliştirme",
  ],
  en: [
    "Berat Aydın",
    "Software Developer",
    "Node.js",
    "React",
    "Next.js",
    "TypeScript",
    "Web Development",
    "Artificial Intelligence",
    "Mobile Development",
  ],
  de: [
    "Berat Aydın",
    "Softwareentwickler",
    "Node.js",
    "React",
    "Next.js",
    "TypeScript",
    "Webentwicklung",
    "Künstliche Intelligenz",
    "Mobile Entwicklung",
  ],
};

export const pageMetaByLocale: Record<
  Locale,
  Record<
    "home" | "about" | "projects" | "blog" | "contact",
    { title: string; description: string }
  >
> = {
  tr: {
    home: {
      title: "Berat Aydın — Yazılım Geliştirici",
      description:
        "Berat Aydın'ın Node.js, React, Next.js ve yapay zeka odağındaki kişisel yazılım portfolyosu, açık kaynak projeleri ve teknik yayınları.",
    },
    about: {
      title: "Hakkımda — Berat Aydın",
      description:
        "Berat Aydın'ın frontend, backend ve yapay zeka odağındaki çalışmaları, iş deneyimi, eğitimi, gönüllü rolleri ve dil yetkinlikleri.",
    },
    projects: {
      title: "Projeler — Berat Aydın",
      description:
        "Node.js, React, Next.js, JavaScript, TypeScript ve yapay zeka teknolojileriyle geliştirilen açık kaynak yazılım projeleri.",
    },
    blog: {
      title: "Blog — Berat Aydın",
      description:
        "Node.js, React, Next.js, TypeScript ve modern web uygulamalarında yapay zeka entegrasyonları üzerine teknik yazılar.",
    },
    contact: {
      title: "İletişim — Berat Aydın",
      description:
        "Açık kaynak projeler, teknik yazılar, modern web geliştirme ve yapay zeka çalışmaları üzerine Berat Aydın ile iletişime geçin.",
    },
  },
  en: {
    home: {
      title: "Berat Aydın — Software Developer",
      description:
        "Personal software portfolio of Berat Aydın focused on Node.js, React, Next.js, modern web engineering, AI integrations, and technical writing.",
    },
    about: {
      title: "About — Berat Aydın",
      description:
        "Berat Aydın's background across frontend, backend, and applied AI, including work experience, education, volunteering, and languages.",
    },
    projects: {
      title: "Projects — Berat Aydın",
      description:
        "Open-source software projects engineered with Node.js, React, Next.js, JavaScript, TypeScript, and AI APIs.",
    },
    blog: {
      title: "Blog — Berat Aydın",
      description:
        "Technical articles on Node.js, React, Next.js, TypeScript, and practical AI integrations in modern web applications.",
    },
    contact: {
      title: "Contact — Berat Aydın",
      description:
        "Connect with Berat Aydın regarding software projects, technical articles, modern web engineering, and AI.",
    },
  },
  de: {
    home: {
      title: "Berat Aydın — Softwareentwickler",
      description:
        "Persönliches Software-Portfolio von Berat Aydın mit Fokus auf Node.js, React, Next.js, moderne Webentwicklung und KI-Integrationen.",
    },
    about: {
      title: "Über mich — Berat Aydın",
      description:
        "Berat Aydıns Profil in Frontend-, Backend- und KI-Entwicklung sowie Berufserfahrung, Ausbildung, Ehrenamt und Sprachkenntnisse.",
    },
    projects: {
      title: "Projekte — Berat Aydın",
      description:
        "Open-Source-Softwareprojekte auf Basis von Node.js, React, Next.js, JavaScript, TypeScript und KI-Schnittstellen.",
    },
    blog: {
      title: "Blog — Berat Aydın",
      description:
        "Fachbeiträge zu Node.js, React, Next.js, TypeScript und praxisnaher KI-Integration in modernen Webanwendungen.",
    },
    contact: {
      title: "Kontakt — Berat Aydın",
      description:
        "Kontakt zu Berat Aydın rund um Softwareprojekte, Fachartikel, moderne Webentwicklung und künstliche Intelligenz.",
    },
  },
};

/* ==========================================================================
   PROJECTS DATA (berataydin.com #1 + Live GitHub API Sync)
   ========================================================================== */

export const githubLanguageColors: Record<string, string> = {
  javascript: "#f1e05a",
  typescript: "#3178c6",
  python: "#3572a5",
  "react native": "#61dafb",
  swift: "#f05138",
  kotlin: "#a97bff",
  dart: "#00b4ab",
  css: "#563d7c",
  html: "#e34c26",
  go: "#00add8",
  rust: "#dea584",
  java: "#b07219",
  shell: "#89e051",
  vue: "#41b883",
  scss: "#c6538c",
  "c++": "#f34b7d",
  "c#": "#178600",
  php: "#4f5d95",
  lua: "#000080",
  ai: "#a9d8ee",
  mobile: "#61dafb",
  github: "#94a3b8",
};

export function getGithubLanguageColor(language: string | null | undefined) {
  if (!language) return "#94a3b8";
  return githubLanguageColors[language.toLowerCase()] ?? "#94a3b8";
}

export type ProjectCategory = "web" | "ai" | "mobile";

export type PortfolioProject = {
  name: string;
  repoSlug: string;
  language: string;
  languagePercent?: number;
  stack: string;
  stars: number;
  forks: number;
  category: ProjectCategory;
  description: Record<Locale, string>;
  url?: string;
  isPlaceholder?: boolean;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    name: "berataydin.com",
    repoSlug: "berataydin.com",
    language: "TypeScript",
    stack: "Next.js · React · TypeScript",
    stars: 1,
    forks: 0,
    category: "web",
    description: {
      tr: "Next.js App Router, üç dilli (TR/EN/DE) içerik mimarisi, canlı GitHub API entegrasyonu ve özel arayüz sistemiyle geliştirdiğim kişisel portfolyo sitem.",
      en: "My personal developer portfolio built with Next.js App Router, trilingual (TR/EN/DE) architecture, live GitHub API stats, and a custom design system.",
      de: "Mein persönliches Entwickler-Portfolio auf Basis von Next.js App Router, dreisprachiger Architektur (TR/EN/DE), Live-GitHub-API und eigenem Designsystem.",
    },
  },
  {
    name: "ai-doc-assistant",
    repoSlug: "ai-doc-assistant",
    language: "Python",
    stack: "Python · FastAPI · LLM API",
    stars: 0,
    forks: 0,
    category: "ai",
    isPlaceholder: true,
    description: {
      tr: "Python ve FastAPI ile geliştirilen; teknik dokümanları ve proje notlarını bağlam duyarlı, akışkan (streaming) yanıtlarla özetleyen yapay zeka asistanı.",
      en: "Python and FastAPI powered intelligent assistant that summarizes technical documents and project notes with streaming LLM responses and structured citations.",
      de: "Mit Python und FastAPI entwickelter intelligenter Assistent, der technische Dokumente und Projektnotizen per Streaming kontextbezogen zusammenfasst.",
    },
  },
  {
    name: "mobile-companion-app",
    repoSlug: "mobile-companion-app",
    language: "React Native",
    stack: "React Native · TypeScript · Expo",
    stars: 0,
    forks: 0,
    category: "mobile",
    isPlaceholder: true,
    description: {
      tr: "iOS ve Android için React Native ve TypeScript ile geliştirilen, çevrimdışı uyumlu ve akıcı geçişlere sahip çapraz platform mobil uygulama çalışması.",
      en: "Cross-platform iOS and Android mobile application built with React Native and TypeScript, focused on offline state sync and smooth navigation.",
      de: "Plattformübergreifende Mobile App für iOS und Android auf Basis von React Native und TypeScript mit Offline Synchronisation und flüssiger Navigation.",
    },
  },
];

const HIDDEN_TOPICS = new Set(["portfolio-hide", "hidden", "archive", "wip-hide"]);

const MOBILE_TOPICS = new Set([
  "mobile",
  "mobile-app",
  "mobile-development",
  "react-native",
  "ios",
  "android",
  "flutter",
  "expo",
  "swift",
  "kotlin",
]);

const AI_TOPICS = new Set([
  "ai",
  "artificial-intelligence",
  "llm",
  "llms",
  "ml",
  "machine-learning",
  "deep-learning",
  "agent",
  "agents",
  "ai-agent",
  "ai-agents",
  "multi-agent",
  "rag",
  "openai",
  "gemini",
  "claude",
  "langchain",
  "mcp",
  "nlp",
  "orchestrator",
]);

const WEB_TOPICS = new Set([
  "web",
  "web-development",
  "webapp",
  "website",
  "frontend",
  "backend",
  "fullstack",
  "nextjs",
  "next-js",
  "react",
  "nodejs",
  "portfolio",
]);

const TOPIC_DISPLAY_LABELS: Record<string, string> = {
  nextjs: "Next.js",
  "next-js": "Next.js",
  nodejs: "Node.js",
  "node-js": "Node.js",
  typescript: "TypeScript",
  javascript: "JavaScript",
  react: "React",
  "react-native": "React Native",
  python: "Python",
  fastapi: "FastAPI",
  ai: "AI",
  llm: "LLM",
  llms: "LLMs",
  "ai-agent": "AI Agents",
  "ai-agents": "AI Agents",
  "multi-agent": "Multi-Agent",
  rag: "RAG",
  mcp: "MCP",
  expo: "Expo",
  ios: "iOS",
  android: "Android",
  flutter: "Flutter",
  tailwindcss: "Tailwind CSS",
  graphql: "GraphQL",
  docker: "Docker",
};

function formatTopicLabel(topic: string): string {
  const lower = topic.toLowerCase();
  if (TOPIC_DISPLAY_LABELS[lower]) return TOPIC_DISPLAY_LABELS[lower];
  return lower
    .split("-")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
    .join(" ");
}

export function inferProjectCategory(repo: GithubRepoStat): ProjectCategory {
  const topics = repo.topics ?? [];

  if (topics.some((t) => MOBILE_TOPICS.has(t))) return "mobile";
  if (topics.some((t) => AI_TOPICS.has(t))) return "ai";
  if (topics.some((t) => WEB_TOPICS.has(t))) return "web";

  const haystack = `${repo.name} ${repo.description ?? ""}`.toLowerCase();
  const lang = (repo.language ?? "").toLowerCase();

  if (
    lang === "swift" ||
    lang === "kotlin" ||
    lang === "dart" ||
    /\b(mobile|react native|expo|ios|android|flutter)\b/.test(haystack)
  ) {
    return "mobile";
  }

  if (
    lang === "python" ||
    lang === "jupyter notebook" ||
    /\b(ai|llm|agent|agents|rag|orchestrator|multi-model|neural|gpt|ml|prompt)\b/.test(
      haystack,
    )
  ) {
    return "ai";
  }

  return "web";
}

function formatRepoStack(
  repo: GithubRepoStat,
  category: ProjectCategory,
): string {
  const visibleTopics = (repo.topics ?? []).filter(
    (t) =>
      !HIDDEN_TOPICS.has(t) &&
      t !== "web" &&
      t !== "mobile" &&
      t !== "portfolio",
  );

  if (visibleTopics.length > 0) {
    return visibleTopics.slice(0, 3).map(formatTopicLabel).join(" · ");
  }

  const fallbackTags: string[] = [];
  if (repo.language) fallbackTags.push(repo.language);
  if (category === "ai") fallbackTags.push("AI", "GitHub");
  else if (category === "mobile") fallbackTags.push("Mobile", "GitHub");
  else fallbackTags.push("Web", "GitHub");

  return Array.from(new Set(fallbackTags)).slice(0, 3).join(" · ");
}

function buildLiveProjectFromRepo(repo: GithubRepoStat): PortfolioProject {
  const category = inferProjectCategory(repo);
  const language =
    repo.language ||
    (category === "ai"
      ? "AI"
      : category === "mobile"
        ? "Mobile"
        : "GitHub");
  const desc = repo.description?.trim();

  return {
    name: repo.name,
    repoSlug: repo.name,
    language,
    stack: formatRepoStack(repo, category),
    stars: repo.stars,
    forks: repo.forks,
    category,
    url: repo.url,
    isPlaceholder: false,
    description: {
      tr:
        desc ||
        "GitHub üzerinde açık kaynak olarak geliştirilen yazılım projesi.",
      en: desc || "Open-source software project hosted on GitHub.",
      de: desc || "Open-Source-Softwareprojekt auf GitHub.",
    },
  };
}

export function mergeLiveGithubProjects(
  statsMap: Record<string, GithubRepoStat>,
): PortfolioProject[] {
  const curatedBySlug = new Map<string, PortfolioProject>();
  for (const item of portfolioProjects) {
    curatedBySlug.set(item.repoSlug.toLowerCase(), item);
  }

  const liveEntries = Object.values(statsMap)
    .filter(
      (repo) =>
        Boolean(repo?.name) &&
        !repo.isFork &&
        !repo.isArchived &&
        !(repo.topics ?? []).some((t) => HIDDEN_TOPICS.has(t)),
    )
    .sort((a, b) => {
      const aTime = Date.parse(a.pushedAt || a.updatedAt || "") || 0;
      const bTime = Date.parse(b.pushedAt || b.updatedAt || "") || 0;
      return bTime - aTime;
    });

  const merged: PortfolioProject[] = [];
  const seenSlugs = new Set<string>();
  const realCategories = new Set<ProjectCategory>();

  // 1. Curated gerçek projeleri (ör. berataydin.com) en başa canlı verilerle yerleştir
  for (const item of portfolioProjects) {
    if (item.isPlaceholder) continue;
    const key = item.repoSlug.toLowerCase();
    const live = statsMap[key];
    seenSlugs.add(key);
    realCategories.add(item.category);
    merged.push({
      ...item,
      stars: live ? live.stars : item.stars,
      forks: live ? live.forks : item.forks,
      language: live?.language || item.language,
      url: live?.url || item.url,
    });
  }

  // 2. GitHub profilinden yeni gelen tüm gerçek public repoları otomatik ekle
  for (const repo of liveEntries) {
    const key = repo.name.toLowerCase();
    if (seenSlugs.has(key)) continue;
    seenSlugs.add(key);

    const matchingCurated = curatedBySlug.get(key);
    if (matchingCurated && !matchingCurated.isPlaceholder) {
      realCategories.add(matchingCurated.category);
      merged.push({
        ...matchingCurated,
        stars: repo.stars,
        forks: repo.forks,
        language: repo.language || matchingCurated.language,
        url: repo.url,
      });
      continue;
    }

    const liveProject = buildLiveProjectFromRepo(repo);
    realCategories.add(liveProject.category);
    merged.push(liveProject);
  }

  // 3. Henüz gerçek GitHub reposu olmayan kategoriler için geçici placeholder'ı koru
  for (const item of portfolioProjects) {
    if (!item.isPlaceholder) continue;
    const key = item.repoSlug.toLowerCase();
    if (seenSlugs.has(key)) continue;
    if (realCategories.has(item.category)) continue;
    merged.push(item);
  }

  return merged;
}

export const projectsPageCopy: Record<
  Locale,
  {
    title: string;
    lead: string;
    filterGroupLabel: string;
    mobileFilterButtonLabel: string;
    categories: { id: "all" | ProjectCategory; label: string }[];
    searchLabel: string;
    searchPlaceholder: string;
    empty: string;
    metricsAria: (stars: number, forks: number) => string;
    openRepoAria: (name: string) => string;
  }
> = {
  tr: {
    title: "Projeler",
    lead: "Web geliştirme, yapay zeka ve mobil geliştirme alanlarında geliştirdiğim yazılım projeleri. Star ve fork metrikleri GitHub API üzerinden canlı güncellenir.",
    filterGroupLabel: "Proje kategorisi",
    mobileFilterButtonLabel: "Kategori",
    categories: [
      { id: "all", label: "Tümü" },
      { id: "web", label: "Web Geliştirme" },
      { id: "ai", label: "Yapay Zeka & AI" },
      { id: "mobile", label: "Mobil Geliştirme" },
    ],
    searchLabel: "Proje veya teknoloji ara",
    searchPlaceholder: "Repo veya teknoloji ara...",
    empty: "Aramanızla eşleşen proje bulunamadı.",
    metricsAria: (stars, forks) => `${stars} yıldız, ${forks} fork`,
    openRepoAria: (name) => `${name} GitHub deposunu aç`,
  },
  en: {
    title: "Projects",
    lead: "Software projects across web development, applied AI, and mobile development. Star and fork counts sync live via the GitHub API.",
    filterGroupLabel: "Project category",
    mobileFilterButtonLabel: "Category",
    categories: [
      { id: "all", label: "All" },
      { id: "web", label: "Web Development" },
      { id: "ai", label: "AI & LLM Apps" },
      { id: "mobile", label: "Mobile Development" },
    ],
    searchLabel: "Search repository or technology",
    searchPlaceholder: "Search repo or technology...",
    empty: "No projects matched your search.",
    metricsAria: (stars, forks) => `${stars} stars, ${forks} forks`,
    openRepoAria: (name) => `Open ${name} on GitHub`,
  },
  de: {
    title: "Projekte",
    lead: "Softwareprojekte aus den Bereichen Webentwicklung, künstliche Intelligenz und mobile Entwicklung. Sterne und Forks werden live über die GitHub-API geladen.",
    filterGroupLabel: "Projektkategorie",
    mobileFilterButtonLabel: "Kategorie",
    categories: [
      { id: "all", label: "Alle" },
      { id: "web", label: "Webentwicklung" },
      { id: "ai", label: "KI & LLM-Apps" },
      { id: "mobile", label: "Mobile Entwicklung" },
    ],
    searchLabel: "Repository oder Technologie suchen",
    searchPlaceholder: "Repo oder Technologie suchen...",
    empty: "Keine passenden Projekte gefunden.",
    metricsAria: (stars, forks) => `${stars} Sterne, ${forks} Forks`,
    openRepoAria: (name) => `${name} auf GitHub öffnen`,
  },
};

/* ==========================================================================
   ABOUT PAGE DATA (LinkedIn Experience, Education, Volunteering, Languages)
   ========================================================================== */

export type TimelineSubRole = {
  title: string;
  type: string;
  period: string;
};

export type TimelineEntry = {
  title: string;
  org: string;
  period: string;
  location?: string;
  meta?: string;
  active?: boolean;
  logo?: string;
  logoStyle?: "wide" | "boost";
  subRoles?: TimelineSubRole[];
};

export type LanguageEntry = {
  code: string;
  name: string;
  badge: string;
  proficiency: string;
  level: 1 | 2 | 3;
};

export type HighlightCard = {
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
};

export const aboutPageCopy: Record<
  Locale,
  {
    role: string;
    bio: string;
    highlightsAria: string;
    highlights: HighlightCard[];
    historyAria: string;
    experienceHeading: string;
    experience: TimelineEntry[];
    educationHeading: string;
    education: TimelineEntry[];
    volunteeringHeading: string;
    volunteering: TimelineEntry[];
    languagesHeading: string;
    languages: LanguageEntry[];
  }
> = {
  tr: {
    role: "Yazılım Geliştirici",
    bio: "Doğuş Üniversitesi Yazılım Mühendisliği ve İstanbul Üniversitesi Bilgisayar Programcılığı öğrencisiyim. Odak noktam modern web geliştirme ve yapay zeka destekli uygulamalar; Node.js, React, Next.js, JavaScript ve TypeScript ekosistemiyle hem ön yüz (frontend) hem arka uç (backend) katmanlarında hızlı ve sürdürülebilir dijital ürünler geliştiriyorum.",
    highlightsAria: "Odak alanları ve teknoloji yaklaşımı",
    highlights: [
      {
        eyebrow: "01 / ODAK ALANLARI",
        title: "Modern Web & Yapay Zeka",
        description:
          "Yüksek performanslı web uygulamaları, üretken yapay zeka (LLM) entegrasyonları ve ölçeklenebilir API katmanları.",
        tags: ["Frontend & Backend", "AI / LLM Apps", "REST API"],
      },
      {
        eyebrow: "02 / TEKNOLOJİ YIĞINI",
        title: "Frontend & Backend Geliştirme",
        description:
          "Node.js, React ve Next.js öncelikli modern mimari; JavaScript ve TypeScript ile ölçeklenebilir ön yüz ve sunucu servisleri.",
        tags: ["Node.js", "React", "Next.js", "TypeScript"],
      },
      {
        eyebrow: "03 / MÜHENDİSLİK YAKLAŞIMI",
        title: "Yalınlık, Hız & Topluluk",
        description:
          "Okunabilir temiz kod standartları, performans odaklı önbellekleme ve açık kaynak paylaşım kültürü.",
        tags: ["Clean Code", "Web Vitals", "Açık Kaynak"],
      },
    ],
    historyAria: "Deneyim, eğitim ve gönüllü çalışmalar",
    experienceHeading: "Deneyim",
    experience: [
      {
        title: "Veri Giriş Operatörü",
        org: "AsyaLogic · Serbest çalışan",
        period: "Kas 2026 — Devam ediyor",
        location: "Ataşehir, İstanbul, Türkiye · Ofiste",
        active: true,
        logo: "/assets/logos/asyalogic.svg",
        logoStyle: "boost",
      },
      {
        title: "Havalimanı Hizmetleri",
        org: "WISAG · Tam zamanlı",
        period: "Tem 2026 — Eyl 2026",
        location: "Frankfurt am Main, Hessen, Almanya · Ofiste",
        logo: "/assets/logos/wisag.svg",
      },
      {
        title: "Depo Yönetim Sistemi Danışmanı",
        org: "İdealog Lojistik Bilişim Çözümleri AŞ",
        period: "Eki 2025 — Tem 2026",
        location: "Kartal, İstanbul, Türkiye · Hibrit",
        logo: "/assets/logos/idealog.svg",
        logoStyle: "wide",
        subRoles: [
          {
            title: "Depo Yönetim Sistemi Danışmanı",
            type: "Yarı zamanlı",
            period: "Şub 2026 — Tem 2026 · 6 ay",
          },
          {
            title: "Depo Yönetim Sistemi Danışmanı",
            type: "Stajyer",
            period: "Eki 2025 — Şub 2026 · 5 ay",
          },
        ],
      },
      {
        title: "Bilgi Teknolojileri Uzmanı",
        org: "Pavo Group · Stajyer",
        period: "Tem 2025 — Ağu 2025",
        location: "Pendik, İstanbul, Türkiye · Ofiste",
        logo: "/assets/logos/pavo-group.svg",
      },
    ],
    educationHeading: "Eğitim",
    education: [
      {
        title: "Lisans, Yazılım Mühendisliği",
        org: "Doğuş Üniversitesi",
        period: "Eki 2023 — Devam ediyor",
        meta: "Mühendislik Fakültesi · İstanbul, Türkiye",
        active: true,
        logo: "/assets/logos/dogus-universitesi.svg",
      },
      {
        title: "Ön Lisans, Bilgisayar Programcılığı",
        org: "İstanbul Üniversitesi",
        period: "Eki 2023 — Devam ediyor",
        meta: "Bilgisayar Teknolojileri · İstanbul, Türkiye",
        active: true,
        logo: "/assets/logos/istanbul-universitesi.svg",
      },
    ],
    volunteeringHeading: "Gönüllü Çalışma",
    volunteering: [
      {
        title: "GDG On Campus Doğuş University",
        org: "Google Developer Groups",
        period: "Eki 2025 — Tem 2026",
        meta: "Bilim ve Teknoloji",
        logo: "/assets/logos/gdg-on-campus.svg",
        subRoles: [
          {
            title: "Team Leader",
            type: "Gönüllü",
            period: "Şub 2026 — Tem 2026 · 6 ay",
          },
          {
            title: "Core Team Member",
            type: "Gönüllü",
            period: "Eki 2025 — Şub 2026 · 5 ay",
          },
        ],
      },
    ],
    languagesHeading: "Diller",
    languages: [
      {
        code: "TR",
        name: "Türkçe",
        badge: "Ana Dil",
        proficiency: "Ana dil veya ikinci dil yetkinliği",
        level: 3,
      },
      {
        code: "EN",
        name: "İngilizce",
        badge: "Profesyonel",
        proficiency: "Profesyonel çalışma yetkinliği",
        level: 2,
      },
      {
        code: "DE",
        name: "Almanca",
        badge: "Başlangıç",
        proficiency: "Başlangıç düzeyinde yetkinlik",
        level: 1,
      },
    ],
  },
  en: {
    role: "Software Developer",
    bio: "Software Engineering student at Doğuş University and Computer Programming student at Istanbul University. Focused on modern web development and applied AI software—building fast, maintainable digital products across frontend and backend layers with Node.js, React, Next.js, JavaScript, and TypeScript.",
    highlightsAria: "Focus areas and engineering approach",
    highlights: [
      {
        eyebrow: "01 / FOCUS AREAS",
        title: "Modern Web & Applied AI",
        description:
          "High-performance web applications, generative AI (LLM) integrations, and clean API architectures.",
        tags: ["Frontend & Backend", "AI / LLM Apps", "REST API"],
      },
      {
        eyebrow: "02 / TECH STACK",
        title: "Frontend & Backend Development",
        description:
          "Modern stack prioritizing Node.js, React, and Next.js—scalable frontend interfaces and backend services with JavaScript and TypeScript.",
        tags: ["Node.js", "React", "Next.js", "TypeScript"],
      },
      {
        eyebrow: "03 / APPROACH",
        title: "Clarity, Speed & Community",
        description:
          "Readable code standards, performance-minded caching, and open-source knowledge sharing.",
        tags: ["Clean Code", "Web Vitals", "Open Source"],
      },
    ],
    historyAria: "Experience, education, and volunteering",
    experienceHeading: "Experience",
    experience: [
      {
        title: "Data Entry Operator",
        org: "AsyaLogic · Freelancer",
        period: "Nov 2026 — Present",
        location: "Ataşehir, Istanbul, Türkiye · On-site",
        active: true,
        logo: "/assets/logos/asyalogic.svg",
        logoStyle: "boost",
      },
      {
        title: "Airport Service",
        org: "WISAG · Full-time",
        period: "Jul 2026 — Sep 2026",
        location: "Frankfurt am Main, Hesse, Germany · On-site",
        logo: "/assets/logos/wisag.svg",
      },
      {
        title: "WMS Consultant",
        org: "İdealog Lojistik Bilişim Çözümleri AŞ",
        period: "Oct 2025 — Jul 2026",
        location: "Kartal, Istanbul, Türkiye · Hybrid",
        logo: "/assets/logos/idealog.svg",
        logoStyle: "wide",
        subRoles: [
          {
            title: "WMS Consultant",
            type: "Part-time",
            period: "Feb 2026 — Jul 2026 · 6 mos",
          },
          {
            title: "WMS Consultant",
            type: "Intern",
            period: "Oct 2025 — Feb 2026 · 5 mos",
          },
        ],
      },
      {
        title: "Help Desk Officer",
        org: "Pavo Group · Intern",
        period: "Jul 2025 — Aug 2025",
        location: "Pendik, Istanbul, Türkiye · On-site",
        logo: "/assets/logos/pavo-group.svg",
      },
    ],
    educationHeading: "Education",
    education: [
      {
        title: "Bachelor's Degree, Software Engineering",
        org: "Doğuş University",
        period: "Oct 2023 — Present",
        meta: "Faculty of Engineering · Istanbul, Türkiye",
        active: true,
        logo: "/assets/logos/dogus-universitesi.svg",
      },
      {
        title: "Associate's Degree, Computer Programming",
        org: "Istanbul University",
        period: "Oct 2023 — Present",
        meta: "Computer Technologies · Istanbul, Türkiye",
        active: true,
        logo: "/assets/logos/istanbul-universitesi.svg",
      },
    ],
    volunteeringHeading: "Volunteering",
    volunteering: [
      {
        title: "GDG On Campus Doğuş University",
        org: "Google Developer Groups",
        period: "Oct 2025 — Jul 2026",
        meta: "Science & Technology",
        logo: "/assets/logos/gdg-on-campus.svg",
        subRoles: [
          {
            title: "Team Leader",
            type: "Volunteer",
            period: "Feb 2026 — Jul 2026 · 6 mos",
          },
          {
            title: "Core Team Member",
            type: "Volunteer",
            period: "Oct 2025 — Feb 2026 · 5 mos",
          },
        ],
      },
    ],
    languagesHeading: "Languages",
    languages: [
      {
        code: "TR",
        name: "Turkish",
        badge: "Native",
        proficiency: "Native or bilingual proficiency",
        level: 3,
      },
      {
        code: "EN",
        name: "English",
        badge: "Professional",
        proficiency: "Professional working proficiency",
        level: 2,
      },
      {
        code: "DE",
        name: "German",
        badge: "Elementary",
        proficiency: "Elementary proficiency",
        level: 1,
      },
    ],
  },
  de: {
    role: "Softwareentwickler",
    bio: "Student des Software Engineerings an der Doğuş-Universität und der Computerprogrammierung an der Universität Istanbul. Mein Schwerpunkt liegt auf moderner Webentwicklung und KI-gestützten Anwendungen – mit Node.js, React, Next.js, JavaScript und TypeScript entwickle ich schnelle, wartbare digitale Produkte über Frontend und Backend hinweg.",
    highlightsAria: "Schwerpunkte und Arbeitsweise",
    highlights: [
      {
        eyebrow: "01 / SCHWERPUNKTE",
        title: "Modernes Web & KI",
        description:
          "Performante Webanwendungen, generative KI-Integrationen (LLM) und klar strukturierte API-Schichten.",
        tags: ["Frontend & Backend", "KI / LLM-Apps", "REST API"],
      },
      {
        eyebrow: "02 / TECHNOLOGIE-STACK",
        title: "Frontend- & Backend-Entwicklung",
        description:
          "Moderner Stack mit Fokus auf Node.js, React und Next.js – skalierbare Frontend-Oberflächen und Backend-Dienste mit JavaScript und TypeScript.",
        tags: ["Node.js", "React", "Next.js", "TypeScript"],
      },
      {
        eyebrow: "03 / ARBEITSWEISE",
        title: "Klarheit, Tempo & Community",
        description:
          "Lesbare Code-Standards, durchdachtes Caching und offener Wissensaustausch in der Community.",
        tags: ["Clean Code", "Web Vitals", "Open Source"],
      },
    ],
    historyAria: "Berufserfahrung, Ausbildung und Ehrenamt",
    experienceHeading: "Berufserfahrung",
    experience: [
      {
        title: "Datenerfasser",
        org: "AsyaLogic · Freiberuflich",
        period: "Nov. 2026 — Heute",
        location: "Ataşehir, Istanbul, Türkei · Vor Ort",
        active: true,
        logo: "/assets/logos/asyalogic.svg",
        logoStyle: "boost",
      },
      {
        title: "Flughafenservice",
        org: "WISAG · Vollzeit",
        period: "Juli 2026 — Sept. 2026",
        location: "Frankfurt am Main, Hessen, Deutschland · Vor Ort",
        logo: "/assets/logos/wisag.svg",
      },
      {
        title: "WMS Beratung",
        org: "İdealog Lojistik Bilişim Çözümleri AŞ",
        period: "Okt. 2025 — Juli 2026",
        location: "Kartal, Istanbul, Türkei · Hybrid",
        logo: "/assets/logos/idealog.svg",
        logoStyle: "wide",
        subRoles: [
          {
            title: "WMS Beratung",
            type: "Teilzeit",
            period: "Feb. 2026 — Juli 2026 · 6 Monate",
          },
          {
            title: "WMS Beratung",
            type: "Praktikant",
            period: "Okt. 2025 — Feb. 2026 · 5 Monate",
          },
        ],
      },
      {
        title: "IT Support",
        org: "Pavo Group · Praktikant",
        period: "Juli 2025 — Aug. 2025",
        location: "Pendik, Istanbul, Türkei · Vor Ort",
        logo: "/assets/logos/pavo-group.svg",
      },
    ],
    educationHeading: "Ausbildung",
    education: [
      {
        title: "Bachelorabschluss, Software Engineering",
        org: "Doğuş-Universität",
        period: "Okt. 2023 — Heute",
        meta: "Ingenieurfakultät · Istanbul, Türkei",
        active: true,
        logo: "/assets/logos/dogus-universitesi.svg",
      },
      {
        title: "Associate Degree, Computer Programming",
        org: "Universität Istanbul",
        period: "Okt. 2023 — Heute",
        meta: "Computertechnologien · Istanbul, Türkei",
        active: true,
        logo: "/assets/logos/istanbul-universitesi.svg",
      },
    ],
    volunteeringHeading: "Ehrenamtliches Engagement",
    volunteering: [
      {
        title: "GDG On Campus Doğuş University",
        org: "Google Developer Groups",
        period: "Okt. 2025 — Juli 2026",
        meta: "Wissenschaft & Technologie",
        logo: "/assets/logos/gdg-on-campus.svg",
        subRoles: [
          {
            title: "Team Leader",
            type: "Ehrenamtlich",
            period: "Feb. 2026 — Juli 2026 · 6 Monate",
          },
          {
            title: "Core Team Member",
            type: "Ehrenamtlich",
            period: "Okt. 2025 — Feb. 2026 · 5 Monate",
          },
        ],
      },
    ],
    languagesHeading: "Sprachen",
    languages: [
      {
        code: "TR",
        name: "Türkisch",
        badge: "Muttersprache",
        proficiency: "Muttersprache oder zweisprachig",
        level: 3,
      },
      {
        code: "EN",
        name: "Englisch",
        badge: "Beruflich",
        proficiency: "Berufliche Arbeitskenntnisse",
        level: 2,
      },
      {
        code: "DE",
        name: "Deutsch",
        badge: "Grundstufe",
        proficiency: "Grundkenntnisse",
        level: 1,
      },
    ],
  },
};

/* ==========================================================================
   CONTACT PAGE DATA (Active Form Submission to berataydiniletisim@gmail.com)
   ========================================================================== */

export const contactPageCopy: Record<
  Locale,
  {
    title: string;
    lead: string;
    channelsHeading: string;
    copyLabel: string;
    copiedLabel: string;
    copyError: string;
    locationLabel: string;
    topicsHeading: string;
    topics: { key: "code" | "notes" | "community"; title: string; text: string }[];
    formHeading: string;
    formLead: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topicPlaceholder: string;
    topicOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    footerHint: string;
    sendingLabel: string;
    submitLabel: string;
    sentLabel: string;
    successMessage: string;
    errorMessage: string;
    rateLimitMessage: string;
  }
> = {
  tr: {
    title: "İletişim",
    lead: "Açık kaynak projelerim, teknik yayınlarım, modern web geliştirme ve yapay zeka çalışmaları üzerine görüşmek için doğrudan iletişime geçebilirsiniz.",
    channelsHeading: "İletişim Kanalları",
    copyLabel: "Kopyala",
    copiedLabel: "Kopyalandı",
    copyError: "Kopyalama başarısız. E-posta adresine tıklayarak yazabilirsiniz.",
    locationLabel: "İstanbul, TR",
    topicsHeading: "İletişim Başlıkları",
    topics: [
      {
        key: "code",
        title: "Açık Kaynak & Web Projeleri",
        text: "GitHub'da paylaştığım Node.js, React, Next.js, JavaScript ve TypeScript projeleri üzerine teknik sorular veya katkılar.",
      },
      {
        key: "notes",
        title: "Yapay Zeka & Teknik Yazılar",
        text: "Blogda ele aldığım modern web mimarisi, yapay zeka entegrasyonları ve yazılım mühendisliği notları üzerine görüşler.",
      },
      {
        key: "community",
        title: "Topluluk & Profesyonel Ağ",
        text: "Geliştirici toplulukları, teknoloji etkinlikleri, bilgi paylaşımı veya tanışmak için her zaman yazabilirsiniz.",
      },
    ],
    formHeading: "Mesaj Gönderin",
    formLead:
      "Formu doldurarak doğrudan mesaj bırakabilirsiniz; iletiniz anında e-posta kutuma düşer.",
    nameLabel: "Ad Soyad",
    namePlaceholder: "Örn. Ahmet Yılmaz",
    emailLabel: "E-posta",
    emailPlaceholder: "ornek@eposta.com",
    topicLabel: "Konu",
    topicPlaceholder: "Bir konu seçiniz",
    topicOptions: [
      "Merhaba & Tanışma",
      "Projeler & Açık Kaynak",
      "Web Geliştirme & Yapay Zeka",
      "Blog & Teknik Yazılar",
      "Topluluk & Etkinlik",
    ],
    messageLabel: "Mesaj",
    messagePlaceholder:
      "Paylaşmak istediğiniz düşünceleri, sorunuzu veya mesajınızı buraya yazabilirsiniz...",
    footerHint: "Mesajınız doğrudan iletişim kutuma güvenle iletilir.",
    sendingLabel: "Gönderiliyor...",
    submitLabel: "Mesajı Gönder",
    sentLabel: "Gönderildi",
    successMessage: "Mesajınız başarıyla iletildi. En kısa sürede dönüş yapacağım.",
    errorMessage: "Gönderim sırasında bir sorun oluştu. Lütfen alanları kontrol edip tekrar deneyin.",
    rateLimitMessage: "Çok fazla istek gönderildi. Lütfen bir dakika sonra tekrar deneyin.",
  },
  en: {
    title: "Contact",
    lead: "Reach out directly regarding my open-source projects, technical publications, modern web engineering, or applied AI work.",
    channelsHeading: "Direct Channels",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    copyError: "Copy failed. You can click the email address directly.",
    locationLabel: "Istanbul, TR",
    topicsHeading: "Topics to Connect On",
    topics: [
      {
        key: "code",
        title: "Open Source & Web Projects",
        text: "Technical questions, feedback, or contributions around my Node.js, React, Next.js, JavaScript, and TypeScript repositories.",
      },
      {
        key: "notes",
        title: "Applied AI & Technical Notes",
        text: "Discussions around modern web architecture, LLM integration patterns, and software engineering articles.",
      },
      {
        key: "community",
        title: "Community & Professional Network",
        text: "Developer communities, technology events, engineering exchanges, or professional networking.",
      },
    ],
    formHeading: "Send a Message",
    formLead:
      "Fill out the form below to send a message directly to my inbox.",
    nameLabel: "Full Name",
    namePlaceholder: "e.g. Alex Morgan",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    topicLabel: "Topic",
    topicPlaceholder: "Choose a topic",
    topicOptions: [
      "Hello & Networking",
      "Projects & Open Source",
      "Web Development & AI",
      "Blog & Technical Notes",
      "Community & Events",
    ],
    messageLabel: "Message",
    messagePlaceholder:
      "Write your thoughts, question, or message here...",
    footerHint: "Your message is delivered directly to my inbox.",
    sendingLabel: "Sending...",
    submitLabel: "Send Message",
    sentLabel: "Message Sent",
    successMessage: "Your message has been sent! Thank you for reaching out.",
    errorMessage: "Something went wrong while sending. Please check your details and try again.",
    rateLimitMessage: "Too many requests. Please wait a minute and try again.",
  },
  de: {
    title: "Kontakt",
    lead: "Nehmen Sie direkt Kontakt auf – zu meinen Open-Source-Projekten, Fachbeiträgen, moderner Webentwicklung oder KI-Anwendungen.",
    channelsHeading: "Direkte Kanäle",
    copyLabel: "Kopieren",
    copiedLabel: "Kopiert",
    copyError: "Kopieren fehlgeschlagen. Klicke direkt auf die E-Mail-Adresse.",
    locationLabel: "Istanbul, TR",
    topicsHeading: "Gesprächsthemen",
    topics: [
      {
        key: "code",
        title: "Open Source & Webprojekte",
        text: "Technische Fragen, Feedback oder Beiträge zu meinen Node.js-, React-, Next.js-, JavaScript- und TypeScript-Repositories.",
      },
      {
        key: "notes",
        title: "KI & Fachbeiträge",
        text: "Austausch über Themen aus meinen Artikeln zu Webarchitektur, LLM-Integrationen und Software-Engineering.",
      },
      {
        key: "community",
        title: "Community & Netzwerk",
        text: "Entwickler-Communities, Technologie-Events, fachlicher Austausch oder berufliche Vernetzung.",
      },
    ],
    formHeading: "Nachricht senden",
    formLead:
      "Über das Formular kannst du mir direkt eine Nachricht in mein Postfach senden.",
    nameLabel: "Name",
    namePlaceholder: "z. B. Max Mustermann",
    emailLabel: "E-Mail",
    emailPlaceholder: "name@beispiel.de",
    topicLabel: "Thema",
    topicPlaceholder: "Thema auswählen",
    topicOptions: [
      "Hallo & Vernetzung",
      "Projekte & Open Source",
      "Webentwicklung & KI",
      "Blog & Fachartikel",
      "Community & Events",
    ],
    messageLabel: "Nachricht",
    messagePlaceholder:
      "Schreibe hier deine Gedanken, deine Frage oder deine Nachricht...",
    footerHint: "Deine Nachricht wird direkt an mein Postfach übermittelt.",
    sendingLabel: "Wird gesendet...",
    submitLabel: "Nachricht senden",
    sentLabel: "Gesendet",
    successMessage: "Deine Nachricht wurde erfolgreich gesendet. Vielen Dank!",
    errorMessage: "Beim Senden ist ein Fehler aufgetreten. Bitte prüfe deine Angaben.",
    rateLimitMessage: "Zu viele Anfragen. Bitte versuche es in einer Minute erneut.",
  },
};

/* ==========================================================================
   HOME SECTIONS COPY (Polished Web Engineering & AI Focus — TR / EN / DE)
   ========================================================================== */

export const homeSectionsCopy: Record<
  Locale,
  {
    dotsAria: string;
    dotLabels: [string, string, string, string, string];
    scrollTopLabel: string;
    about: {
      heading: string;
      lead: string;
      focus: [
        { tag: string; title: string; text: string },
        { tag: string; title: string; text: string },
      ];
      principles: [
        { tag: string; title: string; text: string },
        { tag: string; title: string; text: string },
        { tag: string; title: string; text: string },
      ];
      linkLabel: string;
    };
    projects: {
      heading: string;
      lead: string;
      linkLabel: string;
    };
    blog: {
      heading: string;
      lead: string;
      openPreview: string;
      linkLabel: string;
    };
    contact: {
      heading: string;
      lead: string;
      primaryLabel: string;
    };
  }
> = {
  tr: {
    dotsAria: "Ana sayfa bölümleri",
    dotLabels: ["Ana sayfa", "Hakkımda", "Projeler", "Blog", "İletişim"],
    scrollTopLabel: "Sayfanın en üstüne çık",
    about: {
      heading: "Web mühendisliği ve yapay zeka ekseninde sürdürülebilir yazılım mimarisi.",
      lead: "Ön yüz ve arka uç katmanlarını bütüncül bir mühendislik disipliniyle ele alıyor; Node.js, React ve Next.js merkezli modern web teknolojilerini yapay zeka entegrasyonlarıyla birleştirerek yüksek performanslı dijital ürünler geliştiriyorum.",
      focus: [
        {
          tag: "FRONTEND & BACKEND",
          title: "Modern Web Geliştirme",
          text: "Node.js, React ve Next.js önceliğinde; JavaScript ve TypeScript ile hızlı, erişilebilir ve ölçeklenebilir web uygulamaları.",
        },
        {
          tag: "YAPAY ZEKA & SERVİS",
          title: "AI Entegrasyonları & API",
          text: "Node.js tabanlı servis katmanları, büyük dil modeli (LLM) akışları ve veri odaklı akıllı ürün mimarileri.",
        },
      ],
      principles: [
        {
          tag: "MİMARİ STANDART",
          title: "Temiz & Modüler Kod",
          text: "JavaScript ve TypeScript ekosisteminde öngörülebilir veri akışı, modüler bileşen yapısı ve uzun ömürlü kod kalitesi.",
        },
        {
          tag: "PERFORMANS",
          title: "Hız & Ölçeklenebilirlik",
          text: "Optimize edilmiş sunucu taraflı render, dengeli önbellek stratejileri ve her cihazda akıcı kullanıcı deneyimi.",
        },
        {
          tag: "TEKNOLOJİ VİZYONU",
          title: "Üretken AI & Otomasyon",
          text: "Yapay zeka yeteneklerini web uygulamalarının doğal, güvenilir ve değer üreten bir katmanı olarak konumlandıran yaklaşım.",
        },
      ],
      linkLabel: "Hakkımda sayfasını inceleyin",
    },
    projects: {
      heading: "Mimari yaklaşımdan çalışan yazılım ürünlerine.",
      lead: "Node.js, React, Next.js, TypeScript ve yapay zeka entegrasyonlarıyla geliştirdiğim açık kaynak yazılım projeleri.",
      linkLabel: "Tüm projeleri görün",
    },
    blog: {
      heading: "Web mimarisi ve yapay zeka üzerine teknik yayınlar.",
      lead: "Node.js, React, Next.js, TypeScript ve modern web uygulamalarında yapay zeka entegrasyonları üzerine mühendislik notları.",
      openPreview: "Makaleyi incele",
      linkLabel: "Blog sayfasına gidin",
    },
    contact: {
      heading: "İletişime geçin.",
      lead: "Açık kaynak projeler, teknik yayınlar, modern web mimarisi ve yapay zeka çalışmaları üzerine doğrudan mesaj gönderebilirsiniz.",
      primaryLabel: "İletişim sayfası",
    },
  },
  en: {
    dotsAria: "Homepage sections",
    dotLabels: ["Home", "About", "Projects", "Blog", "Contact"],
    scrollTopLabel: "Scroll back to top",
    about: {
      heading: "Sustainable software architecture across web engineering and applied AI.",
      lead: "Approaching frontend and backend layers as a unified engineering discipline—combining Node.js, React, and Next.js web architectures with practical AI integrations to deliver high-performance digital products.",
      focus: [
        {
          tag: "FRONTEND & BACKEND",
          title: "Modern Web Development",
          text: "Fast, accessible, and scalable web applications prioritizing Node.js, React, and Next.js with JavaScript and TypeScript.",
        },
        {
          tag: "APPLIED AI & SERVICES",
          title: "AI Integrations & APIs",
          text: "Node.js service layers, large language model (LLM) pipelines, and structured data-driven application workflows.",
        },
      ],
      principles: [
        {
          tag: "ENGINEERING STANDARD",
          title: "Clean & Modular Code",
          text: "Predictable data contracts across JavaScript and TypeScript, modular component architecture, and maintainable code quality.",
        },
        {
          tag: "PERFORMANCE",
          title: "Speed & Scalability",
          text: "Optimized server-side rendering, lean caching strategies, and responsive user experiences across every screen.",
        },
        {
          tag: "TECHNOLOGY VISION",
          title: "Generative AI & Automation",
          text: "Integrating AI capabilities natively into web platforms where they deliver measurable speed, reliability, and clarity.",
        },
      ],
      linkLabel: "Explore the About page",
    },
    projects: {
      heading: "From architectural design to production software.",
      lead: "Open-source software projects engineered with Node.js, React, Next.js, TypeScript, and practical AI integrations.",
      linkLabel: "View all projects",
    },
    blog: {
      heading: "Technical publications on web architecture and AI.",
      lead: "Engineering notes covering Node.js, React, Next.js, TypeScript, and modern AI web application design.",
      openPreview: "Read preview",
      linkLabel: "Visit the Blog page",
    },
    contact: {
      heading: "Get in touch.",
      lead: "Connect directly regarding open-source projects, technical publications, modern web engineering, and AI.",
      primaryLabel: "Contact page",
    },
  },
  de: {
    dotsAria: "Startseiten-Abschnitte",
    dotLabels: ["Startseite", "Über mich", "Projekte", "Blog", "Kontakt"],
    scrollTopLabel: "Nach oben scrollen",
    about: {
      heading: "Nachhaltige Softwarearchitektur zwischen Web-Engineering und KI.",
      lead: "Ich verbinde Frontend- und Backend-Entwicklung zu einer ganzheitlichen Ingenieurdisziplin – auf Basis von Node.js, React und Next.js sowie praxisnahen KI-Integrationen entstehen performante digitale Produkte.",
      focus: [
        {
          tag: "FRONTEND & BACKEND",
          title: "Moderne Webentwicklung",
          text: "Schnelle, barrierefreie und skalierbare Webanwendungen mit Fokus auf Node.js, React und Next.js sowie JavaScript und TypeScript.",
        },
        {
          tag: "KI & SERVICES",
          title: "KI-Integrationen & APIs",
          text: "Node.js-Service-Schichten, Einbindung großer Sprachmodelle (LLMs) und strukturierte, datengetriebene Workflows.",
        },
      ],
      principles: [
        {
          tag: "ARCHITEKTUR",
          title: "Sauberer & Modularer Code",
          text: "Vorhersehbare Datenflüsse mit JavaScript und TypeScript, modulare Komponenten und langfristig wartbare Codequalität.",
        },
        {
          tag: "PERFORMANCE",
          title: "Geschwindigkeit & Skalierung",
          text: "Optimiertes Server-Side Rendering, schlanke Caching-Strategien und flüssige Nutzererlebnisse auf allen Geräten.",
        },
        {
          tag: "TECHNOLOGIE-VISION",
          title: "Generative KI & Automatisierung",
          text: "KI-Funktionen gezielt und verlässlich als wertschöpfende Schicht moderner Webplattformen einsetzen.",
        },
      ],
      linkLabel: "Seite Über mich ansehen",
    },
    projects: {
      heading: "Von klarer Architektur zu produktiver Software.",
      lead: "Open-Source-Softwareprojekte mit Schwerpunkt auf Node.js, React, Next.js, TypeScript und praxisnahen KI-Integrationen.",
      linkLabel: "Alle Projekte ansehen",
    },
    blog: {
      heading: "Fachbeiträge zu Webarchitektur und künstlicher Intelligenz.",
      lead: "Technische Analysen zu Node.js, React, Next.js, TypeScript und KI-gestützter Webentwicklung.",
      openPreview: "Artikel lesen",
      linkLabel: "Zum Blog wechseln",
    },
    contact: {
      heading: "Kontakt aufnehmen.",
      lead: "Schreiben Sie mir direkt zu Open-Source-Projekten, Fachbeiträgen, moderner Webarchitektur und KI-Entwicklung.",
      primaryLabel: "Kontaktseite",
    },
  },
};
