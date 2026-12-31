"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePathname } from "next/navigation";
import homeTemplate from "@/content/home-template.json";
import { brandLogoMarkup } from "@/components/brand/brand-logo";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HomeHero } from "@/components/pages/home-hero";
import { HomeSections } from "@/components/pages/home-sections";
import {
  resolveLocale,
  roleByLocale,
  type Locale,
} from "@/lib/data/portfolio";
import { replaceHeroIcons } from "@/lib/hero-icons";

function prepareHeroMarkup(markup: string, locale: Locale) {
  const copy =
    locale === "en"
      ? {
          heading: "Building modern web platforms and intelligent software systems.",
          intro:
            '<span class="block">I’m <span class="text-white font-medium">Berat Aydın</span>, Software Developer.</span><span class="mt-2 block">I build fast, scalable web applications and practical AI solutions with modern Node.js, React, and Next.js architectures.</span>',
          solution: "Explore projects",
          contact: "Get in touch",
          location: "Istanbul, TR (UTC+3)",
          focusLabel: "ENGINEERING FOCUS",
          focusValue: "Frontend · Backend · AI",
          expertiseLabel: "PRIMARY STACK",
          expertiseValue: "Node.js · React · Next.js",
          stackLabel: "LANGUAGES & API",
          stackValue: "JavaScript · TypeScript · REST",
          infraLabel: "APPLIED AI",
          infraValue: "LLM APIs · AI Agents · RAG",
        }
      : locale === "de"
        ? {
            heading: "Moderne Webplattformen und intelligente Softwaresysteme.",
            intro:
              '<span class="block">Ich bin <span class="text-white font-medium">Berat Aydın</span>, Softwareentwickler.</span><span class="mt-2 block">Mit modernen Node.js, React und Next.js Architekturen entwickle ich schnelle, skalierbare Webanwendungen und praxisnahe Lösungen mit künstlicher Intelligenz.</span>',
            solution: "Projekte ansehen",
            contact: "Kontakt aufnehmen",
            location: "Istanbul, TR (UTC+3)",
            focusLabel: "ENTWICKLUNGSFOKUS",
            focusValue: "Frontend · Backend · KI",
            expertiseLabel: "HAUPTSTACK",
            expertiseValue: "Node.js · React · Next.js",
            stackLabel: "SPRACHEN & API",
            stackValue: "JavaScript · TypeScript · REST",
            infraLabel: "ANGEWANDTE KI",
            infraValue: "LLM APIs · Agenten · RAG",
          }
        : {
            heading: "Modern web platformları ve akıllı yazılım sistemleri geliştiriyorum.",
            intro:
              '<span class="block">Ben <span class="text-white font-medium">Berat Aydın</span>, Yazılım Geliştirici.</span><span class="mt-2 block">Modern Node.js, React ve Next.js mimarileriyle hızlı, ölçeklenebilir web uygulamaları ve yapay zeka çözümleri geliştiriyorum.</span>',
            solution: "Projeleri İncele",
            contact: "İletişime Geç",
            location: "İstanbul, TR (UTC+3)",
            focusLabel: "MÜHENDİSLİK ODAĞI",
            focusValue: "Frontend · Backend · AI",
            expertiseLabel: "ANA TEKNOLOJİLER",
            expertiseValue: "Node.js · React · Next.js",
            stackLabel: "DİLLER & MİMARİ",
            stackValue: "JavaScript · TypeScript · REST",
            infraLabel: "YAPAY ZEKA",
            infraValue: "LLM API · AI Ajanları · RAG",
          };

  const role = roleByLocale[locale];

  let localized = markup.replace(
    "Ölçeklenebilir sistemler ve kurumsal dijital altyapılar inşa ediyorum.",
    copy.heading,
  );
  if (locale === "en" || locale === "de") {
    localized = localized
      .replace("Çözüm Mimarisi", copy.solution)
      .replace("İletişime Geç", copy.contact);
  }
  localized = localized.replace(
    /<p class="font-sans text-base md:text-lg text-\[#888888\] max-w-xl leading-relaxed">[\s\S]*?<\/p>/,
    `<p class="font-sans text-base md:text-lg text-[#888888] max-w-xl leading-relaxed">${copy.intro}</p>`,
  );

  let prepared = localized
    .replace(
      /<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-\[#0d0d0d\] border border-\[#1f1f1f\]">[\s\S]*?<\/div>\s*(?=<h1)/,
      "",
    )
    .replace(/berataydin\.com/gi, "Berat Aydın")
    .replaceAll("bg-emerald-400", "hero-console__status-dot")
    .replace(/bg-white text-black/g, "hero-solution-button")
    .replace(
      'class="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto"',
      'class="hero-actions flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto"',
    )
    .replace(
      'class="lg:col-span-7 flex flex-col items-start gap-6"',
      'class="lg:col-span-7 flex flex-col items-start gap-6 hero-copy-column"',
    )
    .replace(
      'class="font-sans text-sm font-semibold text-white truncate">Berat Aydın',
      'class="hero-console__name font-sans text-base font-semibold text-white truncate">Berat Aydın',
    )
    .replace(
      'class="font-mono text-xs text-[#888888] truncate mt-0.5">Software Engineer &amp; System Architect',
      `class="hero-console__role font-sans text-xs text-[#a0a0a0] truncate mt-0.5">${role}`,
    )
    .replace(
      'class="flex items-center gap-1 text-[#555555] font-mono text-[11px] mt-1"',
      'class="hero-console__location flex items-center gap-1 text-[#777777] font-sans text-xs mt-1"',
    )
    .replace("Istanbul, TR (UTC+3)", copy.location)
    .replace(/<span class="[^"]*">SWE-III<\/span>/, "")
    .replace(
      "lg:grid-cols-12 gap-12 items-center",
      "lg:grid-cols-12 gap-10 items-stretch",
    )
    .replace(
      "lg:col-span-5 flex flex-col gap-4",
      "lg:col-span-5 flex flex-col self-stretch",
    )
    .replace(
      "w-full rounded-xl bg-[#0a0a0a] border border-[#1f1f1f] overflow-hidden shadow-2xl",
      "w-full rounded-xl bg-[#0a0a0a] border border-[#1f1f1f] overflow-hidden shadow-2xl hero-console",
    )
    .replace(
      'class="flex items-center justify-between px-4 py-3 bg-[#111111] border-b border-[#1a1a1a]"',
      'class="flex items-center justify-between px-4 py-3 bg-[#111111] border-b border-[#1a1a1a] code-console-header"',
    )
    .replace("sys-node-primary.ams", "berataydin.com")
    .replace("prod-active", "ONLINE")
    .replace("SYS_UPTIME", copy.focusLabel)
    .replace("99.98%", copy.focusValue)
    .replace("THROUGHPUT", copy.expertiseLabel)
    .replace("14.8k req/s", copy.expertiseValue)
    .replace("CORE_STACK", copy.stackLabel)
    .replace("Go / TS / Node", copy.stackValue)
    .replace("INFRASTRUCTURE", copy.infraLabel)
    .replace("AWS / Docker / K8s", copy.infraValue);

  prepared = prepared
    .replace(
      /<img\b(?=[^>]*\balt="Berat Aydın")[^>]*>/,
      brandLogoMarkup("brand-logo--hero"),
    )
    .replace(
      /<button\b[^>]*onclick="alert\('CV dokümanı hazırlanıyor\.\.\.'\)"[^>]*>[\s\S]*?<\/button>/,
      "",
    )
    .replace(/<!-- Terminal command line -->[\s\S]*?<\/div>/, "")
    .replace(
      /<div class="flex items-center justify-between text-\[#888888\]">[\s\S]*?<\/div>/,
      "",
    )
    .replace(
      /<div class="pt-1 flex items-center gap-2 text-\[#555555\]">[\s\S]*?<\/div>/,
      "",
    )
    .replace('href="#solutions"', 'href="#home-projects"')
    .replace('href="#contact"', 'href="#home-contact"')
    .replace(
      /(<a\b(?=[^>]*href="#home-projects")[^>]*>[\s\S]*?<span[^>]*material-symbols-outlined[^>]*>)arrow_downward(?=<\/span>)/,
      "$1folder_open",
    )
    .replace("Çözüm Mimarisi", copy.solution)
    .replace("İletişime Geç", copy.contact);

  const withTypewriter = prepared.replace(
    /(<p class="font-sans text-base md:text-lg text-\[#888888\] max-w-xl leading-relaxed">)([\s\S]*?)(<\/p>)/,
    (_match, opening: string, content: string, closing: string) =>
      `${opening.replace(/">$/, ' hero-intro" data-typewriter aria-live="off">')}${content.replace(/<\/span>$/, '<span class="hero-typewriter-cursor" aria-hidden="true"></span></span>')}${closing}`,
  );

  return replaceHeroIcons(withTypewriter);
}

export function HomePage({ locale }: { locale?: Locale }) {
  const pathname = usePathname();
  const activeLocale = locale ?? resolveLocale(pathname.split("/")[1]);
  const rootRef = useRef<HTMLDivElement>(null);
  const data = homeTemplate.home;
  const styles = useMemo(
    () => data.styles.replace(/\r\n?/g, "\n"),
    [data.styles],
  );
  const html = useMemo(
    () => prepareHeroMarkup(data.main, activeLocale),
    [activeLocale, data.main],
  );

  useEffect(() => {
    const intro =
      rootRef.current?.querySelector<HTMLElement>("[data-typewriter]");
    if (
      !intro ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const walker = document.createTreeWalker(intro, NodeFilter.SHOW_TEXT);
    const textNodes: Text[] = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

    const chunks = textNodes.map((node) => ({
      node,
      text: node.textContent ?? "",
      chars: Array.from(node.textContent ?? ""),
    }));
    let chunkIndex = 0;
    let charIndex = 0;
    let timer = 0;
    const originalHeight = intro.getBoundingClientRect().height;
    intro.style.minHeight = `${originalHeight}px`;
    textNodes.forEach((node) => {
      node.textContent = "";
    });
    intro.classList.add("is-typing");

    const typeNext = () => {
      while (
        chunkIndex < chunks.length &&
        charIndex >= chunks[chunkIndex].chars.length
      ) {
        chunkIndex += 1;
        charIndex = 0;
      }
      if (chunkIndex >= chunks.length) {
        intro.classList.remove("is-typing");
        return;
      }

      const chunk = chunks[chunkIndex];
      const character = chunk.chars[charIndex++];
      chunk.node.textContent += character;
      const pause = /[,.!?]/.test(character) ? 75 : 14;
      timer = window.setTimeout(typeNext, pause);
    };

    timer = window.setTimeout(typeNext, 120);
    return () => {
      window.clearTimeout(timer);
      chunks.forEach(({ node, text }) => {
        node.textContent = text;
      });
      intro.classList.remove("is-typing");
      intro.style.minHeight = "";
    };
  }, [pathname]);

  return (
    <>
      <style
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: styles }}
      />
      <div ref={rootRef}>
        <SiteHeader page="home" locale={activeLocale} />
        <HomeHero html={html} />
        <HomeSections locale={activeLocale} />
        <SiteFooter locale={activeLocale} />
      </div>
    </>
  );
}
