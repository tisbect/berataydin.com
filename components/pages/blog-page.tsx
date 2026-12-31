"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ListFilter,
  Loader2,
  Mail,
  Search,
} from "lucide-react";
import {
  blogPageCopy,
  getBlogPagePosts,
  getBlogPostUrl,
} from "@/lib/data/blog";
import { resolveLocale, type Locale } from "@/lib/data/portfolio";

type NewsletterState = "idle" | "sending" | "subscribed" | "already" | "error";

export function BlogPage({ locale }: { locale?: Locale }) {
  const pathname = usePathname();
  const activeLocale = locale ?? resolveLocale(pathname.split("/")[1]);
  const copy = blogPageCopy[activeLocale];
  const posts = useMemo(() => getBlogPagePosts(activeLocale), [activeLocale]);

  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [newsletterState, setNewsletterState] =
    useState<NewsletterState>("idle");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const mobileFilterRef = useRef<HTMLDivElement>(null);

  const activeCategoryLabel =
    copy.categories.find((c) => c.id === activeCategory)?.label ??
    copy.categories[0].label;

  useEffect(() => {
    function handleOutside(event: PointerEvent) {
      if (!mobileFilterRef.current?.contains(event.target as Node)) {
        setMobileFilterOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileFilterOpen(false);
    }
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const visiblePosts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(activeLocale);
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "all" || post.group === activeCategory;
      const searchable = [post.title, post.excerpt, post.category]
        .join(" ")
        .toLocaleLowerCase(activeLocale);
      return matchesCategory && searchable.includes(normalizedQuery);
    });
  }, [activeCategory, activeLocale, posts, query]);

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (newsletterState === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();
    const website = String(formData.get("website") ?? "").trim();
    if (!email) return;

    setNewsletterState("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website, locale: activeLocale }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        alreadySubscribed?: boolean;
        needsClientRelay?: boolean;
        recipient?: string;
      };

      if (result.needsClientRelay && result.recipient) {
        const relayRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(result.recipient)}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              subscriber_email: email,
              locale: activeLocale,
              type: "Blog Bülteni Aboneliği (Yeni yazılar)",
              _subject: `[berataydin.com] Yeni Blog Abonesi: ${email}`,
              _template: "table",
              _captcha: "false",
            }),
          },
        );
        const relayData = (await relayRes.json().catch(() => null)) as {
          success?: boolean | string;
        } | null;
        if (
          !relayRes.ok ||
          (relayData?.success !== true && relayData?.success !== "true")
        ) {
          setNewsletterState("error");
          return;
        }
        setNewsletterState("subscribed");
        form.reset();
        return;
      }

      if (!response.ok || !result.ok) {
        setNewsletterState("error");
        return;
      }

      setNewsletterState(result.alreadySubscribed ? "already" : "subscribed");
      form.reset();
    } catch {
      setNewsletterState("error");
    }
  }

  const newsletterFeedback =
    newsletterState === "subscribed"
      ? copy.newsletterSuccess
      : newsletterState === "already"
        ? copy.newsletterAlready
        : newsletterState === "error"
          ? copy.newsletterError
          : "";

  return (
    <main className="pg pg--blog" aria-labelledby="blog-title">
      <div className="pg__inner">
        <header className="pg-hero">
          <h1 id="blog-title" className="pg-title">
            {copy.title}
          </h1>
          <p className="pg-lead">{copy.lead}</p>
        </header>

        <div className="pg-toolbar">
          <div
            className="pg-filters"
            role="group"
            aria-label={copy.filterGroupLabel}
          >
            {copy.categories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={activeCategory === category.id}
                className={`pg-filter ${activeCategory === category.id ? "is-active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="pg-mobile-filter" ref={mobileFilterRef}>
            <button
              type="button"
              className={`pg-mobile-filter__btn ${mobileFilterOpen ? "is-open" : ""}`}
              aria-expanded={mobileFilterOpen}
              aria-haspopup="listbox"
              onClick={() => setMobileFilterOpen((open) => !open)}
            >
              <ListFilter size={15} aria-hidden="true" />
              <span className="pg-mobile-filter__prefix">
                {copy.mobileFilterButtonLabel}:
              </span>
              <strong>{activeCategoryLabel}</strong>
              <ChevronDown size={15} aria-hidden="true" />
            </button>
            {mobileFilterOpen && (
              <div
                className="pg-mobile-filter__menu"
                role="listbox"
                aria-label={copy.filterGroupLabel}
              >
                {copy.categories.map((category) => {
                  const selected = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      className={`pg-mobile-filter__option ${selected ? "is-selected" : ""}`}
                      onClick={() => {
                        setActiveCategory(category.id);
                        setMobileFilterOpen(false);
                      }}
                    >
                      <span>{category.label}</span>
                      {selected && <Check size={15} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <label className="pg-search">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">{copy.searchLabel}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
            />
          </label>
        </div>

        <div className="pg-grid" aria-live="polite">
          {visiblePosts.map((post) => (
            <article className="pg-card pg-blog-card" key={post.id}>
              <div className="pg-blog-card__meta">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <Link
                href={getBlogPostUrl(activeLocale, post.slug)}
                className="pg-blog-card__open"
              >
                <span>{copy.readAction}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
          {visiblePosts.length === 0 && (
            <p className="pg-empty" role="status">
              {copy.empty}
            </p>
          )}
        </div>

        <section
          className="pg-card pg-newsletter"
          aria-labelledby="newsletter-title"
        >
          <div className="pg-newsletter__copy">
            <span className="pg-eyebrow">{copy.newsletterEyebrow}</span>
            <h2 id="newsletter-title">{copy.newsletterTitle}</h2>
            <p>{copy.newsletterLead}</p>
          </div>
          <form
            className="pg-newsletter__form"
            onSubmit={(event) => void subscribe(event)}
            onChange={() => {
              if (newsletterState !== "idle" && newsletterState !== "sending") {
                setNewsletterState("idle");
              }
            }}
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="pg-honeypot"
              aria-hidden="true"
            />
            <label className="sr-only" htmlFor="newsletter-email">
              {copy.newsletterEmailLabel}
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder={copy.newsletterPlaceholder}
              required
            />
            <button
              className="pg-btn"
              type="submit"
              disabled={newsletterState === "sending"}
            >
              {newsletterState === "sending" ? (
                <>
                  {copy.newsletterSending}
                  <Loader2 size={16} className="pg-spin" aria-hidden="true" />
                </>
              ) : newsletterState === "subscribed" ? (
                <>
                  {copy.newsletterSubscribedButton}
                  <Check size={16} aria-hidden="true" />
                </>
              ) : (
                <>
                  {copy.newsletterButton}
                  <Mail size={16} aria-hidden="true" />
                </>
              )}
            </button>
            {newsletterFeedback && (
              <span
                className={`pg-newsletter__status ${
                  newsletterState === "error" ? "is-error" : "is-success"
                }`}
                role={newsletterState === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {newsletterState !== "error" && (
                  <CheckCircle2 size={14} aria-hidden="true" />
                )}
                <span>{newsletterFeedback}</span>
              </span>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}
