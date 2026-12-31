import { BrandLogo } from "@/components/brand/brand-logo";
import {
  aboutPageCopy,
  type Locale,
  type TimelineEntry,
} from "@/lib/data/portfolio";

function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="pg-timeline">
      {items.map((item) => (
        <article
          className={`pg-timeline__item ${item.active ? "is-active" : ""}`}
          key={`${item.org}-${item.title}-${item.period}`}
        >
          <span
            className={`pg-timeline__node ${item.active ? "is-active" : ""}`}
            aria-hidden="true"
          />
          <div className="pg-timeline__row">
            {item.logo && (
              <span
                className={`pg-timeline__logo ${
                  item.logoStyle ? `pg-timeline__logo--${item.logoStyle}` : ""
                }`.trim()}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.logo}
                  alt={item.org}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            )}
            <div className="pg-timeline__content">
              <div className="pg-timeline__meta">
                <h3>{item.title}</h3>
                <span>{item.period}</span>
              </div>
              <strong className="pg-timeline__org">{item.org}</strong>
              {item.meta && <p className="pg-timeline__detail">{item.meta}</p>}
              {item.location && (
                <p className="pg-timeline__location">{item.location}</p>
              )}
              {item.subRoles && item.subRoles.length > 0 && (
                <div className="pg-timeline__subroles">
                  {item.subRoles.map((sub) => (
                    <div
                      className="pg-timeline__subrole"
                      key={`${sub.title}-${sub.type}-${sub.period}`}
                    >
                      <span className="pg-timeline__subnode" aria-hidden="true" />
                      <div className="pg-timeline__subrole-copy">
                        <strong>
                          {sub.title} <em>· {sub.type}</em>
                        </strong>
                        <span>{sub.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function AboutPage({ locale = "tr" }: { locale?: Locale }) {
  const copy = aboutPageCopy[locale];

  return (
    <main className="pg pg--about" aria-labelledby="about-title">
      <div className="pg__inner">
        <header className="pg-about-hero">
          <div className="pg-about-logo">
            <BrandLogo />
          </div>
          <div className="pg-about-hero__body">
            <div className="pg-about-hero__heading">
              <h1 id="about-title">Berat Aydın</h1>
              <p className="pg-about-hero__role">{copy.role}</p>
            </div>
            <p className="pg-about-hero__text">{copy.bio}</p>
          </div>
        </header>

        <hr className="pg-divider pg-about-divider" />

        <section
          className="pg-about-highlights"
          aria-label={copy.highlightsAria}
        >
          {copy.highlights.map((card) => (
            <article className="pg-card pg-about-highlight" key={card.eyebrow}>
              <span className="pg-eyebrow">{card.eyebrow}</span>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              <div className="pg-about-pills">
                {card.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="pg-about-history" aria-label={copy.historyAria}>
          <div className="pg-about-history__col">
            <div className="pg-about-history__head">
              <h2>{copy.experienceHeading}</h2>
            </div>
            <Timeline items={copy.experience} />
          </div>

          <div className="pg-about-history__col pg-about-history__col--stack">
            <div className="pg-about-history__group">
              <div className="pg-about-history__head">
                <h2>{copy.educationHeading}</h2>
              </div>
              <Timeline items={copy.education} />
            </div>

            <div className="pg-about-volunteering">
              <div className="pg-about-history__head">
                <h2>{copy.volunteeringHeading}</h2>
              </div>
              <Timeline items={copy.volunteering} />
            </div>
          </div>
        </section>

        <section
          className="pg-about-languages"
          aria-labelledby="about-languages-title"
        >
          <div className="pg-about-languages__head">
            <h2 id="about-languages-title">{copy.languagesHeading}</h2>
          </div>
          <div className="pg-about-lang-grid">
            {copy.languages.map((lang) => (
              <article
                className="pg-card pg-lang-card"
                data-level={lang.level}
                key={lang.code}
              >
                <div className="pg-lang-card__top">
                  <h3>{lang.name}</h3>
                  <span className="pg-lang-card__badge">{lang.badge}</span>
                </div>
                <p>{lang.proficiency}</p>
                <div className="pg-lang-card__foot" aria-hidden="true">
                  <div className="pg-lang-card__bars">
                    {[1, 2, 3].map((step) => (
                      <span
                        key={step}
                        className={step <= lang.level ? "is-filled" : ""}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
