import type { Metadata } from "next";
import { DictionaryStudio } from "@/components/dictionary/DictionaryStudio";

export const metadata: Metadata = {
  title: "English Dictionary (Free Dictionary API)",
  description:
    "Look up any English word via the Free Dictionary API (dictionaryapi.dev) with IPA phonetics, UK/US audio pronunciations, definitions, examples, synonyms, antonyms, and an SM-2 vocabulary deck.",
};

export default function DictionaryPage() {
  return <DictionaryStudio />;
}
