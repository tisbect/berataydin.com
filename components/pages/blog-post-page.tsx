"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Linkedin,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { XLogo } from "@/components/brand/x-logo";
import {
  blogPageCopy,
  getBlogPostUrl,
  type BlogPost,
} from "@/lib/data/blog";
import { roleByLocale, type Locale } from "@/lib/data/portfolio";
import { getPagePath } from "@/lib/routes";

function ArticleVisual({ post }: { post: BlogPost }) {
  if (post.coverImage) {
    return (
      <figure className="pg-article-cover pg-article-cover--image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.coverImage}
          alt={post.coverAlt ?? post.title}
          loading="eager"
          decoding="async"
        />
      </figure>
    );
  }

  const fileLabel =
    post.visual === "architecture"
      ? "ai-stream-pipeline.ts"
      : post.visual === "next"
        ? "app-router-boundary.tsx"
        : "mobile-navigation.tsx";

  return (
    <div
      className={`pg-article-cover pg-article-cover--${post.visual}`}
      role="img"
      aria-label={post.visualLabel}
    >
      <div className="pg-article-cover__window">
        <div className="pg-article-cover__bar">
          <span className="pg-article-cover__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="pg-article-cover__file">{fileLabel}</span>
        </div>
        {post.visual === "architecture" ? (
          <div className="pg-article-cover__flow">
            <span>React UI</span>
            <b />
            <span>Route API</span>
            <b />
            <span>LLM Stream</span>
          </div>
        ) : post.visual === "next" ? (
          <div className="pg-article-cover__flow">
            <span>
              <i /> Server RSC
            </span>
            <b />
            <span>
              <i /> Edge Cache
            </span>
            <b />
            <span>
              <i /> Client UI
            </span>
          </div>
        ) : (
          <div className="pg-article-cover__code">
            <span>01</span> type <b>ScreenParams</b> = &#123; id: string;
            synced: boolean &#125;;
            <br />
            <span>02</span> const <b>state</b> =
            useOfflineStore&lt;ScreenParams&gt;();
          </div>
        )}
      </div>
    </div>
  );
}

