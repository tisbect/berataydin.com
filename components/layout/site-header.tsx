"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  Github,
  Languages,
  Linkedin,
  Menu,
  Monitor,
  Moon,
  SlidersHorizontal,
  Snowflake,
  Sun,
  X as CloseIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { XLogo } from "@/components/brand/x-logo";
import {
  readSnowPreference,
  setSnowPreference,
  SNOW_EVENT_NAME,
} from "@/components/effects/snowfall-overlay";
import { findBlogPostBySlug } from "@/lib/data/blog";
import type { Locale } from "@/lib/data/portfolio";
import {
  getPagePath,
  resolvePageFromSegment,
  type SitePage,
} from "@/lib/routes";

type Theme = "system" | "light" | "dark";

const labels: Record<Locale, Record<SitePage, string>> = {
  tr: {
    home: "Ana Sayfa",
    about: "Hakkımda",
    projects: "Projeler",
    blog: "Blog",
    contact: "İletişim",
  },
  en: {
    home: "Home",
    about: "About",
    projects: "Projects",
    blog: "Blog",
    contact: "Contact",
  },
  de: {
    home: "Startseite",
    about: "Über mich",
    projects: "Projekte",
    blog: "Blog",
    contact: "Kontakt",
  },
};

const ui: Record<
  Locale,
  {
    language: string;
    chooseLanguage: string;
    appearance: string;
    chooseAppearance: string;
    snowMode: string;
    snowOn: string;
    snowOff: string;
    menu: string;
    closeMenu: string;
    options: Record<Locale, string>;
    theme: Record<Theme, string>;
    themeShort: Record<Theme, string>;
  }
> = {
  tr: {
    language: "Dil",
    chooseLanguage: "Görüntüleme dilini seçin",
    appearance: "Görünüm",
    chooseAppearance: "Renk temanızı seçin",
    snowMode: "Kar modu",
    snowOn: "Açık",
    snowOff: "Kapalı",
    menu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    options: { tr: "Türkçe", en: "İngilizce", de: "Almanca" },
    theme: {
      light: "Aydınlık mod",
      dark: "Karanlık mod",
      system: "Sistem ayarı",
    },
    themeShort: {
      light: "Açık",
      dark: "Koyu",
      system: "Sistem",
    },
  },
  en: {
    language: "Language",
    chooseLanguage: "Choose display language",
    appearance: "Appearance",
    chooseAppearance: "Choose your color theme",
    snowMode: "Snow mode",
    snowOn: "On",
    snowOff: "Off",
    menu: "Open menu",
    closeMenu: "Close menu",
    options: { tr: "Turkish", en: "English", de: "German" },
    theme: {
      light: "Light mode",
      dark: "Dark mode",
      system: "System",
    },
    themeShort: {
      light: "Light",
      dark: "Dark",
      system: "System",
    },
  },
  de: {
    language: "Sprache",
    chooseLanguage: "Anzeigesprache wählen",
    appearance: "Darstellung",
    chooseAppearance: "Farbthema wählen",
    snowMode: "Schneemodus",
    snowOn: "An",
    snowOff: "Aus",
    menu: "Menü öffnen",
    closeMenu: "Menü schließen",
    options: { tr: "Türkisch", en: "Englisch", de: "Deutsch" },
    theme: {
      light: "Heller Modus",
      dark: "Dunkler Modus",
      system: "System",
    },
    themeShort: {
      light: "Hell",
      dark: "Dunkel",
      system: "System",
    },
  },
};

const themeIcons = { light: Sun, dark: Moon, system: Monitor };

