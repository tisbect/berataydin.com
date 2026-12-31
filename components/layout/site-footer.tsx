"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { XLogo } from "@/components/brand/x-logo";
import { resolveLocale, roleByLocale, type Locale } from "@/lib/data/portfolio";
import { getPagePath } from "@/lib/routes";

export function SiteFooter({ locale: explicitLocale }: { locale?: Locale }) {
  const pathname = usePathname();
  const locale = explicitLocale ?? resolveLocale(pathname.split("/")[1]);
  const role = roleByLocale[locale];
  const copy =
    locale === "en"
      ? {
          navigation: "Navigation",
          home: "Home",
          about: "About",
          projects: "Projects",
          blog: "Blog",
          contact: "Contact",
          summary:
            "Software developer focused on Node.js, React, Next.js, modern web architectures, and applied AI solutions.",
          projectPrompt: "Would you like to say hello or connect?",
          projectAction: "Contact me",
          location: "Istanbul, Türkiye",
          copyright: "All rights reserved",
        }
      : locale === "de"
        ? {
            navigation: "Navigation",
            home: "Startseite",
            about: "Über mich",
            projects: "Projekte",
            blog: "Blog",
            contact: "Kontakt",
            summary:
              "Softwareentwickler mit Schwerpunkt auf Node.js, React, Next.js, modernen Webarchitekturen und praxisnaher künstlicher Intelligenz.",
            projectPrompt: "Möchtest du Hallo sagen oder dich vernetzen?",
            projectAction: "Kontakt aufnehmen",
            location: "Istanbul, Türkei",
            copyright: "Alle Rechte vorbehalten",
          }
        : {
            navigation: "Navigasyon",
            home: "Ana Sayfa",
            about: "Hakkımda",
            projects: "Projeler",
            blog: "Blog",
            contact: "İletişim",
            summary:
              "Node.js, React, Next.js, modern web mimarileri ve yapay zeka çözümleri üzerine odaklanan yazılım geliştirici.",
            projectPrompt: "Merhaba demek veya bağlantı kurmak ister misin?",
            projectAction: "İletişime geç",
            location: "İstanbul, Türkiye",
            copyright: "Tüm hakları saklıdır",
          };

  const localizedNavigation = [
    { label: copy.home, href: getPagePath(locale, "home") },
    { label: copy.about, href: getPagePath(locale, "about") },
    { label: copy.projects, href: getPagePath(locale, "projects") },
    { label: copy.blog, href: getPagePath(locale, "blog") },
    { label: copy.contact, href: getPagePath(locale, "contact") },
  ];

  return (
    <footer className="site-footer border-t border-[#1f1f1f] bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-7 md:px-8 md:py-14 md:pb-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)_minmax(18rem,1.35fr)]">
          <div className="site-footer__profile flex flex-col gap-5">
            <div className="site-footer__brand">
              <BrandLogo className="brand-logo--footer" />
              <div className="site-footer__brand-copy">
                <strong>Berat Aydın</strong>
                <span>{role}</span>
              </div>
            </div>
            <p className="site-footer__summary max-w-md text-base leading-7 text-[#888]">
              {copy.summary}
            </p>
            <Link
              href={getPagePath(locale, "contact")}
              prefetch={false}
              className="site-footer__profile-action"
            >
              <span>{copy.projectPrompt}</span>
              <strong>
                {copy.projectAction}
                <ArrowUpRight size={15} aria-hidden="true" />
              </strong>
            </Link>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-white">
              {copy.navigation}
            </h2>
            <nav className="mt-4 flex flex-col gap-3">
              {localizedNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex w-full items-center justify-between gap-4 text-base font-medium text-[#999] transition-colors hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="site-footer__location">
            <iframe
              title={
                locale === "en"
                  ? "Istanbul, Türkiye Google Maps"
                  : locale === "de"
                    ? "Google Maps: Istanbul, Türkei"
                    : "İstanbul, Türkiye Google Maps"
              }
              src="https://www.google.com/maps?q=Istanbul%2C%20Turkey&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="site-footer__location-label">
              <span>GOOGLE MAPS</span>
              <strong>{copy.location}</strong>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom mt-12 flex flex-col gap-5 border-t border-[#1f1f1f] pt-6 text-sm text-[#666] md:flex-row md:items-center md:justify-between">
          <span>
            © 2027 Berat Aydın · {copy.copyright}
          </span>
          <div className="site-footer__contact">
            <a href="mailto:hello@berataydin.com" className="site-footer__email">
              <Mail size={18} /> hello@berataydin.com
            </a>
            <div className="site-footer__socials site-header__socials">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
