export type DictionaryCefr = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface DictionaryPhonetic {
  text: string;
  audioUrl?: string;
  accentLabel?: string;
}

export interface DictionaryDefinition {
  definition: string;
  example?: string;
  synonyms: string[];
  antonyms: string[];
}

export interface DictionaryMeaning {
  partOfSpeech: string;
  partOfSpeechBn: string;
  definitions: DictionaryDefinition[];
  synonyms: string[];
  antonyms: string[];
}

export interface DictionaryEntry {
  word: string;
  phonetic: string;
  phonetics: DictionaryPhonetic[];
  origin?: string;
  meanings: DictionaryMeaning[];
  synonyms: string[];
  antonyms: string[];
  sourceUrls: string[];
  licenseName?: string;
  licenseUrl?: string;
}

export interface SavedVocabEntry {
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningEn: string;
  meaningBn: string;
  exampleEn?: string;
  cefr?: DictionaryCefr;
  savedAt: number;
  /** SM-2 spaced-repetition scheduling fields */
  easeFactor?: number;
  intervalDays?: number;
  repetitions?: number;
  dueAt?: number;
  lastReviewedAt?: number;
}
