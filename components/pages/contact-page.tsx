"use client";

import { usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Users,
} from "lucide-react";
import {
  contactPageCopy,
  resolveLocale,
  type Locale,
} from "@/lib/data/portfolio";

const topicIcons = {
  code: Code2,
  notes: BookOpen,
  community: Users,
} as const;

type SubmitState = "idle" | "sending" | "sent" | "error" | "rate_limited";

export function ContactPage({ locale }: { locale?: Locale }) {
  const pathname = usePathname();
  const activeLocale = locale ?? resolveLocale(pathname.split("/")[1]);
  const copy = contactPageCopy[activeLocale];

  const [emailCopied, setEmailCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("hello@berataydin.com");
      setEmailCopied(true);
      setCopyError(false);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setCopyError(true);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitState === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      topic: String(formData.get("topic") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
      locale: activeLocale,
    };

    setSubmitState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.status === 429) {
        setSubmitState("rate_limited");
        return;
      }

      const result = (await response.json()) as {
        ok?: boolean;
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
              name: payload.name,
              email: payload.email,
              topic: payload.topic,
              message: payload.message,
              _replyto: payload.email,
              _subject: `[berataydin.com] ${payload.topic} — ${payload.name}`,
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
          setSubmitState("error");
          return;
        }
        setSubmitState("sent");
        form.reset();
        return;
      }

      if (!response.ok || !result.ok) {
        setSubmitState("error");
        return;
      }

      setSubmitState("sent");
      form.reset();
    } catch {
      setSubmitState("error");
    }
  }

  const statusText =
    submitState === "sent"
      ? copy.successMessage
      : submitState === "rate_limited"
        ? copy.rateLimitMessage
        : submitState === "error"
          ? copy.errorMessage
          : copy.footerHint;

  return (
    <main className="pg pg--contact" aria-labelledby="contact-title">
      <div className="pg__inner">
        <header className="pg-hero pg-contact-hero">
          <h1 id="contact-title" className="pg-title pg-contact-title">
            {copy.title}
          </h1>
          <p className="pg-lead pg-contact-lead">{copy.lead}</p>
          <hr className="pg-divider pg-contact-divider" />
        </header>

        <div className="pg-contact-layout">
          <div className="pg-contact-stack">
            <article className="pg-card pg-contact-panel">
              <div className="pg-contact-panel__head">
                <h2>{copy.channelsHeading}</h2>
              </div>

              <div className="pg-contact-email">
                <a href="mailto:hello@berataydin.com">
                  <Mail size={16} aria-hidden="true" />
                  <span>hello@berataydin.com</span>
                </a>
                <button
                  type="button"
                  className="pg-btn pg-btn--ghost pg-btn--sm"
                  onClick={() => void copyEmail()}
                >
                  {emailCopied ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  {emailCopied ? copy.copiedLabel : copy.copyLabel}
                </button>
              </div>
              {copyError && (
                <p className="pg-contact-copy-error" role="status">
                  {copy.copyError}
                </p>
              )}

              <div className="pg-contact-social">
                <a
                  className="pg-social-btn"
                  href="https://github.com/tisbect"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  className="pg-social-btn"
                  href="https://www.linkedin.com/in/tisbect/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <p className="pg-contact-location">
                <MapPin size={15} aria-hidden="true" />
                <span>{copy.locationLabel}</span>
                <small>UTC+3</small>
              </p>
            </article>

            <article className="pg-card pg-contact-panel">
              <h2>{copy.topicsHeading}</h2>
              <div className="pg-contact-services">
                {copy.topics.map((topic) => {
                  const Icon = topicIcons[topic.key];
                  return (
                    <div className="pg-contact-service" key={topic.key}>
                      <span className="pg-contact-service__icon">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <div>
                        <h3>{topic.title}</h3>
                        <p>{topic.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          </div>

          <section
            className="pg-card pg-contact-form-card"
            aria-labelledby="contact-form-title"
          >
            <header className="pg-contact-form-card__head">
              <h2 id="contact-form-title">{copy.formHeading}</h2>
              <p>{copy.formLead}</p>
            </header>
            <form
              className="pg-contact-form"
              onSubmit={(event) => void handleSubmit(event)}
              onChange={() => {
                if (submitState !== "idle" && submitState !== "sending") {
                  setSubmitState("idle");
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
              <div className="pg-contact-form__row">
                <label>
                  <span>{copy.nameLabel}</span>
                  <input
                    name="name"
                    autoComplete="name"
                    placeholder={copy.namePlaceholder}
                    minLength={2}
                    maxLength={120}
                    required
                  />
                </label>
                <label>
                  <span>{copy.emailLabel}</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={copy.emailPlaceholder}
                    maxLength={160}
                    required
                  />
                </label>
              </div>
              <label>
                <span>{copy.topicLabel}</span>
                <select name="topic" defaultValue="" required>
                  <option value="" disabled hidden>
                    {copy.topicPlaceholder}
                  </option>
                  {copy.topicOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="pg-contact-form__message">
                <span>{copy.messageLabel}</span>
                <textarea
                  name="message"
                  placeholder={copy.messagePlaceholder}
                  rows={5}
                  minLength={5}
                  maxLength={4000}
                  required
                />
              </label>
              <div className="pg-contact-form__footer">
                <p
                  className={`pg-form-feedback ${
                    submitState === "sent"
                      ? "is-success"
                      : submitState === "error" || submitState === "rate_limited"
                        ? "is-error"
                        : ""
                  }`}
                  role={
                    submitState === "error" || submitState === "rate_limited"
                      ? "alert"
                      : "status"
                  }
                  aria-live="polite"
                >
                  {submitState === "sent" && (
                    <CheckCircle2 size={15} aria-hidden="true" />
                  )}
                  <span>{statusText}</span>
                </p>
                <button
                  type="submit"
                  className="pg-btn"
                  disabled={submitState === "sending"}
                >
                  {submitState === "sending" ? (
                    <>
                      {copy.sendingLabel}
                      <Loader2
                        size={16}
                        className="pg-spin"
                        aria-hidden="true"
                      />
                    </>
                  ) : submitState === "sent" ? (
                    <>
                      {copy.sentLabel}
                      <Check size={16} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      {copy.submitLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
