import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Berat Aydın — Yazılım Geliştirici",
    short_name: "Berat Aydın",
    description:
      "Node.js, React, Next.js ve yapay zeka odağındaki kişisel yazılım geliştirici portfolyosu.",
    start_url: "/tr",
    display: "standalone",
    background_color: "#050506",
    theme_color: "#050506",
    icons: [
      {
        src: "/assets/brand/favicon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