export function BlogPostPage({
  post,
  relatedPosts,
  locale = "tr",
}: {
  post: BlogPost;
  relatedPosts: BlogPost[];
  locale?: Locale;
}) {
  const [copied, setCopied] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileProgressBarRef = useRef<HTMLSpanElement>(null);
  const desktopProgressBarRef = useRef<HTMLSpanElement>(null);
  const desktopProgressPctRef = useRef<HTMLSpanElement>(null);

  const copy = blogPageCopy[locale];
  const authorRole = roleByLocale[locale];
  const blogListHref = getPagePath(locale, "blog");
  const canonicalPath = getBlogPostUrl(locale, post.slug);

  useEffect(() => {
    const sectionIds = post.sections.map((section) => section.id);
    let rafId = 0;

    function updateReadingProgress() {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const viewportHeight =
        window.visualViewport?.height || window.innerHeight || 1;

      const articleEl = document.getElementById("article-content");
      let pct = 0;
      if (articleEl) {
        const rect = articleEl.getBoundingClientRect();
        const articleTop = rect.top + scrollY;
        const readableDistance = Math.max(
          1,
          articleEl.offsetHeight - viewportHeight * 0.55,
        );
        pct = Math.min(
          1,
          Math.max(0, (scrollY - articleTop + 140) / readableDistance),
        );
      } else {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - viewportHeight,
        );
        pct = Math.min(1, Math.max(0, scrollY / maxScroll));
      }

      const scaleValue = `scale3d(${pct.toFixed(4)}, 1, 1)`;
      if (mobileProgressBarRef.current) {
        mobileProgressBarRef.current.style.transform = scaleValue;
      }
      if (desktopProgressBarRef.current) {
        desktopProgressBarRef.current.style.transform = scaleValue;
      }
      if (desktopProgressPctRef.current) {
        desktopProgressPctRef.current.textContent = `${Math.round(pct * 100)}%`;
      }

      const triggerY = scrollY + Math.min(viewportHeight * 0.34, 240);
      let currentIdx = 0;
      for (let i = 0; i < sectionIds.length; i += 1) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (triggerY >= top) {
          currentIdx = i;
        }
      }
      if (pct >= 0.98 && sectionIds.length > 0) {
        currentIdx = sectionIds.length - 1;
      }

      setActiveIndex((prev) => (prev === currentIdx ? prev : currentIdx));
    }

    function scheduleSync() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateReadingProgress);
    }

    updateReadingProgress();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("touchmove", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    window.visualViewport?.addEventListener("scroll", scheduleSync);
    window.visualViewport?.addEventListener("resize", scheduleSync);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("touchmove", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.visualViewport?.removeEventListener("scroll", scheduleSync);
      window.visualViewport?.removeEventListener("resize", scheduleSync);
    };
  }, [post.sections]);

  function getArticleUrl() {
    return `${window.location.origin}${canonicalPath}`;
  }

  function shareOnLinkedin() {
    const articleUrl = getArticleUrl();
    const shareText = `${post.title}\n\n“${post.excerpt}”\n\n${articleUrl}`;
    window.open(
      `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(shareText)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  function shareOnX() {
    const articleUrl = getArticleUrl();
    const shareText = `${post.title} — “${post.excerpt}”`;
    window.open(
      `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(articleUrl)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  async function copyArticleLink() {
    const articleUrl = getArticleUrl();
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt(copy.copyPrompt, articleUrl);
    }
  }

  function scrollToSection(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedIso,
    dateModified: post.publishedIso,
    inLanguage: locale,
    author: {
      "@type": "Person",
      name: "Berat Aydın",
      url: "https://berataydin.com",
    },
    publisher: {
      "@type": "Person",
      name: "Berat Aydın",
      url: "https://berataydin.com",
    },
    mainEntityOfPage: `https://berataydin.com${canonicalPath}`,
  };

  return (
    <main className="pg pg--blog pg--article" aria-labelledby="article-title">
      <div className="pg-article-progress-line" aria-hidden="true">
        <span ref={mobileProgressBarRef} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="pg__inner">
        <nav className="pg-article-topbar" aria-label="Breadcrumb">
          <Link href={blogListHref} className="pg-article-back">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{copy.backToBlog}</span>
          </Link>
          <span className="pg-article-category">{post.category}</span>
        </nav>

        <div className="pg-article-layout">
          <article id="article-content" className="pg-article-main">
            <header className="pg-article-header">
              <div className="pg-article-meta">
                <span className="pg-article-meta__item">
                  <CalendarDays size={14} aria-hidden="true" />
                  <time dateTime={post.publishedIso}>{post.date}</time>
                </span>
                <span className="pg-article-meta__sep" aria-hidden="true" />
                <span className="pg-article-meta__item">
                  <Clock3 size={14} aria-hidden="true" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h1 id="article-title" className="pg-article-title">
                {post.title}
              </h1>

              <p className="pg-article-intro">{post.intro}</p>
            </header>

            <ArticleVisual post={post} />

            <div className="pg-article-body">
              {post.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="pg-article-section"
                >
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {section.points && section.points.length > 0 && (
                    <ul className="pg-article-list">
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}

                  {section.code && (
                    <div className="pg-article-code">
                      {section.code.filename && (
                        <div className="pg-article-code__head">
                          <span>{section.code.filename}</span>
                        </div>
                      )}
                      <pre>
                        <code>{section.code.snippet}</code>
                      </pre>
                    </div>
                  )}

                  {section.image && (
                    <figure className="pg-article-figure">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={section.image.src}
                        alt={section.image.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      {section.image.caption && (
                        <figcaption>{section.image.caption}</figcaption>
                      )}
                    </figure>
                  )}
                </section>
              ))}
            </div>

            <footer className="pg-article-footer">
              <Link href={blogListHref} className="pg-article-back">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>{copy.backToBlog}</span>
              </Link>

              <button
                type="button"
                className="pg-article-top-btn"
                onClick={scrollToTop}
              >
                <span>{copy.backToTop}</span>
                <ArrowUp size={15} aria-hidden="true" />
              </button>
            </footer>
          </article>

          <aside className="pg-article-sidebar" aria-label={copy.tocHeading}>
            <div className="pg-card pg-article-author-card">
              <div className="pg-article-author">
                <span className="pg-article-author__logo" aria-hidden="true">
                  <BrandLogo />
                </span>
                <div>
                  <strong>Berat Aydın</strong>
                  <span>{authorRole}</span>
                </div>
              </div>

              <dl className="pg-article-facts">
                <div>
                  <dt>{copy.publishedLabel}</dt>
                  <dd>{post.date}</dd>
                </div>
                <div>
                  <dt>{copy.readTimeLabel}</dt>
                  <dd>{post.readTime}</dd>
                </div>
              </dl>

              <div className="pg-article-sidebar-share">
                <span>
                  {copied ? copy.copiedLinkLabel : copy.shareHeading}
                </span>
                <div className="pg-article-share">
                  <button
                    type="button"
                    className="pg-article-share__btn"
                    onClick={shareOnLinkedin}
                    aria-label={copy.shareLinkedinLabel}
                    title={copy.shareLinkedinLabel}
                  >
                    <Linkedin size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="pg-article-share__btn"
                    onClick={shareOnX}
                    aria-label={copy.shareXLabel}
                    title={copy.shareXLabel}
                  >
                    <XLogo size={14} />
                  </button>
                  <button
                    type="button"
                    className={`pg-article-share__btn ${copied ? "is-copied" : ""}`}
                    onClick={() => void copyArticleLink()}
                    aria-label={copy.copyLinkLabel}
                    title={copied ? copy.copiedLinkLabel : copy.copyLinkLabel}
                  >
                    {copied ? (
                      <Check size={15} aria-hidden="true" />
                    ) : (
                      <Copy size={15} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {post.sections.length > 0 && (
              <nav
                className="pg-card pg-article-toc"
                aria-label={copy.tocHeading}
              >
                <div className="pg-article-toc__head">
                  <span className="pg-eyebrow">{copy.tocHeading}</span>
                  <span
                    ref={desktopProgressPctRef}
                    className="pg-article-toc__pct"
                    aria-hidden="true"
                  >
                    0%
                  </span>
                </div>
                <div className="pg-article-toc__bar" aria-hidden="true">
                  <span ref={desktopProgressBarRef} />
                </div>
                <ol className="pg-article-toc__list">
                  {post.sections.map((section, index) => {
                    const isActive = index === activeIndex;
                    const isPassed = index < activeIndex;
                    return (
                      <li
                        key={section.id}
                        className={`pg-article-toc__item ${
                          isActive
                            ? "is-active"
                            : isPassed
                              ? "is-passed"
                              : ""
                        }`.trim()}
                      >
                        <a
                          href={`#${section.id}`}
                          aria-current={isActive ? "location" : undefined}
                          onClick={(event) => {
                            event.preventDefault();
                            scrollToSection(section.id);
                          }}
                        >
                          <span
                            className="pg-article-toc__dot"
                            aria-hidden="true"
                          />
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <section
            className="pg-article-related"
            aria-labelledby="more-articles-heading"
          >
            <div className="pg-article-related__head">
              <h2 id="more-articles-heading">{copy.moreArticlesHeading}</h2>
              <Link href={blogListHref} className="pg-article-related__all">
                <span>{copy.backToBlog}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="pg-article-related__grid">
              {relatedPosts.map((related) => (
                <article className="pg-card pg-blog-card" key={related.id}>
                  <div className="pg-blog-card__meta">
                    <span>{related.category}</span>
                    <span>{related.readTime}</span>
                  </div>
                  <h3>{related.title}</h3>
                  <p>{related.excerpt}</p>
                  <Link
                    href={getBlogPostUrl(locale, related.slug)}
                    className="pg-blog-card__open"
                  >
                    <span>{copy.readAction}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
