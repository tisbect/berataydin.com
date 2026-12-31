import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { HomePage } from "@/components/pages/home-page";
import {
  findBlogPostBySlug,
  getAllLocalizedBlogStaticParams,
  getBlogPostAlternatePaths,
  getRelatedBlogPosts,
} from "@/lib/data/blog";
import {
  pageKeywordsByLocale,
  pageMetaByLocale,
  type Locale,
} from "@/lib/data/portfolio";
import {
  getPagePath,
  LOCALES,
  PAGE_SLUGS,
  resolvePageFromSegment,
  type SitePage,
} from "@/lib/routes";

const ogLocaleMap: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
  de: "de_DE",
};

const ALL_PAGES: SitePage[] = ["home", "about", "projects", "blog", "contact"];

export function generateStaticParams() {
  const sectionParams = LOCALES.flatMap((locale) =>
    ALL_PAGES.map((page) => {
      const segment = PAGE_SLUGS[locale][page];
      return segment ? { locale, slug: [segment] } : { locale };
    }),
  );
  const blogParams = getAllLocalizedBlogStaticParams();
  return [...sectionParams, ...blogParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { locale, slug = [] } = await params;

  if (!LOCALES.includes(locale as Locale)) {
    return {
      title: "404 — Berat Aydın",
      description: "Aradığınız sayfa bulunamadı.",
      robots: { index: false, follow: false },
    };
  }

  const validLocale = locale as Locale;

  // Blog makale sayfası: /[locale]/blog/[postSlug]
  if (slug.length === 2 && slug[0].toLowerCase() === "blog") {
    const match = findBlogPostBySlug(slug[1], validLocale);
    if (!match) {
      return {
        title: "404 — Berat Aydın",
        description: "Aradığınız sayfa bulunamadı.",
        robots: { index: false, follow: false },
      };
    }

    const { post } = match;
    const alternates = getBlogPostAlternatePaths(post.id);
    const title = `${post.title} — Berat Aydın`;

    return {
      title,
      description: post.excerpt,
      keywords: [
        ...pageKeywordsByLocale[validLocale],
        post.category,
        post.title,
      ],
      alternates: {
        canonical: alternates[validLocale],
        languages: {
          tr: alternates.tr,
          en: alternates.en,
          de: alternates.de,
          "x-default": alternates.en,
        },
      },
      openGraph: {
        type: "article",
        siteName: "Berat Aydın",
        locale: ogLocaleMap[validLocale],
        alternateLocale: LOCALES.filter((l) => l !== validLocale).map(
          (l) => ogLocaleMap[l],
        ),
        title,
        description: post.excerpt,
        url: alternates[validLocale],
        publishedTime: `${post.publishedIso}T00:00:00.000Z`,
        modifiedTime: `${post.publishedIso}T00:00:00.000Z`,
        section: post.category,
        authors: ["Berat Aydın"],
        images: [
          {
            url: "/assets/brand/social-preview.png",
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        creator: "@tisbect",
        title,
        description: post.excerpt,
        images: ["/assets/brand/social-preview.png"],
      },
    };
  }

  if (slug.length > 1) {
    return {
      title: "404 — Berat Aydın",
      description: "Aradığınız sayfa bulunamadı.",
      robots: { index: false, follow: false },
    };
  }

  const pageKey = resolvePageFromSegment(slug[0] ?? "");
  if (!pageKey) {
    return {
      title: "404 — Berat Aydın",
      description: "Aradığınız sayfa bulunamadı.",
      robots: { index: false, follow: false },
    };
  }

  const meta = pageMetaByLocale[validLocale][pageKey];
  const canonicalPath = getPagePath(validLocale, pageKey);

  return {
    title: meta.title,
    description: meta.description,
    keywords: pageKeywordsByLocale[validLocale],
    alternates: {
      canonical: canonicalPath,
      languages: {
        tr: getPagePath("tr", pageKey),
        en: getPagePath("en", pageKey),
        de: getPagePath("de", pageKey),
        "x-default": getPagePath("en", pageKey),
      },
    },
    openGraph: {
      type: "website",
      siteName: "Berat Aydın",
      locale: ogLocaleMap[validLocale],
      alternateLocale: LOCALES.filter((l) => l !== validLocale).map(
        (l) => ogLocaleMap[l],
      ),
      title: meta.title,
      description: meta.description,
      url: canonicalPath,
      images: [
        {
          url: "/assets/brand/social-preview.png",
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@tisbect",
      title: meta.title,
      description: meta.description,
      images: ["/assets/brand/social-preview.png"],
    },
  };
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}) {
  const { locale, slug = [] } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const typedLocale = locale as Locale;

  // Blog makale sayfası: /[locale]/blog/[postSlug]
  if (slug.length === 2 && slug[0].toLowerCase() === "blog") {
    const match = findBlogPostBySlug(slug[1], typedLocale);
    if (!match) notFound();
    return (
      <PageShell
        page="blog-post"
        locale={typedLocale}
        post={match.post}
        relatedPosts={getRelatedBlogPosts(match.post.id, typedLocale)}
      />
    );
  }

  if (slug.length > 1) notFound();

  const pageKey = resolvePageFromSegment(slug[0] ?? "");
  if (!pageKey) notFound();

  if (pageKey === "home") {
    return <HomePage locale={typedLocale} />;
  }
  return <PageShell page={pageKey} locale={typedLocale} />;
}
