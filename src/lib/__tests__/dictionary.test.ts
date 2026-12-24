import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  detectAudioAccentLabel,
  normalizeDictionaryWord,
  parseFreeDictionaryResponse,
} from "../dictionary-api";
import {
  DICTIONARY_LETTER_COUNTS,
  DICTIONARY_LETTERS,
  DICTIONARY_TOTAL_WORDS,
  getNeighborWords,
  getWordOfTheDayFromIndex,
  getWordsForLetter,
  searchHeadwordIndex,
} from "../dictionary-index";

const SAMPLE_FREE_DICT_PAYLOAD = [
  {
    word: "resilient",
    phonetic: "/rɪˈzɪl.jənt/",
    phonetics: [
      {
        text: "/rɪˈzɪl.jənt/",
        audio: "https://api.dictionaryapi.dev/media/pronunciations/en/resilient-uk.mp3",
      },
      {
        text: "/rɪˈzɪl.jənt/",
        audio: "https://api.dictionaryapi.dev/media/pronunciations/en/resilient-us.mp3",
      },
    ],
    origin: "From Latin resilire ('to recoil').",
    license: { name: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0" },
    sourceUrls: ["https://en.wiktionary.org/wiki/resilient"],
    meanings: [
      {
        partOfSpeech: "adjective",
        definitions: [
          {
            definition: "Able to withstand or recover quickly from difficult conditions.",
            example: "Babies are generally far more resilient than new parents realize.",
            synonyms: ["tough", "strong"],
            antonyms: ["fragile"],
          },
        ],
        synonyms: ["adaptable", "tough"],
        antonyms: ["vulnerable", "fragile"],
      },
    ],
  },
];

describe("A–Z Headword Index & Free Dictionary API Parser", () => {
  it("contains 11,000+ sorted headwords across all 26 letters A–Z", () => {
    assert.equal(DICTIONARY_LETTERS.length, 26);
    assert.ok(DICTIONARY_TOTAL_WORDS >= 11000);
    let sum = 0;
    for (const ch of DICTIONARY_LETTERS) {
      const list = getWordsForLetter(ch);
      assert.ok(list.length > 0, `Letter ${ch} must have words`);
      assert.equal(list.length, DICTIONARY_LETTER_COUNTS[ch]);
      for (let i = 1; i < list.length; i++) {
        assert.ok(list[i - 1] < list[i], `Unsorted in ${ch}: ${list[i - 1]} >= ${list[i]}`);
      }
      sum += list.length;
    }
    assert.equal(sum, DICTIONARY_TOTAL_WORDS);
  });

  it("supports instant prefix autocomplete, neighbor lookup, and deterministic daily word", () => {
    const hits = searchHeadwordIndex("resil", 5);
    assert.ok(hits.includes("resilient"));

    const nb = getNeighborWords("resilient");
    assert.ok(nb);
    assert.equal(nb.letter, "R");
    assert.ok(nb.prev !== null && nb.next !== null);

    assert.equal(
      getWordOfTheDayFromIndex("2026-12-24"),
      getWordOfTheDayFromIndex("2026-12-24")
    );
  });

  it("normalizes punctuation and detects audio accent labels", () => {
    assert.equal(normalizeDictionaryWord('  "Resilient!"  '), "resilient");
    assert.equal(
      detectAudioAccentLabel("https://api.dictionaryapi.dev/media/pronunciations/en/hello-uk.mp3"),
      "UK"
    );
    assert.equal(
      detectAudioAccentLabel("https://api.dictionaryapi.dev/media/pronunciations/en/hello-us.mp3"),
      "US"
    );
  });

  it("parses Free Dictionary API responses cleanly", () => {
    const entry = parseFreeDictionaryResponse(SAMPLE_FREE_DICT_PAYLOAD, "resilient");
    assert.ok(entry);
    assert.equal(entry.word, "resilient");
    assert.equal(entry.phonetics.length, 2);
    assert.equal(entry.meanings[0].partOfSpeechBn, "বিশেষণ");
    assert.deepEqual(entry.synonyms, ["tough", "strong", "adaptable"]);
    assert.deepEqual(entry.antonyms, ["fragile", "vulnerable"]);
  });
});
