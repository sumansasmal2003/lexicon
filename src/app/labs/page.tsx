import type { Metadata } from "next";
import { LabsPlayground } from "@/components/LabsPlayground";

export const metadata: Metadata = {
  title: "Interactive Grammar Labs Playground",
  description:
    "Practice all four Lexicon interactive grammar labs in one place: 108 Irregular Verbs with 3D Flashcards, 12-Tense Matrix, Voice Transformer, and Error-Spotting Workbench.",
};

export default function LabsPage() {
  return <LabsPlayground />;
}
