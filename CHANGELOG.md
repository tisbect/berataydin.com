# Changelog

All notable changes to **berataydin.com** are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2027-01-01

### Added
- Trilingual (`TR` / `EN` / `DE`) personal software developer portfolio built on Next.js 16 App Router, React 19, and TypeScript.
- Automatic browser language detection (`proxy.ts`) with English fallback and canonical localized ASCII SEO routes (`/[locale]/...` and `/[locale]/blog/[slug]`).
- System-aware Dark / Light theme support with zero-flash initial boot and toggleable lightweight `<canvas>` snowfall overlay.
- Responsive Home, About (experience, education, volunteering, languages), Projects (live GitHub API stats with 30-minute caching), Blog & dedicated full-page Blog Articles (with scroll-spy table of contents and reading progress), Contact (active form & blog newsletter APIs with honeypot + rate limiting), and dual-mode 404 pages.
- Full technical SEO suite: dynamic `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `hreflang`, `canonical`, `OpenGraph` / `Twitter` cards, and `Person`, `WebSite`, and `BlogPosting` JSON-LD structured data.
