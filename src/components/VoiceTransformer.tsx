"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, EyeOff, Eye, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

type VoiceCategory = "core" | "advanced";
type TokenRole = "subject" | "aux" | "verb" | "object" | "prep" | "rest";

interface VoiceToken {
  id: string;
  text: string;
  role: TokenRole;
  label: string;
  omittable?: boolean;
}

interface VoicePreset {
  id: string;
  category: VoiceCategory;
  name: string;
  bnName: string;
  formula: string;
  activeTokens: VoiceToken[];
  passiveTokens: VoiceToken[];
  canOmitAgent?: boolean;
  steps: { en: string; bn: string }[];
  note: { en: string; bn: string };
}

const ROLE_STYLES: Record<
  TokenRole,
  { chip: string; badge: string; dot: string; name: string }
> = {
  subject: {
    chip: "border-accent-border bg-accent-soft text-ink",
    badge: "text-ink",
    dot: "bg-ink",
    name: "Subject / Agent",
  },
  aux: {
    chip: "border-amber-500/35 bg-amber-500/10 text-amber-950 dark:text-amber-100",
    badge: "text-amber-700 dark:text-amber-300",
    dot: "bg-amber-400",
    name: "BE / Auxiliary",
  },
  verb: {
    chip: "border-emerald-500/35 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100",
    badge: "text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-400",
    name: "Main Verb / V3",
  },
  object: {
    chip: "border-orange-400/35 bg-orange-400/10 text-orange-950 dark:text-orange-100",
    badge: "text-orange-700 dark:text-orange-300",
    dot: "bg-orange-400",
    name: "Object / New Subject",
  },
  prep: {
    chip: "border-rose-500/35 bg-rose-500/10 text-rose-950 dark:text-rose-100",
    badge: "text-rose-700 dark:text-rose-300",
    dot: "bg-rose-400",
    name: "Preposition / Marker",
  },
  rest: {
    chip: "border-line bg-surface-inset text-ink-body",
    badge: "text-ink-muted",
    dot: "bg-neutral-500",
    name: "Complement / Time",
  },
};

