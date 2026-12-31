import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutPage } from "@/components/pages/about-page";
import { BlogPage } from "@/components/pages/blog-page";
import { BlogPostPage } from "@/components/pages/blog-post-page";
import { ContactPage } from "@/components/pages/contact-page";
import { ProjectsPage } from "@/components/pages/projects-page";
import type { BlogPost } from "@/lib/data/blog";
import type { Locale } from "@/lib/data/portfolio";

type InnerPageKey = "about" | "blog" | "blog-post" | "contact" | "projects";

export function PageShell({
  page,
  locale = "tr",
  post,
  relatedPosts = [],
}: {
  page: InnerPageKey;
  locale?: Locale;
  post?: BlogPost;
  relatedPosts?: BlogPost[];
}) {
  const headerPage = page === "blog-post" ? "blog" : page;
  const mainKey = page === "blog-post" ? "blog-page" : `${page}-page`;

  return (
    <>
      <SiteHeader page={headerPage} locale={locale} />
      <div data-site-main={mainKey}>
        {page === "about" && <AboutPage locale={locale} />}
        {page === "blog" && <BlogPage locale={locale} />}
        {page === "blog-post" && post && (
          <BlogPostPage
            post={post}
            relatedPosts={relatedPosts}
            locale={locale}
          />
        )}
        {page === "contact" && <ContactPage locale={locale} />}
        {page === "projects" && <ProjectsPage locale={locale} />}
      </div>
      <SiteFooter locale={locale} />
    </>
  );
}
