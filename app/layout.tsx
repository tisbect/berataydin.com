import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SnowfallOverlay } from "@/components/effects/snowfall-overlay";
import "./globals.css";
import "./pages.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://berataydin.com");

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050506" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Berat Aydın",
  category: "technology",
  referrer: "origin-when-cross-origin",
  title: {
    default: "Berat Aydın — Yazılım Geliştirici",
    template: "%s",
  },
  description:
    "Berat Aydın'ın Node.js, React, Next.js, JavaScript, TypeScript ve yapay zeka odağındaki kişisel yazılım portfolyosu, açık kaynak projeleri ve teknik yayınları.",
  keywords: [
    "Berat Aydın",
    "Yazılım Geliştirici",
    "Software Developer",
    "Node.js",
    "React",
    "Next.js",
    "TypeScript",
    "Web Geliştirme",
    "Yapay Zeka",
    "berataydin.com",
  ],
  authors: [{ name: "Berat Aydın", url: siteUrl }],
  creator: "Berat Aydın",
  publisher: "Berat Aydın",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      {
        url: "/assets/brand/favicon.png?v=3",
        media: "(prefers-color-scheme: dark)",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/assets/brand/logo-black.png?v=3",
        media: "(prefers-color-scheme: light)",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/assets/brand/favicon.png?v=3",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "Berat Aydın",
    statusBarStyle: "black-translucent",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Berat Aydın",
    locale: "tr_TR",
    alternateLocale: ["en_US", "de_DE"],
    title: "Berat Aydın — Yazılım Geliştirici",
    description:
      "Node.js, React, Next.js ve yapay zeka odağındaki yazılım portfolyosu, açık kaynak projeler ve mühendislik yazıları.",
    url: siteUrl,
    images: [
      {
        url: "/assets/brand/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Berat Aydın — Yazılım Geliştirici",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@tisbect",
    title: "Berat Aydın — Yazılım Geliştirici",
    description:
      "Node.js, React, Next.js ve yapay zeka odağındaki yazılım portfolyosu, açık kaynak projeler ve teknik yayınlar.",
    images: ["/assets/brand/social-preview.png"],
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Berat Aydın",
      alternateName: "tisbect",
      url: siteUrl,
      jobTitle: "Software Developer",
      email: "mailto:hello@berataydin.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Istanbul",
        addressCountry: "TR",
      },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Doğuş University" },
        { "@type": "CollegeOrUniversity", name: "Istanbul University" },
      ],
      knowsAbout: [
        "Node.js",
        "React",
        "Next.js",
        "JavaScript",
        "TypeScript",
        "Frontend Development",
        "Backend Development",
        "Artificial Intelligence",
        "Web Architecture",
      ],
      sameAs: [
        "https://github.com/tisbect",
        "https://www.linkedin.com/in/tisbect/",
        "https://x.com/tisbect",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Berat Aydın",
      description:
        "Personal software developer portfolio, open-source projects, and technical publications.",
      inLanguage: ["tr", "en", "de"],
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try { const locale = location.pathname.split("/")[1]; if (["tr", "en", "de"].includes(locale)) document.documentElement.lang = locale; const saved = localStorage.getItem("theme"); const light = saved === "light" || (saved !== "dark" && matchMedia("(prefers-color-scheme: light)").matches); document.documentElement.classList.toggle("light", light); document.documentElement.classList.toggle("dark", !light); const snow = localStorage.getItem("site-snow") !== "off"; document.documentElement.classList.toggle("snow-on", snow); } catch {}',
          }}
        />
      </head>
      <body>
        <SnowfallOverlay />
        {children}
      </body>
    </html>
  );
}