const VOICE_PRESETS: VoicePreset[] = [
  // ---- CORE TENSES & MODALS ----
  {
    id: "present-simple",
    category: "core",
    name: "Present Simple",
    bnName: "বর্তমান সাধারণ",
    formula: "New S + am / is / are + V3 + (by + Agent)",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "Suman", role: "subject", label: "Subject" },
      { id: "verb", text: "writes", role: "verb", label: "V1 / V5" },
      { id: "obj", text: "clean code", role: "object", label: "Direct Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "Clean code", role: "object", label: "New Subject" },
      { id: "be", text: "is", role: "aux", label: "BE (Present)" },
      { id: "verb", text: "written", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "Suman", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "Promote Object 'clean code' to front as New Subject.", bn: "Object 'clean code'-কে শুরুতে নতুন Subject হিসেবে আনুন।" },
      { en: "Match Present Simple singular BE → 'is'.", bn: "Present Simple একবচন অনুযায়ী 'is' বসান।" },
      { en: "Convert 'writes' → V3 'written' + 'by Suman'.", bn: "'writes'-কে V3 'written' করে শেষে 'by Suman' যোগ করুন।" },
    ],
    note: {
      en: "Tense NEVER shifts: Present Simple Active stays Present Simple Passive ('is written', never '*was written').",
      bn: "Voice বদলালে Tense কখনো বদলায় না—Present Simple-এ সর্বদা am/is/are + V3 বসে।",
    },
  },
  {
    id: "present-continuous",
    category: "core",
    name: "Present Continuous",
    bnName: "বর্তমান চলমান",
    formula: "New S + am / is / are + BEING + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "The crew", role: "subject", label: "Subject" },
      { id: "aux", text: "is", role: "aux", label: "Aux" },
      { id: "verb", text: "repairing", role: "verb", label: "V-ing" },
      { id: "obj", text: "the pipes", role: "object", label: "Plural Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "The pipes", role: "object", label: "New Subject (Plur.)" },
      { id: "aux", text: "are being", role: "aux", label: "are + BEING" },
      { id: "verb", text: "repaired", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "the crew", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "Promote plural 'the pipes' → agreement flips 'is' to 'are'!", bn: "বহুবচন 'the pipes' Subject হওয়ায় 'is' বদলে 'are' হয়!" },
      { en: "Insert continuous marker 'being' before V3.", bn: "Continuous চিহ্ন হিসেবে V3-এর আগে 'being' বসান।" },
      { en: "Convert 'repairing' → V3 'repaired'.", bn: "'repairing'-কে V3 'repaired' করুন।" },
    ],
    note: {
      en: "Memory Hack: Every Continuous Passive MUST include 'BEING' right before V3.",
      bn: "মনে রাখার চাবিকাঠি: Continuous Passive মানেই V3-এর আগে 'being' বাধ্যতামূলক।",
    },
  },
  {
    id: "present-perfect",
    category: "core",
    name: "Present Perfect",
    bnName: "পুরাঘটিত বর্তমান",
    formula: "New S + have / has + BEEN + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "Riya", role: "subject", label: "Subject" },
      { id: "aux", text: "has", role: "aux", label: "Aux" },
      { id: "verb", text: "published", role: "verb", label: "V3" },
      { id: "obj", text: "sixty lessons", role: "object", label: "Plural Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "Sixty lessons", role: "object", label: "New Subject (Plur.)" },
      { id: "aux", text: "have been", role: "aux", label: "have + BEEN" },
      { id: "verb", text: "published", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "Riya", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "Plural 'Sixty lessons' shifts 'has' → 'have'.", bn: "বহুবচন 'Sixty lessons'-এর সাথে 'has' বদলে 'have' হয়।" },
      { en: "Insert Perfect Passive marker 'been' before V3.", bn: "Perfect চিহ্ন 'been' যোগ করুন।" },
    ],
    note: {
      en: "Every Perfect Passive (Present, Past, Future) ALWAYS inserts 'BEEN' before V3.",
      bn: "সকল Perfect Passive-এ V3-এর আগে 'been' বসে।",
    },
  },
  {
    id: "past-simple",
    category: "core",
    name: "Past Simple",
    bnName: "অতীত সাধারণ",
    formula: "New S + was / were + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "She", role: "subject", label: "Subject Pronoun" },
      { id: "verb", text: "baked", role: "verb", label: "V2" },
      { id: "obj", text: "a mango cake", role: "object", label: "Direct Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "A mango cake", role: "object", label: "New Subject" },
      { id: "be", text: "was", role: "aux", label: "BE (Past)" },
      { id: "verb", text: "baked", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "her", role: "subject", label: "Object Pronoun", omittable: true },
    ],
    steps: [
      { en: "Promote 'a mango cake' to New Subject.", bn: "'a mango cake'-কে নতুন Subject করুন।" },
      { en: "Insert Past Simple singular 'was' + V3 'baked'.", bn: "Past Simple অনুযায়ী 'was' + V3 'baked' বসান।" },
      { en: "Flip Subject pronoun 'She' → Object pronoun 'her' after 'by'.", bn: "'She' বদলে 'by'-এর পরে 'her' হয়।" },
    ],
    note: {
      en: "Pronoun case flips automatically: I ↔ me, he ↔ him, she ↔ her, we ↔ us, they ↔ them.",
      bn: "Pronoun-এর কারক বদলায়: I → me, he → him, she → her, we → us, they → them।",
    },
  },
  {
    id: "past-continuous",
    category: "core",
    name: "Past Continuous",
    bnName: "অতীত চলমান",
    formula: "New S + was / were + BEING + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "Kabir", role: "subject", label: "Subject" },
      { id: "aux", text: "was", role: "aux", label: "Past Aux" },
      { id: "verb", text: "reviewing", role: "verb", label: "V-ing" },
      { id: "obj", text: "two pull requests", role: "object", label: "Plural Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "Two pull requests", role: "object", label: "New Subject (Plur.)" },
      { id: "aux", text: "were being", role: "aux", label: "were + BEING" },
      { id: "verb", text: "reviewed", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "Kabir", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "Match plural 'Two pull requests' with 'were'.", bn: "বহুবচন Subject-এর সাথে 'were' বসান।" },
      { en: "Add 'being' + V3 'reviewed'.", bn: "'being' + V3 'reviewed' যোগ করুন।" },
    ],
    note: {
      en: "Never drop 'being'—'Two pull requests were reviewed' changes the tense to Past Simple!",
      bn: "'being' বাদ দিলে তা Past Simple হয়ে যাবে—Continuous ভাব রাখতে 'being' আবশ্যিক।",
    },
  },
  {
    id: "past-perfect",
    category: "core",
    name: "Past Perfect",
    bnName: "পুরাঘটিত অতীত",
    formula: "New S + had + BEEN + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "Volunteers", role: "subject", label: "Subject" },
      { id: "aux", text: "had", role: "aux", label: "Past Perf Aux" },
      { id: "verb", text: "distributed", role: "verb", label: "V3" },
      { id: "obj", text: "300 blankets", role: "object", label: "Direct Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "300 blankets", role: "object", label: "New Subject" },
      { id: "aux", text: "had been", role: "aux", label: "had + BEEN" },
      { id: "verb", text: "distributed", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "volunteers", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "'had' works for both singular & plural subjects.", bn: "একবচন ও বহুবচন উভয় ক্ষেত্রেই 'had' বসে।" },
      { en: "Insert 'been' directly before V3 'distributed'.", bn: "V3 'distributed'-এর আগে 'been' বসান।" },
    ],
    note: {
      en: "Cleanest tense to passivize: always 'had been + V3'.",
      bn: "সবচেয়ে সহজ নিয়ম: সর্বদা 'had been + V3'।",
    },
  },
  {
    id: "future-simple",
    category: "core",
    name: "Future Simple",
    bnName: "ভবিষ্যৎ সাধারণ",
    formula: "New S + will + BE + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "The team", role: "subject", label: "Subject" },
      { id: "aux", text: "will", role: "aux", label: "Future Modal" },
      { id: "verb", text: "launch", role: "verb", label: "V1" },
      { id: "obj", text: "the PDF exporter", role: "object", label: "Direct Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "The PDF exporter", role: "object", label: "New Subject" },
      { id: "aux", text: "will be", role: "aux", label: "will + BE" },
      { id: "verb", text: "launched", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "the team", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "Keep modal 'will', add base 'be', then V3 'launched'.", bn: "'will'-এর পরে মূল 'be' এবং V3 'launched' বসান।" },
    ],
    note: {
      en: "Remember: Future Continuous ('*will be being launched') is NOT used in standard Passive.",
      bn: "মনে রাখুন: Future Continuous-এর স্বাভাবিক Passive হয় না।",
    },
  },
  {
    id: "future-perfect",
    category: "core",
    name: "Future Perfect",
    bnName: "পুরাঘটিত ভবিষ্যৎ",
    formula: "New S + will have + BEEN + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "Ananya", role: "subject", label: "Subject" },
      { id: "aux", text: "will have", role: "aux", label: "Future Perf Aux" },
      { id: "verb", text: "tested", role: "verb", label: "V3" },
      { id: "obj", text: "the build", role: "object", label: "Direct Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "The build", role: "object", label: "New Subject" },
      { id: "aux", text: "will have been", role: "aux", label: "will have + BEEN" },
      { id: "verb", text: "tested", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "Ananya", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "Keep 'will have' intact, insert 'been', then keep V3 'tested'.", bn: "'will have'-এর পরে 'been' ও V3 'tested' বসান।" },
    ],
    note: {
      en: "Works cleanly with 'by Friday / by midnight' deadline phrases.",
      bn: "'by Friday / by midnight'-এর মতো ভবিষ্যৎ সময়সীমার সাথে ব্যবহৃত হয়।",
    },
  },
  {
    id: "modal-must",
    category: "core",
    name: "Modal (must / can)",
    bnName: "মডাল ভার্ব",
    formula: "New S + Modal + BE + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "We", role: "subject", label: "Subject" },
      { id: "aux", text: "must", role: "aux", label: "Modal" },
      { id: "verb", text: "protect", role: "verb", label: "Base V1" },
      { id: "obj", text: "old manuscripts", role: "object", label: "Direct Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "Old manuscripts", role: "object", label: "New Subject" },
      { id: "aux", text: "must be", role: "aux", label: "Modal + BE" },
      { id: "verb", text: "protected", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "us", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "After any modal (can, must, should, may), insert bare 'be' + V3.", bn: "যেকোনো Modal-এর পরে 'be + V3' বসান।" },
      { en: "Often omit vague 'by us' in formal notices!", bn: "আনুষ্ঠানিক নির্দেশে 'by us' বাদ দেওয়া বেশি স্বাভাবিক।" },
    ],
    note: {
      en: "Try toggling 'Omit by + Agent' above—notice how natural 'Old manuscripts must be protected.' sounds!",
      bn: "ওপরের 'Omit by + Agent' বাটনে ক্লিক করে দেখুন—'by us' ছাড়া বাক্যটি কত স্বাভাবিক শোনায়!",
    },
  },
  {
    id: "perfect-modal",
    category: "core",
    name: "Perfect Modal",
    bnName: "অতীত মডাল",
    formula: "New S + Modal + have BEEN + V3",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "Someone", role: "subject", label: "Vague Subject" },
      { id: "aux", text: "should have", role: "aux", label: "Perfect Modal" },
      { id: "verb", text: "locked", role: "verb", label: "V3" },
      { id: "obj", text: "the studio gate", role: "object", label: "Direct Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "The studio gate", role: "object", label: "New Subject" },
      { id: "aux", text: "should have been", role: "aux", label: "should have + BEEN" },
      { id: "verb", text: "locked", role: "verb", label: "V3" },
      { id: "prep", text: "by", role: "prep", label: "Omit Vague Agent!", omittable: true },
      { id: "agent", text: "someone", role: "subject", label: "Omit!", omittable: true },
    ],
    steps: [
      { en: "Insert 'been' between 'should have' and V3 'locked'.", bn: "'should have' এবং V3 'locked'-এর মাঝে 'been' বসান।" },
      { en: "Drop vague '*by someone' in real English!", bn: "অনির্দিষ্ট 'by someone' সর্বদা বাদ দিন!" },
    ],
    note: {
      en: "Over 75% of real-world passives omit vague agents like 'someone', 'people', or 'they'.",
      bn: "বাস্তব ইংরেজির ৭৫%-এর বেশি Passive বাক্যে 'by someone / by people' বাদ দেওয়া হয়।",
    },
  },

  // ---- ADVANCED PASSIVE STRUCTURES ----
  {
    id: "non-by-preposition",
    category: "advanced",
    name: "Non-'By' Preposition",
    bnName: "'by'-এর বদলে নির্দিষ্ট Preposition",
    formula: "New S + BE + V3 + WITH / TO / AT / IN + Agent",
    canOmitAgent: false,
    activeTokens: [
      { id: "agent", text: "Thick smoke", role: "subject", label: "Subject" },
      { id: "verb", text: "filled", role: "verb", label: "V2" },
      { id: "obj", text: "the kitchen", role: "object", label: "Direct Object" },
    ],
    passiveTokens: [
      { id: "obj", text: "The kitchen", role: "object", label: "New Subject" },
      { id: "be", text: "was", role: "aux", label: "BE (Past)" },
      { id: "verb", text: "filled", role: "verb", label: "V3" },
      { id: "prep", text: "with", role: "prep", label: "WITH (NOT 'by'!)" },
      { id: "agent", text: "thick smoke", role: "subject", label: "Substance" },
    ],
    steps: [
      { en: "Promote 'the kitchen' and add Past 'was' + V3 'filled'.", bn: "'the kitchen'-কে Subject করে 'was filled' বসান।" },
      { en: "Replace 'by' with fixed preposition 'WITH' ('filled with', 'known to', 'surprised at', 'contained in').", bn: "'by'-এর বদলে নির্দিষ্ট Preposition 'with' বসান!" },
    ],
    note: {
      en: "#1 Exam Goldmine: Never write '*filled by smoke' or '*known by me'—use 'filled WITH' and 'known TO'.",
      bn: "পরীক্ষার #১ ফাঁদ: কখনো '*filled by' বা '*known by' নয়—সঠিক হবে 'filled with' ও 'known to'।",
    },
  },
  {
    id: "double-object",
    category: "advanced",
    name: "Double Object (Retained)",
    bnName: "দ্বিকর্মক ক্রিয়া",
    formula: "Person + BE + V3 + Thing (Retained Object)",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "The principal", role: "subject", label: "Subject" },
      { id: "verb", text: "awarded", role: "verb", label: "Ditransitive V2" },
      { id: "obj", text: "Riya", role: "object", label: "Indirect Obj (Person)" },
      { id: "rest", text: "a gold medal", role: "rest", label: "Direct Obj (Thing)" },
    ],
    passiveTokens: [
      { id: "obj", text: "Riya", role: "object", label: "New Subject (Preferred)" },
      { id: "be", text: "was", role: "aux", label: "BE (Past)" },
      { id: "verb", text: "awarded", role: "verb", label: "V3" },
      { id: "rest", text: "a gold medal", role: "rest", label: "Retained Object" },
      { id: "prep", text: "by", role: "prep", label: "Agent Prep", omittable: true },
      { id: "agent", text: "the principal", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "Promote the PERSON ('Riya') as the natural Passive Subject.", bn: "ব্যক্তি ('Riya')-কে Subject করা সবচেয়ে স্বাভাবিক।" },
      { en: "Keep 'a gold medal' directly after V3 as the Retained Object.", bn: "বস্তু ('a gold medal') Retained Object হিসেবে Verb-এর পরেই থাকে।" },
      { en: "Alternative (Thing first): 'A gold medal was awarded TO Riya.'", bn: "বিকল্প: 'A gold medal was awarded TO Riya' (ব্যক্তির আগে 'to' ফেরে)।" },
    ],
    note: {
      en: "Trap: 'Explain / Suggest / Describe' CANNOT promote the person (*We were explained the rule is WRONG!).",
      bn: "সতর্কতা: 'explain / suggest / describe'-এ ব্যক্তিকে কখনো Passive Subject করা যায় না!",
    },
  },
  {
    id: "who-question",
    category: "advanced",
    name: "'Who' Interrogative",
    bnName: "'Who' প্রশ্নবোধক",
    formula: "By whom + Aux + New S + V3?",
    canOmitAgent: false,
    activeTokens: [
      { id: "agent", text: "Who", role: "subject", label: "Subject Wh-" },
      { id: "verb", text: "composed", role: "verb", label: "V2" },
      { id: "obj", text: "Gitanjali", role: "object", label: "Direct Object" },
      { id: "rest", text: "?", role: "rest", label: "Question" },
    ],
    passiveTokens: [
      { id: "prep", text: "By", role: "prep", label: "Fronted Prep" },
      { id: "agent", text: "whom", role: "subject", label: "Object Form" },
      { id: "be", text: "was", role: "aux", label: "Inverted Aux!" },
      { id: "obj", text: "Gitanjali", role: "object", label: "New Subject" },
      { id: "verb", text: "composed", role: "verb", label: "V3" },
      { id: "rest", text: "?", role: "rest", label: "Question" },
    ],
    steps: [
      { en: "Change Active Subject 'Who' → 'By whom'.", bn: "'Who' বদলে 'By whom' হয়।" },
      { en: "Keep question inversion: put 'was' BEFORE 'Gitanjali'!", bn: "প্রশ্নবোধক ক্রম অটুট রাখুন: 'was' বসবে 'Gitanjali'-এর আগে!" },
    ],
    note: {
      en: "Modern everyday alternative: 'Who was Gitanjali composed by?' (both keep 'was' before Subject).",
      bn: "আধুনিক কথ্য বিকল্প: 'Who was Gitanjali composed by?'।",
    },
  },
  {
    id: "negative-imperative",
    category: "advanced",
    name: "Negative Imperative",
    bnName: "না-বাচক Imperative",
    formula: "Let + Pronoun + NOT + be + V3",
    canOmitAgent: false,
    activeTokens: [
      { id: "aux", text: "Do not", role: "aux", label: "Neg. Imperative" },
      { id: "verb", text: "disturb", role: "verb", label: "Base V1" },
      { id: "obj", text: "him", role: "object", label: "Pronoun Object" },
    ],
    passiveTokens: [
      { id: "prep", text: "Let", role: "prep", label: "Imperative Passive" },
      { id: "obj", text: "him", role: "object", label: "Pronoun (Before 'not'!)" },
      { id: "aux", text: "not be", role: "aux", label: "not + BE" },
      { id: "verb", text: "disturbed", role: "verb", label: "V3" },
    ],
    steps: [
      { en: "Open with 'Let' + Object 'him'.", bn: "'Let'-এর পরে সরাসরি Object 'him' বসান।" },
      { en: "Place 'not' AFTER a pronoun object ('Let him not be disturbed' — NEVER '*Let not him'!).", bn: "Pronoun Object-এ 'not' সবসময় Pronoun-এর পরে বসে!" },
    ],
    note: {
      en: "For a Noun object, both 'Let not the gate be opened' and 'Let the gate not be opened' are valid.",
      bn: "Noun Object হলে 'Let not the gate...' এবং 'Let the gate not...' দুটিই চলে।",
    },
  },
  {
    id: "reporting-passive",
    category: "advanced",
    name: "Personal Reporting (C1)",
    bnName: "Personal Reporting (C1)",
    formula: "Subject + is/was + V3 + to have been + V3",
    canOmitAgent: false,
    activeTokens: [
      { id: "agent", text: "Experts", role: "subject", label: "Reporting S" },
      { id: "aux", text: "think that", role: "aux", label: "Reporting V" },
      { id: "obj", text: "this arch", role: "object", label: "Embedded S" },
      { id: "verb", text: "was carved", role: "verb", label: "Past Passive" },
      { id: "rest", text: "in 1720", role: "rest", label: "Past Time" },
    ],
    passiveTokens: [
      { id: "obj", text: "This arch", role: "object", label: "Promoted Subject" },
      { id: "aux", text: "is thought", role: "aux", label: "Present Passive" },
      { id: "prep", text: "to have been", role: "prep", label: "Perfect Passive Inf." },
      { id: "verb", text: "carved", role: "verb", label: "V3" },
      { id: "rest", text: "in 1720", role: "rest", label: "Past Time" },
    ],
    steps: [
      { en: "Promote embedded subject 'This arch' to front + 'is thought'.", bn: "ভেতরের Subject 'This arch'-কে সামনে এনে 'is thought' বসান।" },
      { en: "Earlier Passive action ('was carved in 1720') → Perfect Passive Infinitive 'to have been carved'.", bn: "অতীতের Passive ঘটনা বোঝাতে 'to have been carved' বসে।" },
    ],
    note: {
      en: "Impersonal twin: 'It is thought that this arch was carved in 1720.' (NEVER '*This arch is thought that...').",
      bn: "Impersonal বিকল্প: 'It is thought that this arch was carved in 1720.'।",
    },
  },
  {
    id: "causative-phrasal",
    category: "advanced",
    name: "Causative 'Make' + Restore 'To'",
    bnName: "Causative 'Make' ('to' ফেরে!)",
    formula: "Active: make + Obj + V1  →  Passive: BE + made + TO + V1",
    canOmitAgent: true,
    activeTokens: [
      { id: "agent", text: "The officer", role: "subject", label: "Subject" },
      { id: "verb", text: "made", role: "verb", label: "Causative V2" },
      { id: "obj", text: "everyone", role: "object", label: "Object" },
      { id: "rest", text: "wait outside", role: "rest", label: "Bare V1 (No 'to'!)" },
    ],
    passiveTokens: [
      { id: "obj", text: "Everyone", role: "object", label: "New Subject" },
      { id: "be", text: "was", role: "aux", label: "BE (Past)" },
      { id: "verb", text: "made", role: "verb", label: "V3" },
      { id: "prep", text: "to", role: "prep", label: "Restored 'TO'!" },
      { id: "rest", text: "wait outside", role: "rest", label: "Infinitive" },
      { id: "agent", text: "by the officer", role: "subject", label: "Agent", omittable: true },
    ],
    steps: [
      { en: "Promote 'everyone' + Past 'was made'.", bn: "'everyone'-কে Subject করে 'was made' বসান।" },
      { en: "RESTORE 'to' before 'wait' ('was made to wait' — applies to see, hear, make, help!).", bn: "Passive-এ 'wait'-এর আগে বাধ্যতামূলকভাবে 'to' ফিরিয়ে আনুন!" },
    ],
    note: {
      en: "Active 'make / see / hear' drop 'to', yet their Passive forms ALWAYS restore 'to' ('was seen to enter', 'was made to wait').",
      bn: "Active-এ 'to' উহ্য থাকলেও Passive-এ 'make / see / hear'-এর পরে 'to' ফিরে আসে।",
    },
  },
];

