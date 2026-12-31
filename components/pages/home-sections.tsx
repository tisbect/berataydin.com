"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Folder,
  GitFork,
  Mail,
  Star,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getBlogPostUrl, getHomeBlogPosts } from "@/lib/data/blog";
import {
  getGithubLanguageColor,
  homeSectionsCopy,
  mergeLiveGithubProjects,
  projectsPageCopy,
  resolveLocale,
  type Locale,
  type PortfolioProject,
} from "@/lib/data/portfolio";
import { useGithubStats } from "@/lib/hooks/use-github-stats";
import { getPagePath } from "@/lib/routes";

const sections = [
  { id: "home-top" },
  { id: "home-about" },
  { id: "home-projects" },
  { id: "home-blog" },
  { id: "home-contact" },
];

function HomeProjectCard({
  project,
  locale,
}: {
  project: PortfolioProject;
  locale: Locale;
}) {
  const projectCopy = projectsPageCopy[locale];
  const stars = project.stars;
  const forks = project.forks;
  const language = project.language;
  const repoUrl =
    project.url || `https://github.com/tisbect/${project.repoSlug}`;

  return (
    <article className="home-project-card home-project-card--repo">
      <div className="home-project-card__repo-heading">
        <strong>
          <Folder size={17} aria-hidden="true" />
          tisbect / {project.name}
        </strong>
      </div>
      <small>{project.description[locale]}</small>
      <div className="home-project-card__repo-meta">
        <div
          className="home-project-card__language"
          data-language={language.toLowerCase()}
        >
          <i
            aria-hidden="true"
            style={{ backgroundColor: getGithubLanguageColor(language) }}
          />
          <span>{language}</span>
        </div>
        <div
          className="home-project-card__repo-metrics"
          aria-label={projectCopy.metricsAria(stars, forks)}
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
      <div className="home-project-card__repo-footer">
        <span>{project.stack}</span>
        <a
          className="pg-project-card__link"
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={projectCopy.openRepoAria(project.name)}
        >
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function HomeSections({ locale }: { locale?: Locale }) {
  const pathname = usePathname();
  const activeLocale = locale ?? resolveLocale(pathname.split("/")[1]);
  const copy = homeSectionsCopy[activeLocale];
  const githubStats = useGithubStats();
  const homeProjects = useMemo(
    () => mergeLiveGithubProjects(githubStats).slice(0, 3),
    [githubStats],
  );
  const homePosts = useMemo(
    () => getHomeBlogPosts(activeLocale),
    [activeLocale],
  );

  const [activeSection, setActiveSection] = useState("home-top");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      const positions = sections.map((section) => {
        const element = document.getElementById(section.id);
        return element
          ? element.getBoundingClientRect().top + window.scrollY
          : Number.POSITIVE_INFINITY;
      });
      const activeLine = window.scrollY + window.innerHeight * 0.45;
      let index = 0;
      for (let position = 1; position < positions.length; position += 1) {
        if (activeLine >= positions[position]) index = position;
      }
      setActiveSection(sections[index].id);
      setShowScrollTop(
        window.innerWidth >= 1024 && window.scrollY > window.innerHeight * 0.35,
      );
    }
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  function scrollToSection(id: string) {
    if (id === "home-top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <div className="home-summary-sections">
        <section
          id="home-about"
          className="home-summary-section home-summary-section--about"
        >
          <div className="home-summary-section__inner">
            <div className="home-about-intro">
              <h2>{copy.about.heading}</h2>
              <p>{copy.about.lead}</p>
            </div>
            <div className="home-about-focus">
              {copy.about.focus.map((item) => (
                <article key={item.tag}>
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="home-about-principles">
              {copy.about.principles.map((item) => (
                <article key={item.tag}>
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="home-summary-section__action-row">
              <Link
                href={getPagePath(activeLocale, "about")}
                prefetch={false}
                className="home-summary-section__link"
              >
                {copy.about.linkLabel} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section id="home-projects" className="home-summary-section">
          <div className="home-summary-section__inner">
            <h2>{copy.projects.heading}</h2>
            <p>{copy.projects.lead}</p>
            <div className="home-project-grid">
              {homeProjects.map((project) => (
                <HomeProjectCard
                  key={project.name}
                  project={project}
                  locale={activeLocale}
                />
              ))}
            </div>
            <div className="home-summary-section__action-row">
              <Link
                href={getPagePath(activeLocale, "projects")}
                prefetch={false}
                className="home-summary-section__link"
              >
                {copy.projects.linkLabel} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section id="home-blog" className="home-summary-section">
          <div className="home-summary-section__inner">
            <h2>{copy.blog.heading}</h2>
            <p>{copy.blog.lead}</p>
            <div className="home-blog-grid">
              {homePosts.map((post) => (
                <Link
                  href={getBlogPostUrl(activeLocale, post.slug)}
                  className="home-blog-quote"
                  key={post.id}
                >
                  <span>{post.category}</span>
                  <strong>{post.title}</strong>
                  <small>{post.excerpt}</small>
                  <span className="home-blog-quote__read">
                    {copy.blog.openPreview} <ArrowRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
            <div className="home-summary-section__action-row">
              <Link
                href={getPagePath(activeLocale, "blog")}
                prefetch={false}
                className="home-summary-section__link"
              >
                {copy.blog.linkLabel} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="home-contact"
          className="home-summary-section home-summary-section--contact"
        >
          <div className="home-summary-section__inner">
            <div className="home-contact-summary">
              <div className="home-contact-summary__copy">
                <h2>{copy.contact.heading}</h2>
                <p>{copy.contact.lead}</p>
              </div>
              <div className="home-contact-summary__actions">
                <Link
                  href={getPagePath(activeLocale, "contact")}
                  prefetch={false}
                  className="home-contact-summary__primary"
                >
                  {copy.contact.primaryLabel}{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href="mailto:hello@berataydin.com"
                  className="home-contact-summary__email"
                >
                  <Mail size={15} aria-hidden="true" /> hello@berataydin.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <aside className="home-section-dots" aria-label={copy.dotsAria}>
        {sections.map((section, index) => (
          <button
            key={section.id}
            type="button"
            aria-label={`${index + 1}. ${copy.dotLabels[index]}`}
            onClick={() => scrollToSection(section.id)}
            className={`home-section-dot ${activeSection === section.id ? "is-active" : ""}`}
          />
        ))}
      </aside>
      {showScrollTop && (
        <button
          type="button"
          aria-label={copy.scrollTopLabel}
          title={copy.scrollTopLabel}
          onClick={() => scrollToSection("home-top")}
          className="home-scroll-top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}
