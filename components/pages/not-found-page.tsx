"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Home, Snowflake } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import {
  readSnowPreference,
  SNOW_EVENT_NAME,
  SNOW_STORAGE_KEY,
} from "@/components/effects/snowfall-overlay";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { resolveLocale, type Locale } from "@/lib/data/portfolio";
import { getPagePath, type SitePage } from "@/lib/routes";

const copyByLocale: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    lead: string;
    tossHint: string;
    tossAria: string;
    tossedCount: (count: number) => string;
    homeCta: string;
    backCta: string;
    quickNavAria: string;
    quickLinks: { page: SitePage; label: string }[];
  }
> = {
  tr: {
    eyebrow: "404 · SAYFA BULUNAMADI",
    title: "Aradığınız sayfa burada değil.",
    lead: "Bağlantı taşınmış, kaldırılmış ya da hatalı yazılmış olabilir. Ana sayfaya dönebilir veya aşağıdaki bölümlerden devam edebilirsiniz.",
    tossHint: "Kar topuna dokun",
    tossAria: "Kar topunu patlat",
    tossedCount: (n) => `${n} kar topu`,
    homeCta: "Ana Sayfaya Dön",
    backCta: "Önceki Sayfa",
    quickNavAria: "Site bölümleri",
    quickLinks: [
      { page: "about", label: "Hakkımda" },
      { page: "projects", label: "Projeler" },
      { page: "blog", label: "Blog" },
      { page: "contact", label: "İletişim" },
    ],
  },
  en: {
    eyebrow: "404 · PAGE NOT FOUND",
    title: "The page you’re looking for isn’t here.",
    lead: "The link may have moved, been removed, or been mistyped. Return to the homepage or continue from one of the sections below.",
    tossHint: "Tap the snowball",
    tossAria: "Pop the snowball",
    tossedCount: (n) => `${n} snowballs`,
    homeCta: "Back to Home",
    backCta: "Go Back",
    quickNavAria: "Site sections",
    quickLinks: [
      { page: "about", label: "About" },
      { page: "projects", label: "Projects" },
      { page: "blog", label: "Blog" },
      { page: "contact", label: "Contact" },
    ],
  },
  de: {
    eyebrow: "404 · SEITE NICHT GEFUNDEN",
    title: "Die gesuchte Seite ist nicht verfügbar.",
    lead: "Der Link wurde möglicherweise verschoben, entfernt oder fehlerhaft eingegeben. Kehren Sie zur Startseite zurück oder wählen Sie einen Bereich.",
    tossHint: "Schneeball antippen",
    tossAria: "Schneeball zerplatzen lassen",
    tossedCount: (n) => `${n} Schneebälle`,
    homeCta: "Zur Startseite",
    backCta: "Zurück",
    quickNavAria: "Seitenbereiche",
    quickLinks: [
      { page: "about", label: "Über mich" },
      { page: "projects", label: "Projekte" },
      { page: "blog", label: "Blog" },
      { page: "contact", label: "Kontakt" },
    ],
  },
};

export function NotFoundPage() {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>("tr");
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [tossCount, setTossCount] = useState(0);

  useEffect(() => {
    setLocale(resolveLocale(window.location.pathname.split("/")[1]));

    const syncSnow = () => setSnowEnabled(readSnowPreference());
    syncSnow();

    const handleCustom = (event: Event) => {
      const detail = (event as CustomEvent<boolean>).detail;
      setSnowEnabled(
        typeof detail === "boolean" ? detail : readSnowPreference(),
      );
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === SNOW_STORAGE_KEY) syncSnow();
    };

    window.addEventListener(SNOW_EVENT_NAME, handleCustom);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(SNOW_EVENT_NAME, handleCustom);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const copy = copyByLocale[locale];

  function popSnowball() {
    setTossCount((c) => c + 1);
    setBurstKey((k) => k + 1);
  }

  return (
    <div data-site-main="not-found-page">
      <SiteHeader locale={locale} />
      <main
        className={`pg pg--404 ${snowEnabled ? "pg--404-snow" : "pg--404-plain"}`}
        aria-labelledby="not-found-title"
      >
        <section className="pg-404__stage">
          <div className="pg-404__glow" aria-hidden="true" />

          <div className="pg-404__brand">
            <div className="pg-404__logo" aria-hidden="true">
              <BrandLogo />
            </div>
            <span className="pg-404__eyebrow">{copy.eyebrow}</span>
          </div>

          {snowEnabled ? (
            <div className="pg-404__code pg-404__code--snow" aria-label="404">
              <span>4</span>
              <button
                type="button"
                className="pg-404__snowball-btn"
                onClick={popSnowball}
                aria-label={copy.tossAria}
                title={copy.tossHint}
              >
                <span
                  key={burstKey}
                  className={`pg-404__snowball ${burstKey > 0 ? "is-popped" : ""}`}
                  aria-hidden="true"
                />
                {burstKey > 0 && (
                  <span
                    key={`burst-${burstKey}`}
                    className="pg-404__burst"
                    aria-hidden="true"
                  >
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </button>
              <span>4</span>
            </div>
          ) : (
            <div className="pg-404__code pg-404__code--plain" aria-label="404">
              404
            </div>
          )}

          {snowEnabled && (
            <p className="pg-404__snow-hint" aria-live="polite">
              <Snowflake size={12} aria-hidden="true" />
              <span>
                {tossCount > 0 ? copy.tossedCount(tossCount) : copy.tossHint}
              </span>
            </p>
          )}

          <h1 id="not-found-title" className="pg-404__title">
            {copy.title}
          </h1>
          <p className="pg-404__lead">{copy.lead}</p>

          <div className="pg-404__actions">
            <Link href={getPagePath(locale, "home")} className="pg-btn">
              <Home size={16} aria-hidden="true" />
              <span>{copy.homeCta}</span>
            </Link>
            <button
              type="button"
              onClick={() => router.back()}
              className="pg-btn pg-btn--ghost"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{copy.backCta}</span>
            </button>
          </div>

          <nav className="pg-404__links" aria-label={copy.quickNavAria}>
            {copy.quickLinks.map((item) => (
              <Link
                key={item.page}
                href={getPagePath(locale, item.page)}
                className="pg-404__quick-link"
              >
                <span>{item.label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
