import type { Metadata } from "next";
import { LabsPlayground } from "@/components/LabsPlayground";

export const metadata: Metadata = {
  title: "Interactive Grammar, Translation & Dictation Labs",
  description:
    "Practice all six Lexicon interactive labs in one studio: 108 Irregular Verbs, 12-Tense Matrix, Voice Transformer, Error-Spotting Workbench, Bengali-to-English Translation Lab, and Listening & Dictation.",
};

export default function LabsPage() {
  return <LabsPlayground />;
}
