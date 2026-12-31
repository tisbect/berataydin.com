import type { Locale } from "@/lib/data/portfolio";

export type SitePage = "home" | "about" | "projects" | "blog" | "contact";

export const LOCALES: readonly Locale[] = ["tr", "en", "de"] as const;

export const PAGE_SLUGS: Record<Locale, Record<SitePage, string>> = {
  tr: {
    home: "",
    about: "hakkimda",
    projects: "projeler",
    blog: "blog",
    contact: "iletisim",
  },
  en: {
    home: "",
    about: "about",
    projects: "projects",
    blog: "blog",
    contact: "contact",
  },
  de: {
    home: "",
    about: "uber-mich",
    projects: "projekte",
    blog: "blog",
    contact: "kontakt",
  },
};

const ALIAS_TO_PAGE: Record<string, SitePage> = {
  "": "home",
  about: "about",
  hakkimda: "about",
  "uber-mich": "about",
  "ueber-mich": "about",
  projects: "projects",
  projeler: "projects",
  projekte: "projects",
  blog: "blog",
  contact: "contact",
  iletisim: "contact",
  kontakt: "contact",
};

export function getPagePath(locale: Locale, page: SitePage): string {
  const slug = PAGE_SLUGS[locale][page];
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}

export function resolvePageFromSegment(segment: string): SitePage | null {
  const normalized = segment.trim().toLowerCase();
  return ALIAS_TO_PAGE[normalized] ?? null;
}

export function isCanonicalSegmentForLocale(
  locale: Locale,
  segment: string,
): boolean {
  const page = resolvePageFromSegment(segment);
  if (!page) return false;
  return PAGE_SLUGS[locale][page] === segment;
}

export function toSeoSlug(input: string): string {
  const charMap: Record<string, string> = {
    ç: "c",
    Ç: "c",
    ğ: "g",
    Ğ: "g",
    ı: "i",
    İ: "i",
    I: "i",
    ö: "o",
    Ö: "o",
    ş: "s",
    Ş: "s",
    ü: "u",
    Ü: "u",
    ä: "a",
    Ä: "a",
    ß: "ss",
  };

  return input
    .replace(/[çÇğĞıİIöÖşŞüÜäÄß]/g, (ch) => charMap[ch] ?? ch)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/next\.js/g, "nextjs")
    .replace(/node\.js/g, "nodejs")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}