export function VoiceTransformer({
  defaultCategory = "core",
}: {
  defaultCategory?: VoiceCategory;
}) {
  const { lang } = useLanguage();
  const [category, setCategory] = useState<VoiceCategory>(defaultCategory);
  const [selectedId, setSelectedId] = useState<string>(
    defaultCategory === "advanced" ? "non-by-preposition" : "present-simple"
  );
  const [voice, setVoice] = useState<"active" | "passive">("active");
  const [omitAgent, setOmitAgent] = useState(false);

  const visiblePresets = VOICE_PRESETS.filter((p) => p.category === category);
  const activePreset =
    VOICE_PRESETS.find((p) => p.id === selectedId) ?? visiblePresets[0];

  const handleCategoryChange = (nextCat: VoiceCategory) => {
    setCategory(nextCat);
    const first = VOICE_PRESETS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedId(first.id);
      setOmitAgent(false);
    }
  };

  const displayedTokens =
    voice === "active"
      ? activePreset.activeTokens
      : activePreset.passiveTokens.filter(
          (t) => !(omitAgent && activePreset.canOmitAgent && t.omittable)
        );

  return (
    <div className="space-y-5 studio-bento rounded-2xl p-4 sm:p-6">
      {/* Header + Category Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
            <Sparkles className="h-4 w-4 text-accent-text" />
            {lang === "bn"
              ? "ইন্টারঅ্যাক্টিভ Voice Transformer ল্যাব"
              : "Interactive Active ↔ Passive Voice Transformer"}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {lang === "bn"
              ? "যেকোনো Tense বা উচ্চতর কাঠামো বেছে Active ↔ Passive বোতামে ক্লিক করে পদগুলোর অদলবদল দেখুন।"
              : "Select a tense or advanced structure, then toggle Active ↔ Passive to watch roles swap live."}
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-line bg-bg p-0.5">
          {(
            [
              { key: "core", en: "Core (10)", bn: "মূল (১০)" },
              { key: "advanced", en: "Advanced (6)", bn: "উচ্চতর (৬)" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleCategoryChange(tab.key)}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                category === tab.key
                  ? "bg-accent text-accent-fg shadow-2xs"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {lang === "bn" ? tab.bn : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* Preset Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {visiblePresets.map((preset) => {
          const selected = preset.id === activePreset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setSelectedId(preset.id);
                setOmitAgent(false);
              }}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                selected
                  ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
                  : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
              }`}
            >
              {lang === "bn" ? preset.bnName : preset.name}
            </button>
          );
        })}
      </div>

      {/* Interactive Stage */}
      <div className="space-y-4 rounded-xl border border-line bg-bg p-4 sm:p-5">
        {/* Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setVoice((v) => (v === "active" ? "passive" : "active"))
              }
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              {voice === "active"
                ? lang === "bn"
                  ? "Passive-এ রূপান্তর করুন"
                  : "Convert to Passive"
                : lang === "bn"
                  ? "Active-এ ফিরে যান"
                  : "Switch to Active"}
            </button>

            <span
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                voice === "active"
                  ? "border-accent-border bg-accent-soft text-ink"
                  : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              }`}
            >
              {voice === "active" ? "Active Voice" : "Passive Voice"}
            </span>
          </div>

          {voice === "passive" && activePreset.canOmitAgent && (
            <button
              type="button"
              onClick={() => setOmitAgent((o) => !o)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                omitAgent
                  ? "border-accent-border bg-accent-soft text-accent-text"
                  : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {omitAgent ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
              {omitAgent
                ? lang === "bn"
                  ? "by + Agent দেখান"
                  : "Show by + Agent"
                : lang === "bn"
                  ? "by + Agent বাদ দিন"
                  : "Omit by + Agent"}
            </button>
          )}
        </div>

        {/* Animated Color-Coded Sentence Tokens */}
        <div className="min-h-[84px] rounded-xl border border-line bg-surface/60 p-4">
          <div className="flex flex-wrap items-center gap-2">
            {displayedTokens.map((token) => {
              const style = ROLE_STYLES[token.role];
              return (
                <motion.div
                  key={`${activePreset.id}-${token.id}`}
                  layout
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                  className={`flex flex-col rounded-xl border px-3 py-2 ${style.chip}`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wide ${style.badge}`}
                  >
                    {token.label}
                  </span>
                  <span className="mt-0.5 text-sm font-semibold sm:text-base">
                    {token.text}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Formula Pill */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
            <code className="font-mono text-xs text-ink-body">
              {activePreset.formula}
            </code>
            <span className="text-[11px] font-medium text-ink-muted">
              {activePreset.name} · {activePreset.bnName}
            </span>
          </div>
        </div>

        {/* Step-by-Step Mechanical Breakdown */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            {lang === "bn" ? "রূপান্তরের ধাপসমূহ" : "Transformation Steps"}
          </p>
          <ol className="space-y-1 text-xs text-ink-body">
            {activePreset.steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-mono text-[11px] font-bold text-accent-text">
                  {idx + 1}.
                </span>
                <span>
                  {lang === "bn" ? step.bn : step.en}
                  {lang === "both" && (
                    <span className="ml-1.5 text-ink-muted">({step.bn})</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Context Note */}
        <div className="rounded-lg border border-line bg-surface px-3.5 py-2.5 text-xs text-ink-body">
          <span className="font-semibold text-accent-text">Tip: </span>
          {lang === "bn" ? activePreset.note.bn : activePreset.note.en}
          {lang === "both" && (
            <span className="mt-0.5 block text-[11px] text-ink-muted">
              {activePreset.note.bn}
            </span>
          )}
        </div>

        {/* Role Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line pt-3 text-[11px] text-ink-muted">
          {(["subject", "object", "aux", "verb", "prep"] as TokenRole[]).map(
            (role) => (
              <span key={role} className="inline-flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${ROLE_STYLES[role].dot}`}
                />
                {ROLE_STYLES[role].name}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
