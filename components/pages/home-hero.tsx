"use client";

export function HomeHero({ html }: { html: string }) {
  return (
    <div
      data-site-main="home"
      id="home-top"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