export function SiteHeader({
  page,
  locale: explicitLocale,
}: {
  page?: SitePage;
  locale?: Locale;
}) {
  const pathname = usePathname();
  const pathLocale = pathname.split("/")[1];
  const locale: Locale =
    explicitLocale ??
    (pathLocale === "en" || pathLocale === "de" ? pathLocale : "tr");
  const t = ui[locale];

  const [theme, setTheme] = useState<Theme>("system");
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [openPanel, setOpenPanel] = useState<"theme" | "language" | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const preferenceArea = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuArea = useRef<HTMLDivElement>(null);
  const mobileMenuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    setTheme(stored === "light" || stored === "dark" ? stored : "system");
    setSnowEnabled(readSnowPreference());
    document.documentElement.lang = locale;

    const handleSnowChange = (event: Event) => {
      const detail = (event as CustomEvent<boolean>).detail;
      setSnowEnabled(
        typeof detail === "boolean" ? detail : readSnowPreference(),
      );
    };
    window.addEventListener(SNOW_EVENT_NAME, handleSnowChange);
    return () => window.removeEventListener(SNOW_EVENT_NAME, handleSnowChange);
  }, [locale]);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      const target = event.target as Node;
      if (!preferenceArea.current?.contains(target)) setOpenPanel(null);
      if (
        !mobileMenuArea.current?.contains(target) &&
        !mobileMenuToggle.current?.contains(target)
      ) {
        setMobileMenuOpen(false);
      }
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPanel(null);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;
    const headerEl = headerRef.current;
    const prevHeaderPaddingRight = headerEl?.style.paddingRight ?? "";
    const scrollbarGap = Math.max(
      0,
      window.innerWidth - document.documentElement.clientWidth,
    );

    document.body.style.overflow = "hidden";
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
      if (headerEl) {
        headerEl.style.paddingRight = `${scrollbarGap}px`;
      }
    }
    document.documentElement.classList.add("mobile-menu-open");

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      if (headerEl) {
        headerEl.style.paddingRight = prevHeaderPaddingRight;
      }
      document.documentElement.classList.remove("mobile-menu-open");
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const sync = () => {
      const light = theme === "light" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("light", light);
      document.documentElement.classList.toggle("dark", !light);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [theme]);

  function toggleSnow() {
    const next = !snowEnabled;
    setSnowEnabled(next);
    setSnowPreference(next);
  }

  function selectTheme(next: Theme) {
    setTheme(next);
    window.localStorage.setItem("theme", next);
    setOpenPanel(null);
  }

  function selectLocale(next: Locale) {
    document.cookie = `site-locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    setMobileMenuOpen(false);

    const segments = pathname.split("/").filter(Boolean);
    const hasLocalePrefix =
      segments[0] === "tr" || segments[0] === "en" || segments[0] === "de";
    const rest = hasLocalePrefix ? segments.slice(1) : segments;

    let targetPath = getPagePath(next, "home");
    if (rest.length === 2 && rest[0].toLowerCase() === "blog") {
      const match = findBlogPostBySlug(rest[1], next);
      targetPath = match
        ? `/${next}/blog/${match.canonicalSlug}`
        : getPagePath(next, "blog");
    } else if (rest.length === 1) {
      const resolvedPage = resolvePageFromSegment(rest[0]);
      targetPath = resolvedPage
        ? getPagePath(next, resolvedPage)
        : getPagePath(next, "home");
    }

    window.location.assign(targetPath);
  }

  const localePath = (target: SitePage) => getPagePath(locale, target);

  return (
    <>
      <header
        ref={headerRef}
        className="site-header fixed inset-x-0 top-0 z-50 border-b border-[#1a1a1a] bg-black/90 backdrop-blur-md"
      >
      <div className="site-header__inner mx-auto flex h-[100px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 md:px-8">
        <Link
          href={localePath("home")}
          aria-label="Berat Aydın"
          onClick={() => setMobileMenuOpen(false)}
          className="site-header__brand flex min-w-0 shrink-0 items-center"
        >
          <BrandLogo className="brand-logo--header" />
        </Link>

        {/* Masaüstü Navigasyon (>= 1024px) */}
        <nav
          className="site-header__nav mx-auto hidden min-w-0 items-center gap-1 rounded-full border border-[#1f1f1f] bg-[#0d0d0d] p-1 lg:flex"
          aria-label={
            locale === "en"
              ? "Main navigation"
              : locale === "de"
                ? "Hauptnavigation"
                : "Ana gezinme"
          }
        >
          {(["home", "about", "projects", "blog", "contact"] as const).map(
            (item) => (
              <Link
                key={item}
                href={localePath(item)}
                aria-current={item === page ? "page" : undefined}
                className="whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors"
              >
                {labels[locale][item]}
              </Link>
            ),
          )}
        </nav>

        {/* Sağ Aksiyonlar: Tablet'te Kar/Dil/Görünüm + Menü, Masaüstünde Kar/Dil/Görünüm + Sosyal, Mobilde yalnızca Menü */}
        <div className="site-header__actions site-header__right ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <div
            className="site-header__theme-language hidden md:inline-flex"
            ref={preferenceArea}
          >
            <div className="site-header__preference-wrap">
              <button
                type="button"
                aria-label={`${t.snowMode}: ${snowEnabled ? t.snowOn : t.snowOff}`}
                title={`${t.snowMode} (${snowEnabled ? t.snowOn : t.snowOff})`}
                aria-pressed={snowEnabled}
                onClick={toggleSnow}
                className={`site-header__icon-button site-header__snow-button ${snowEnabled ? "is-snow-active" : ""}`}
              >
                <Snowflake aria-hidden="true" size={17} strokeWidth={1.75} />
              </button>
            </div>

            <div className="site-header__preference-wrap">
              <button
                type="button"
                aria-label={t.language}
                title={t.language}
                aria-expanded={openPanel === "language"}
                onClick={() =>
                  setOpenPanel((current) =>
                    current === "language" ? null : "language",
                  )
                }
                className="site-header__icon-button"
              >
                <Languages aria-hidden="true" size={18} strokeWidth={1.7} />
              </button>
              {openPanel === "language" && (
                <div
                  className="site-header__preference-panel site-header__language-menu"
                  role="group"
                  aria-label={t.language}
                >
                  <div className="site-header__preference-heading">
                    <strong>{t.language}</strong>
                    <span>{t.chooseLanguage}</span>
                  </div>
                  <div className="site-header__language-options">
                    {(["tr", "en", "de"] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={locale === code}
                        onClick={() => selectLocale(code)}
                        className={`site-header__language-option ${locale === code ? "is-selected" : ""}`}
                      >
                        <span>{t.options[code]}</span>
                        <span className="site-header__language-code">
                          {code.toUpperCase()}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="site-header__preference-wrap">
              <button
                type="button"
                aria-label={t.appearance}
                title={t.appearance}
                aria-expanded={openPanel === "theme"}
                onClick={() =>
                  setOpenPanel((current) =>
                    current === "theme" ? null : "theme",
                  )
                }
                className="site-header__icon-button"
              >
                <SlidersHorizontal size={18} />
              </button>
              {openPanel === "theme" && (
                <div
                  className="site-header__preference-panel site-header__theme-panel"
                  role="radiogroup"
                  aria-label={t.appearance}
                >
                  <div className="site-header__preference-heading">
                    <strong>{t.appearance}</strong>
                    <span>{t.chooseAppearance}</span>
                  </div>
                  {(["light", "dark", "system"] as const).map((value) => {
                    const Icon = themeIcons[value];
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={theme === value}
                        onClick={() => selectTheme(value)}
                        className={`site-header__theme-option ${theme === value ? "is-selected" : ""}`}
                      >
                        <Icon size={17} aria-hidden="true" />
                        <span>
                          <strong>{t.theme[value]}</strong>
                        </span>
                        <i aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="site-header__socials hidden lg:inline-flex">
            <a
              href="https://github.com/tisbect"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="site-header__icon-button"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/tisbect/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="site-header__icon-button"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://x.com/tisbect"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="site-header__icon-button"
            >
              <XLogo size={18} />
            </a>
          </div>

          <button
            ref={mobileMenuToggle}
            type="button"
            className="site-header__menu-toggle inline-flex lg:hidden"
            aria-label={mobileMenuOpen ? t.closeMenu : t.menu}
            aria-expanded={mobileMenuOpen}
            aria-controls="site-mobile-menu"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <CloseIcon size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>

    {/* Mobil & Tablet Tam Ekran Menü (< 1024px) — Gerçek header sabit üstte kalır, 0px kayma */}
    {mobileMenuOpen && (
      <div
        className="pg-mobile-drawer lg:hidden"
        id="site-mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.menu}
        ref={mobileMenuArea}
      >
        <div className="pg-mobile-drawer__body">
          <nav
            className="pg-mobile-drawer__nav"
            aria-label={
              locale === "en"
                ? "Mobile navigation"
                : locale === "de"
                  ? "Mobile Navigation"
                  : "Mobil gezinme"
            }
          >
            {(["home", "about", "projects", "blog", "contact"] as const).map(
              (item) => {
                const active = item === page;
                return (
                  <Link
                    key={item}
                    href={localePath(item)}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`pg-mobile-drawer__link ${active ? "is-active" : ""}`}
                  >
                    <span>{labels[locale][item]}</span>
                    <ChevronRight size={17} aria-hidden="true" />
                  </Link>
                );
              },
            )}
          </nav>

          <div className="pg-mobile-drawer__controls">
            <div className="pg-mobile-drawer__group">
              <span className="pg-mobile-drawer__label">{t.language}</span>
              <div
                className="pg-segmented"
                role="group"
                aria-label={t.language}
              >
                {(["tr", "en", "de"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={locale === code}
                    onClick={() => selectLocale(code)}
                    className={`pg-segmented__btn ${locale === code ? "is-active" : ""}`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="pg-mobile-drawer__group">
              <span className="pg-mobile-drawer__label">{t.appearance}</span>
              <div
                className="pg-segmented"
                role="radiogroup"
                aria-label={t.appearance}
              >
                {(["light", "dark", "system"] as const).map((value) => {
                  const Icon = themeIcons[value];
                  const active = theme === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => selectTheme(value)}
                      className={`pg-segmented__btn ${active ? "is-active" : ""}`}
                    >
                      <Icon size={14} aria-hidden="true" />
                      <span>{t.themeShort[value]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pg-mobile-drawer__group">
              <span className="pg-mobile-drawer__label">{t.snowMode}</span>
              <button
                type="button"
                aria-pressed={snowEnabled}
                onClick={toggleSnow}
                className={`pg-snow-toggle ${snowEnabled ? "is-active" : ""}`}
              >
                <span className="pg-snow-toggle__copy">
                  <Snowflake size={15} aria-hidden="true" />
                  <span>{t.snowMode}</span>
                </span>
                <span className="pg-snow-toggle__state">
                  {snowEnabled ? t.snowOn : t.snowOff}
                </span>
              </button>
            </div>
          </div>

          <div className="pg-mobile-drawer__footer">
            <div className="pg-mobile-drawer__socials">
              <a
                href="https://github.com/tisbect"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/tisbect/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={19} />
              </a>
              <a
                href="https://x.com/tisbect"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <XLogo size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
