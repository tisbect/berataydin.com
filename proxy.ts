import { NextRequest, NextResponse } from "next/server";
import { findBlogPostBySlug } from "@/lib/data/blog";
import type { Locale } from "@/lib/data/portfolio";
import {
  getPagePath,
  LOCALES,
  PAGE_SLUGS,
  resolvePageFromSegment,
} from "@/lib/routes";

function fromAcceptLanguage(value: string | null): Locale {
  const preferredList = (value ?? "")
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase())
    .filter((entry): entry is string => Boolean(entry));

  for (const lang of preferredList) {
    if (lang === "tr" || lang.startsWith("tr-")) return "tr";
    if (lang === "de" || lang.startsWith("de-")) return "de";
    if (lang === "en" || lang.startsWith("en-")) return "en";
  }
  return "en";
}

function rewriteNotFound(request: NextRequest) {
  const notFoundUrl = request.nextUrl.clone();
  notFoundUrl.pathname = "/_not-found";
  return NextResponse.rewrite(notFoundUrl, { status: 404 });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/") ||
    pathname === "/favicon.ico" ||
    /\.[^/]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0] ?? "";

  if (LOCALES.includes(firstSegment as Locale)) {
    const locale = firstSegment as Locale;
    const rest = segments.slice(1);

    // Ana sayfa: /tr, /en, /de
    if (rest.length === 0) {
      return NextResponse.next();
    }

    // Tek segmentli sayfalar: /tr/hakkimda, /en/about, /de/uber-mich vb.
    if (rest.length === 1) {
      const resolvedPage = resolvePageFromSegment(rest[0]);
      if (!resolvedPage) return rewriteNotFound(request);

      const canonicalSegment = PAGE_SLUGS[locale][resolvedPage];
      if (rest[0] !== canonicalSegment) {
        const dest = request.nextUrl.clone();
        dest.pathname = getPagePath(locale, resolvedPage);
        return NextResponse.redirect(dest, 308);
      }
      return NextResponse.next();
    }

    // Blog makale rotaları: /tr/blog/<turkce-ascii-slug>, /en/blog/<en-slug>, /de/blog/<de-slug>
    if (rest.length === 2 && rest[0].toLowerCase() === "blog") {
      const match = findBlogPostBySlug(rest[1], locale);
      if (!match) return rewriteNotFound(request);

      if (rest[1] !== match.canonicalSlug) {
        const dest = request.nextUrl.clone();
        dest.pathname = `/${locale}/blog/${match.canonicalSlug}`;
        return NextResponse.redirect(dest, 308);
      }
      return NextResponse.next();
    }

    return rewriteNotFound(request);
  }

  const remembered = request.cookies.get("site-locale")?.value;
  const locale: Locale = LOCALES.includes(remembered as Locale)
    ? (remembered as Locale)
    : fromAcceptLanguage(request.headers.get("accept-language"));

  // Kök veya dil öneksiz geçerli sayfaları kanonik dilli URL'ye yönlendir
  if (segments.length <= 1) {
    const page = resolvePageFromSegment(segments[0] ?? "");
    if (!page) return rewriteNotFound(request);

    const destination = request.nextUrl.clone();
    destination.pathname = getPagePath(locale, page);
    const response = NextResponse.redirect(destination);
    response.headers.set("Cache-Control", "private, no-cache");
    response.headers.set("Vary", "Accept-Language");
    if (remembered !== locale) {
      response.cookies.set("site-locale", locale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  // Dil öneksiz blog makale adresi (/blog/<slug>)
  if (segments.length === 2 && segments[0].toLowerCase() === "blog") {
    const match = findBlogPostBySlug(segments[1], locale);
    if (!match) return rewriteNotFound(request);

    const destination = request.nextUrl.clone();
    destination.pathname = `/${locale}/blog/${match.canonicalSlug}`;
    return NextResponse.redirect(destination);
  }

  return rewriteNotFound(request);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
