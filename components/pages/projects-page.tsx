"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Folder,
  GitFork,
  ListFilter,
  Search,
  Star,
} from "lucide-react";
import {
  getGithubLanguageColor,
  mergeLiveGithubProjects,
  projectsPageCopy,
  resolveLocale,
  type Locale,
} from "@/lib/data/portfolio";
import { useGithubStats } from "@/lib/hooks/use-github-stats";

export function ProjectsPage({ locale }: { locale?: Locale }) {
  const pathname = usePathname();
  const activeLocale = locale ?? resolveLocale(pathname.split("/")[1]);
  const copy = projectsPageCopy[activeLocale];
  const githubStats = useGithubStats();

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const mobileFilterRef = useRef<HTMLDivElement>(null);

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

  const activeCategoryLabel =
    copy.categories.find((c) => c.id === activeCategory)?.label ??
    copy.categories[0].label;

  const allProjects = useMemo(
    () => mergeLiveGithubProjects(githubStats),
    [githubStats],
  );

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(activeLocale);
    return allProjects.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.category === activeCategory;
      const description = project.description[activeLocale];
      const searchable = [
        project.name,
        description,
        project.language,
        project.stack,
      ]
        .join(" ")
        .toLocaleLowerCase(activeLocale);
      return matchesCategory && searchable.includes(normalizedQuery);
    });
  }, [activeCategory, activeLocale, allProjects, query]);

  return (
    <main className="pg pg--projects" aria-labelledby="projects-title">
      <div className="pg__inner">
        <header className="pg-hero">
          <h1 id="projects-title" className="pg-title">
            {copy.title}
          </h1>
          <p className="pg-lead">{copy.lead}</p>
        </header>

        <div className="pg-toolbar">
          {/* Desktop & Tablet yatay kategori sekmeleri */}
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

          {/* Mobil açılır kategori filtre butonu */}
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
          {filteredProjects.map((project) => {
            const stars = project.stars;
            const forks = project.forks;
            const language = project.language;
            const repoUrl =
              project.url || `https://github.com/tisbect/${project.repoSlug}`;

            return (
              <article className="pg-card pg-project-card" key={project.name}>
                <div className="pg-project-card__head">
                  <h2>
                    <Folder size={17} aria-hidden="true" />
                    <span>tisbect / {project.name}</span>
                  </h2>
                </div>
                <p className="pg-project-card__desc">
                  {project.description[activeLocale]}
                </p>
                <div className="pg-project-card__meta">
                  <span
                    className="pg-project-card__lang"
                    data-language={language.toLowerCase()}
                  >
                    <i
                      aria-hidden="true"
                      style={{
                        backgroundColor: getGithubLanguageColor(language),
                      }}
                    />
                    <span>{language}</span>
                  </span>
                  <div
                    className="pg-project-card__stats"
                    aria-label={copy.metricsAria(stars, forks)}
                  >
                    <span>
                      <Star size={14} aria-hidden="true" />
                      {stars}
                    </span>
                    <span>
                      <GitFork size={14} aria-hidden="true" />
                      {forks}
                    </span>
                  </div>
                </div>
                <div className="pg-project-card__foot">
                  <span>{project.stack}</span>
                  <a
                    className="pg-project-card__link"
                    href={repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={copy.openRepoAria(project.name)}
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
          {filteredProjects.length === 0 && (
            <p className="pg-empty" role="status">
              {copy.empty}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
