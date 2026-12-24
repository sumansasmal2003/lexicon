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
    shortcuts: [
      {
        name: "Timed Mock Test",
        short_name: "Mock Test",
        description: "Launch a timed CBT grammar mock exam",
        url: "/mock-test",
        icons: [{ src: "/pwa-icon/192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Mistake Notebook",
        short_name: "Mistakes",
        description: "Review SM-2 spaced repetition due questions",
        url: "/mistakes?filter=due",
        icons: [{ src: "/pwa-icon/192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "English Dictionary",
        short_name: "Dictionary",
        description: "Look up English definitions, IPA & audio via Free Dictionary API",
        url: "/dictionary",
        icons: [{ src: "/pwa-icon/192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Interactive Labs",
        short_name: "Labs",
        description: "6 Labs: Irregular verbs, tenses, voice, errors, BN→EN translation & dictation",
        url: "/labs",
        icons: [{ src: "/pwa-icon/192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Writing Studio",
        short_name: "Writing",
        description: "16 formats, blueprints, 96 models & Gemini AI evaluation",
        url: "/writing",
        icons: [{ src: "/pwa-icon/192", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
