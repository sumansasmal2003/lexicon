import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Lexicon — Complete English Grammar Studio",
    short_name: "Lexicon",
    description:
      "7-stage, 60-chapter bilingual English grammar studio (English + বাংলা) with interactive labs, writing formats, mock tests, and textbooks.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#070707",
    theme_color: "#070707",
    categories: ["education", "books"],
    icons: [
      {
        src: "/pwa-icon/192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-icon/512",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-icon/maskable-512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
