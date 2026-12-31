import type { MetadataRoute } from "next";
import {
  getAllBlogPosts,
  getBlogPostAlternatePaths,
} from "@/lib/data/blog";
import { getPagePath, LOCALES, type SitePage } from "@/lib/routes";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://berataydin.com";

const PAGE_ENTRIES: {
  page: SitePage;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}[] = [
  { page: "home", changeFrequency: "weekly", priority: 1.0 },
  { page: "about", changeFrequency: "monthly", priority: 0.9 },
  { page: "projects", changeFrequency: "weekly", priority: 0.9 },
  { page: "blog", changeFrequency: "weekly", priority: 0.85 },
  { page: "contact", changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2027-01-01T00:00:00.000Z");

  const pageItems: MetadataRoute.Sitemap = PAGE_ENTRIES.flatMap((entry) => {
    const languages = {
      ...Object.fromEntries(
        LOCALES.map((loc) => [loc, `${SITE_URL}${getPagePath(loc, entry.page)}`]),
      ),
      "x-default": `${SITE_URL}${getPagePath("en", entry.page)}`,
    };

    return LOCALES.map((locale) => ({
      url: `${SITE_URL}${getPagePath(locale, entry.page)}`,
      lastModified,
      changeFrequency: entry.changeFrequency,
      priority:
        locale === "tr"
          ? entry.priority
          : Number((entry.priority - 0.05).toFixed(2)),
      alternates: { languages },
    }));
  });

  const blogItems: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    getAllBlogPosts(locale).map((post) => {
      const alternates = getBlogPostAlternatePaths(post.id);
      return {
        url: `${SITE_URL}${alternates[locale]}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: locale === "tr" ? 0.8 : 0.75,
        alternates: {
          languages: {
            tr: `${SITE_URL}${alternates.tr}`,
            en: `${SITE_URL}${alternates.en}`,
            de: `${SITE_URL}${alternates.de}`,
            "x-default": `${SITE_URL}${alternates.en}`,
          },
        },
      };
    }),
  );

  return [...pageItems, ...blogItems];
}
