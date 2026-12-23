import { LessonContent } from "../types";

export const lesson54: LessonContent = {
  number: "54",
  slug: "subjunctive-and-unreal-past",
  stage: "stage-7",
  cefr: "C1–C2",
  readTime: "26 min read",
  title: {
    en: "The Subjunctive Mood & Unreal Past",
    bn: "Subjunctive Mood ও অবাস্তব অতীত (Unreal Past — C1–C2 স্তর)",
  },
  subtitle: {
    en: "Master English's formal mood of demand, necessity, and counterfactuality—covering the Mandative Subjunctive (bare V1, 'not + V1', passive 'be + V3'), UK 'should' alternatives, fact vs. demand shifts, formulaic idioms, Past Subjunctive 'were', and the complete 7-frame Unreal Past system.",
    bn: "ইংরেজির আনুষ্ঠানিক Subjunctive Mood সম্পূর্ণ আয়ত্ত করুন—Mandative Subjunctive (bare V1, 'not + V1', Passive 'be + V3'), ব্রিটিশ 'should' বিকল্প, সত্য বনাম নির্দেশের পার্থক্য, স্থির বাগধারা, Past Subjunctive 'were' এবং ৭টি Unreal Past কাঠামো।",
  },
  sections: [
    {
      id: "three-moods-and-mandative-basics",
      heading: {
        en: "1. The 3 Grammatical Moods & The Mandative Subjunctive Engine",
        bn: "১. ইংরেজি ক্রিয়ার ৩টি Mood এবং Mandative Subjunctive-এর মূল নিয়ম",
      },
      body: {
        en: "Verb MOOD shows the speaker's stance toward reality: INDICATIVE states facts ('She checks the logs'), IMPERATIVE gives commands ('Check the logs!'), and SUBJUNCTIVE expresses demands, recommendations, urgency, or counterfactual hypotheses ('The auditor insisted that she check the logs'). The Present (Mandative) Subjunctive uses the BARE BASE FORM (V1) for EVERY subject—NO '-s' for he/she/it, 'be' instead of 'am/is/are', and NO 'do/does' in negatives!",
        bn: "Indicative বাস্তব তথ্য জানায়, Imperative আদেশ দেয়, আর Subjunctive জরুরি দাবি, প্রস্তাব বা অবাস্তব কল্পনা প্রকাশ করে। Mandative Subjunctive-এ সব Subject-এর (he/she/it সহ) সাথে মূল Base Verb (V1) বসে, কোনো '-s' বসে না, 'is/was'-এর বদলে 'be' বসে এবং না-বাচকে 'do/does' ছাড়া সরাসরি 'not + V1' বসে!",
      },
      formula: "Active: ... that + S + BARE V1   |   Negative: ... that + S + NOT + V1   |   Passive: ... that + S + BE + V3   (NO '-s', NO 'does', NO Past backshift!)",
      table: {
        caption: {
          en: "Indicative vs. Mandative Subjunctive Forms",
          bn: "সাধারণ Indicative বনাম Mandative Subjunctive-এর পার্থক্য",
        },
        headers: [
          { en: "Form", bn: "ধরন" },
          { en: "Indicative", bn: "সাধারণ Indicative" },
          { en: "Mandative Subjunctive (C1–C2)", bn: "Mandative Subjunctive" },
        ],
        rows: [
          ["3rd-Person Sing. Active", "She submits the report.", "The board demands that she SUBMIT the report. (NO '-s'!)"],
          ["Verb 'Be' (Any Tense)", "He is / was punctual.", "It is vital that he BE punctual. · She insisted that he BE punctual."],
          ["Negative Subjunctive", "He does not share keys.", "Policy requires that he NOT SHARE keys. (NEVER *doesn't share!)"],
          ["Passive Subjunctive", "The server is backed up.", "Suman recommended that the server BE BACKED UP nightly."],
          ["British 'Should' Variant", "—", "US/Global Formal: '...that he be punctual.'  |  UK Formal: '...that he SHOULD be punctual.'"],
        ],
      },
    },
    {
      id: "mandative-subjunctive-triggers",
      heading: {
        en: "2. Complete Bank of Mandative Triggers (Verbs, Adjectives & Nouns)",
        bn: "২. Mandative Subjunctive সৃষ্টিকারী সকল শব্দ (Verb, Adjective ও Noun)",
      },
      body: {
        en: "Any main-clause trigger expressing demand, proposal, necessity, or official ruling activates the Mandative Subjunctive—regardless of whether the main verb is Present, Past, or Future.",
        bn: "মূল ক্লজে নির্দেশ, প্রস্তাব বা আবশ্যকতা বোঝানো নিচের Verb, Adjective বা Noun থাকলেই 'that'-ক্লজে Subjunctive বসে (মূল Verb Past হলেও!)।",
      },
      table: {
        caption: {
          en: "All 3 Families of Mandative Triggers",
          bn: "Mandative Subjunctive-এর ৩টি মূল পরিবার",
        },
        headers: [
          { en: "Family", bn: "শ্রেণি" },
          { en: "Key Trigger Words", bn: "মূল শব্দসমূহ" },
          { en: "Model Sentences", bn: "উদাহরণ" },
        ],
        rows: [
          ["1. Verbs", "advise, ask, command, decree, demand, insist, move, order, propose, recommend, request, require, stipulate, suggest, urge", "The judge ordered that the witness remain in court. · Ananya proposed that the sprint not be extended."],
          ["2. Adjectives", "advisable, crucial, desirable, essential, imperative, important, mandatory, necessary, preferable, urgent, vital", "It is imperative that every developer verify the checksum. · It was essential that he be informed."],
          ["3. Nouns", "advice, condition, decree, demand, insistence, motion, order, proposal, recommendation, request, requirement, ruling, suggestion", "Their sole condition was that Kabir lead the migration. · The ruling that the bridge be reinforced passed."],
        ],
      },
      comparisons: [
        {
          incorrect: "The mentor insisted that Riya reviews the logs and does not skips the unit tests.",
          correct: "The mentor insisted that Riya review the logs and not skip the unit tests.",
          explanation: {
            en: "Strip '-s' and 'does' completely after mandative 'insisted that': bare 'review' and 'not skip'.",
            bn: "Mandative 'insisted that'-এর পরে '-s' ও 'does' বাদ গিয়ে bare V1 ('review') এবং 'not skip' বসে।",
          },
        },
      ],
    },
    {
      id: "fact-vs-demand-meaning-shift",
      heading: {
        en: "3. C2 Nuance: Fact (Indicative) vs. Demand (Subjunctive) After 'Insist' & 'Suggest'",
        bn: "৩. C2 সূক্ষ্ম পার্থক্য: 'Insist' ও 'Suggest'-এর পরে বাস্তব তথ্য বনাম নির্দেশ/প্রস্তাব",
      },
      body: {
        en: "'Insist', 'suggest', and 'important' flip meaning completely depending on whether you choose Indicative (claiming a FACT) or Subjunctive (demanding/proposing an ACTION).",
        bn: "'Insist' এবং 'suggest'-এর পরে Indicative বসালে বাস্তব সত্য বোঝায়, আর Subjunctive বসালে কোনো কাজের নির্দেশ বা প্রস্তাব বোঝায়।",
      },
      table: {
        caption: {
          en: "Fact (Indicative) vs. Action Demand (Subjunctive)",
          bn: "তথ্য দাবি (Indicative) বনাম কাজের প্রস্তাব/নির্দেশ (Subjunctive)",
        },
        headers: [
          { en: "Trigger", bn: "শব্দ" },
          { en: "Indicative = FACT", bn: "Indicative = বাস্তব তথ্য" },
          { en: "Subjunctive = DEMAND / PROPOSAL", bn: "Subjunctive = দাবি / প্রস্তাব" },
        ],
        rows: [
          ["INSIST", "He insisted that Riya WAS innocent. (= claimed as a past fact)", "He insisted that Riya BE present at the hearing. (= demanded attendance)"],
          ["SUGGEST", "The log suggests that the leak COMES from line 42. (= implies a fact)", "Suman suggested that the team REWRITE line 42. (= proposed an action)"],
          ["IMPORTANT", "It is important that he KNOWS the truth. (= it matters that he already knows)", "It is important that he KNOW the truth by noon. (= make sure he is told!)"],
        ],
      },
    },
    {
      id: "formulaic-subjunctive-idioms-and-lest",
      heading: {
        en: "4. Formulaic Subjunctive Idioms & Formal 'Lest'",
        bn: "৪. স্থির Subjunctive বাগধারা (Formulaic) ও আনুষ্ঠানিক 'Lest'",
      },
      body: {
        en: "Over a dozen frozen C1–C2 expressions preserve the Present Subjunctive directly—alongside formal conjunction 'lest' (= for fear that), which takes bare V1 or 'should + V1' (NEVER 'not'!).",
        bn: "আধুনিক ইংরেজিতে বহু অভিজাত বাগধারা সরাসরি Present Subjunctive-এর ওপর গঠিত; আর 'lest'-এর পরে bare V1 বা 'should + V1' বসে (কখনো 'not' নয়!)।",
      },
      table: {
        caption: {
          en: "Essential Formulaic Subjunctive Idioms & 'Lest'",
          bn: "প্রধান Formulaic Subjunctive বাগধারা ও 'Lest'",
        },
        headers: [
          { en: "Idiom / Linker", bn: "বাগধারা / সংযোজক" },
          { en: "Meaning & Example", bn: "অর্থ ও উদাহরণ" },
        ],
        rows: [
          ["God bless you! / Long live...!", "Optative wishes (no '-s'): 'Long live our republic!' · 'God save the innocent!'"],
          ["Be that as it may,", "Even so / Nevertheless: 'Be that as it may, we still need automated backups.'"],
          ["Far be it from me to + V1", "I don't mean to seem critical: 'Far be it from me to interfere, yet this query looks slow.'"],
          ["Suffice it to say (that)...", "It is enough to say: 'Suffice it to say, all seven tests passed before midnight.'"],
          ["Come what may / If need be / So be it", "No matter what / If needed / I accept: 'Come what may, we will finish Stage 7.' · 'Extend it, if need be.'"],
          ["Heaven / God forbid · As it were · Whether it be", "Hope it never happens / So to speak / Whether it is: 'Heaven forbid that the levee breach!'"],
          ["lest + S + (should) + V1", "For fear that (NO 'not'!): 'Double-check every token lest a leak occur (or: should occur).'"],
        ],
      },
    },
    {
      id: "past-subjunctive-were-and-unreal-past-master-map",
      heading: {
        en: "5. Past Subjunctive ('Were') & The Complete 7-Frame Unreal Past Architecture",
        bn: "৫. Past Subjunctive ('Were') এবং ৭টি Unreal Past কাঠামোর পূর্ণ মানচিত্র",
      },
      body: {
        en: "English preserves ONE true Past Subjunctive form—'WERE' with singular subjects ('I/he/she/it')—and uses Past Simple (for unreal present/future) and Past Perfect (for unreal past) across all seven Unreal Past frames.",
        bn: "একবচন Subject-এর সাথে অবাস্তব 'WERE' হলো একমাত্র Past Subjunctive রূপ। বর্তমান/ভবিষ্যতের অবাস্তবতায় Past Simple এবং অতীতের অবাস্তবতায় Past Perfect বসে।",
      },
      formula: "Unreal PRESENT / FUTURE → Past Simple (V2) or WERE   ||   Unreal PAST → Past Perfect (had + V3)",
      table: {
        caption: {
          en: "All 7 Unreal Past Frames at a Glance",
          bn: "এক নজরে ইংরেজির ৭টি Unreal Past কাঠামো",
        },
        headers: [
          { en: "Frame", bn: "কাঠামো" },
          { en: "Present / Future Unreal", bn: "বর্তমান / ভবিষ্যৎ অবাস্তব" },
          { en: "Past Unreal", bn: "অতীত অবাস্তব" },
        ],
        rows: [
          ["1. 2nd & 3rd Conditionals", "If she were lead, she would simplify it.", "If she had been lead, she would have simplified it."],
          ["2. Wish / If only", "I wish I knew Bengali calligraphy.", "If only I had learned it earlier!"],
          ["3. As if / As though (Unreal vs. Real!)", "He talks as though he owned the studio. (Real fact: 'It looks as if it IS going to rain!')", "You look as if you had run a marathon."],
          ["4. Would rather (Diff. Subject)", "I'd rather you stayed indoors tonight.", "I'd rather you had told me yesterday."],
          ["5. It is (high / about) time + S", "It is high time the council repaired that bridge.", "(Overdue present/future ONLY)"],
          ["6. Suppose / Imagine", "Suppose we missed the last ferry—what then?", "Suppose he had forgotten the backup key!"],
          ["7. Inverted 'Were / Had'", "Were I to accept, I would relocate.", "Had I accepted, I would have relocated."],
        ],
      },
    },
    {
      id: "top-eight-subjunctive-traps",
      heading: {
        en: "6. Top 8 Subjunctive & Unreal Past Exam Traps Audit",
        bn: "৬. Subjunctive ও Unreal Past-এর ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Check these eight recurring C1–C2 traps before attempting the drill.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের সঠিক রূপ ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Subjunctive & Unreal Past Mistakes Repaired",
          bn: "Subjunctive ও Unreal Past-এর ৮টি ভুল ও সমাধান",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Adding '-s' in Subjunctive", "*The law requires that every driver carries an ID.", "The law requires that every driver CARRY an ID."],
          ["2. Using 'doesn't' in Negative Subjunctive", "*She urged that he doesn't resign.", "She urged that he NOT RESIGN."],
          ["3. Using 'is/was' in Passive Subjunctive", "*They demanded that the report was released.", "They demanded that the report BE RELEASED."],
          ["4. Backshifting After Past Trigger", "*He insisted that Kabir arrived at 8.", "He insisted that Kabir ARRIVE at 8."],
          ["5. '*Suggest sb to V1'", "*He suggested me to review the code.", "He suggested that I REVIEW the code."],
          ["6. Adding 'not' After 'Lest'", "*Save it lest the drive should not crash.", "Save it lest the drive crash / should crash."],
          ["7. Present Tense After 'It's high time + S'", "*It's high time we fix this leak.", "It's high time we FIXED this leak."],
          ["8. Subjunctive on Pure Past Fact", "*The witness insisted that the thief be tall.", "The witness insisted that the thief WAS tall."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l54-q1",
      prompt: {
        en: "Apply Active & Negative Mandative Subjunctive: 'The committee stipulated that every finalist ___ an original essay and ___ any unverified quotes.'",
        bn: "হ্যাঁ-বাচক ও না-বাচক Mandative Subjunctive-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "submits / does not include",
        "submitted / did not include",
        "submit / not include",
        "submit / doesn't include",
      ],
      correctIndex: 2,
      explanation: {
        en: "Mandative 'stipulated that' requires bare V1 ('submit') and negative 'not + bare V1' ('not include').",
        bn: "Mandative Subjunctive-এ '-s' ও 'does' ছাড়া সরাসরি 'submit' এবং 'not include' বসে।",
      },
    },
    {
      id: "l54-q2",
      prompt: {
        en: "Apply Passive Mandative Subjunctive after a Past Trigger: 'Suman recommended that the watcher ___ immediately and that stale tokens ___.'",
        bn: "Passive Mandative Subjunctive-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "was restarted / were cleared",
        "is restarted / are cleared",
        "be restarted / be cleared",
        "being restarted / being cleared",
      ],
      correctIndex: 2,
      explanation: {
        en: "Passive Mandative Subjunctive always uses 'be + V3' ('be restarted', 'be cleared') regardless of tense or number.",
        bn: "Passive Mandative Subjunctive-এ সর্বদা 'be + V3' ('be restarted', 'be cleared') বসে।",
      },
    },
    {
      id: "l54-q3",
      prompt: {
        en: "Fact vs. Proposal after 'suggest': (A) 'Forensic evidence suggests that the manuscript ___ authentic.' (B) 'The curator suggests that it ___ in a vault.'",
        bn: "বাস্তব ইঙ্গিত বনাম কাজের প্রস্তাব—সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "be / is stored",
        "is / be stored",
        "be / be stored",
        "was / was stored",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Implying a present fact takes Indicative 'is'; (B) proposing an action takes Passive Subjunctive 'be stored'.",
        bn: "(A) বাস্তব তথ্যে Indicative ('is'); (B) কাজের প্রস্তাবে Subjunctive ('be stored')।",
      },
    },
    {
      id: "l54-q4",
      prompt: {
        en: "Fact vs. Demand after 'insist': (A) 'Kabir insisted that he ___ at home during the storm.' (B) 'His mother insisted that he ___ indoors.'",
        bn: "'Insist'-এর পরে তথ্য বনাম নির্দেশের সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "be / stayed",
        "was / stay",
        "be / stay",
        "was / stayed",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Asserting a past fact takes Indicative 'was'; (B) issuing a demand takes Subjunctive bare 'stay'.",
        bn: "(A) অতীত তথ্যে Indicative ('was'); (B) নির্দেশে Subjunctive ('stay')।",
      },
    },
    {
      id: "l54-q5",
      prompt: {
        en: "Choose the sentence using BOTH a Mandative Adjective AND a Mandative Noun trigger accurately:",
        bn: "Mandative Adjective এবং Noun—উভয়েরই সঠিক Subjunctive প্রয়োগ কোন বাক্যে আছে?",
      },
      options: [
        "It is vital that Ananya checks the invoice, and the rule that every guest signs in is strict.",
        "It is vital that Ananya check the invoice, and the rule that every guest sign in is strict.",
        "It is vital that Ananya checked the invoice, and the rule that every guest signed in is strict.",
        "It is vital that Ananya doesn't miss the invoice, and the rule that every guest signs in is strict.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Both 'It is vital that Ananya check' and 'the rule that every guest sign in' use bare Subjunctive V1 cleanly.",
        bn: "উভয় অংশেই '-s' ছাড়া bare V1 ('check', 'sign in') বসেছে।",
      },
    },
    {
      id: "l54-q6",
      prompt: {
        en: "Complete BOTH Formulaic Subjunctive Idioms: '___ to criticize the blueprint, yet ___ that we will finish every drill before Sunday.'",
        bn: "দুটি Formulaic Subjunctive বাগধারার সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Far is it from me / come what will",
        "Far be it from me / suffice it to say",
        "Be it far from me / suffices it to say",
        "Far be it from me / if needs be",
      ],
      correctIndex: 1,
      explanation: {
        en: "The frozen idioms are 'Far be it from me' and 'suffice it to say' (never '*suffices' or '*Far is it').",
        bn: "সঠিক স্থির বাগধারা দুটি হলো 'Far be it from me' এবং 'suffice it to say'।",
      },
    },
    {
      id: "l54-q7",
      prompt: {
        en: "Complete the formal 'Lest' clause accurately: 'Riya kept an offline backup lest the auditorium Wi-Fi ___ during her talk.'",
        bn: "আনুষ্ঠানিক 'Lest'-এর সঠিক রূপ বেছে নিন:",
      },
      options: [
        "fails",
        "should not fail",
        "fail (or: should fail)",
        "failed not",
      ],
      correctIndex: 2,
      explanation: {
        en: "Formal 'lest' takes bare Subjunctive V1 ('fail') or 'should fail'—never '-s' and never 'not'.",
        bn: "'Lest'-এর পরে bare V1 ('fail') বা 'should fail' বসে—কখনো '-s' বা 'not' বসে না।",
      },
    },
    {
      id: "l54-q8",
      prompt: {
        en: "Real vs. Unreal 'As if / As though': (A) 'Look at those black clouds—it looks as if a Kalbaisakhi ___ about to hit!' (B) 'He gives orders as though he ___ the director.'",
        bn: "বাস্তব বনাম অবাস্তব 'as if / as though'-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "were / is",
        "is / were",
        "be / was",
        "were / were",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Real visible storm → Indicative 'is'; (B) counterfactual exaggeration → Past Subjunctive 'were'.",
        bn: "(A) বাস্তব লক্ষণে Indicative ('is'); (B) অবাস্তব কল্পনায় Past Subjunctive ('were')।",
      },
    },
    {
      id: "l54-q9",
      prompt: {
        en: "What does 'Be that as it may' mean in: 'Traffic was slow; be that as it may, we must still meet our 6 p.m. deadline'?",
        bn: "'Be that as it may' বাক্যাংশটির সঠিক অর্থ কী?",
      },
      options: [
        "Because that happened",
        "Even if that is true / Nevertheless",
        "I hope that never happens",
        "If it becomes necessary",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Be that as it may' concedes the earlier point and introduces a stronger contrast (= 'Nevertheless').",
        bn: "এর অর্থ 'তা যা-ই হোক না কেন / তা সত্ত্বেও' (Nevertheless)।",
      },
    },
    {
      id: "l54-q10",
      prompt: {
        en: "Apply Unreal Past across BOTH frames: 'It's about time the council ___ those streetlights, and suppose we ___ the last bus—how would we return?'",
        bn: "Unreal Past নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "fixes / miss",
        "fixed / missed",
        "fix / would miss",
        "had fixed / missed",
      ],
      correctIndex: 1,
      explanation: {
        en: "Both 'It's about time + Subject' and hypothetical 'Suppose + Subject' take Unreal Past Simple ('fixed', 'missed').",
        bn: "উভয় কাঠামোতেই Unreal Past Simple ('fixed', 'missed') বসে।",
      },
    },
    {
      id: "l54-q11",
      prompt: {
        en: "Identify the exact UK 'should' equivalent of the US Mandative Subjunctive:",
        bn: "আমেরিকান bare Subjunctive ও ব্রিটিশ 'should' বিকল্পের সঠিক সমার্থক জোড়া কোনটি?",
      },
      options: [
        "She urged that he takes care.  =  She urged that he should takes care.",
        "She urged that he be promoted.  =  She urged that he should be promoted.",
        "She urged him that he promoted.  =  She urged that he would be promoted.",
        "She urged that he is promoted.  =  She urged that he must promoted.",
      ],
      correctIndex: 1,
      explanation: {
        en: "US/Global formal 'that he be promoted' and UK formal 'that he should be promoted' are exact equivalents.",
        bn: "'that he be promoted' এবং 'that he should be promoted' সম্পূর্ণ সমার্থক।",
      },
    },
    {
      id: "l54-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Subjunctive & Unreal Past errors:",
        bn: "নিচের কোন বাক্যটিতে Subjunctive এবং Unreal Past-এর কোনো ভুল নেই?",
      },
      options: [
        "Heaven forbids that the dam breaks, and it is crucial that he doesn't delay.",
        "We can extend the workshop by an hour, if need be, provided that every participant submit their form by noon.",
        "It is high time that the club renovates its library, as if it has unlimited funds.",
        "The doctor advised that Kabir takes rest and didn't skip his walk.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'if need be' and 'provided that every participant submit' are both spotless Subjunctives.",
        bn: "'if need be' এবং 'every participant submit'—উভয়ই সম্পূর্ণ নির্ভুল Subjunctive।",
      },
    },
  ],
};
