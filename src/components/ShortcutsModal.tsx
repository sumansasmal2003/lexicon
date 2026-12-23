"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Keyboard, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const GROUPS = [
  {
    title: { en: "Global Navigation", bn: "গ্লোবাল নেভিগেশন" },
    items: [
      { keys: ["⌘", "K"], desc: { en: "Search chapters, formulas & quick actions", bn: "অধ্যায়, সূত্র ও কুইক অ্যাকশন খুঁজুন" } },
      { keys: ["T"], desc: { en: "Switch between Light and Dark theme", bn: "লাইট ও ডার্ক থিম পরিবর্তন করুন" } },
      { keys: ["?"], desc: { en: "Toggle this keyboard shortcuts overlay", bn: "শর্টকাট তালিকা খুলুন/বন্ধ করুন" } },
      { keys: ["Esc"], desc: { en: "Close any open modal, menu or drawer", bn: "যেকোনো পপআপ বা মেনু বন্ধ করুন" } },
    ],
  },
  {
    title: { en: "Lesson Reader", bn: "পাঠ্য রিডার" },
    items: [
      { keys: ["["], desc: { en: "Toggle left curriculum sidebar", bn: "বাম পাঠ্যক্রম সাইডবার টগল" } },
      { keys: ["]"], desc: { en: "Toggle right outline sidebar", bn: "ডান সূচি সাইডবার টগল" } },
      { keys: ["F"], desc: { en: "Toggle distraction-free Focus Mode", bn: "ফোকাস মোড চালু/বন্ধ" } },
    ],
  },
  {
    title: { en: "Flashcard Flip Decks", bn: "ফ্ল্যাশকার্ড অনুশীলন" },
    items: [
      { keys: ["Space"], desc: { en: "Flip active card to reveal answer", bn: "কার্ড উল্টে উত্তর দেখুন" } },
      { keys: ["←"], desc: { en: "Mark Still Learning / next card", bn: "আবার শিখতে হবে হিসেবে চিহ্নিত করুন" } },
      { keys: ["→"], desc: { en: "Mark Got It / advance deck", bn: "জানা হয়ে গেছে হিসেবে চিহ্নিত করুন" } },
      { keys: ["S"], desc: { en: "Shuffle deck order", bn: "কার্ডগুলো এলোমেলো করুন" } },
    ],
  },
];

export function ShortcutsModal() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const typing =
        tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable;

      if (e.key === "Escape" && open) {
        setOpen(false);
        return;
      }
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && e.key === "?") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };

    window.addEventListener("lexicon-open-shortcuts", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("lexicon-open-shortcuts", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          onClick={() => setOpen(false)}
          className="print-hidden fixed inset-0 z-[130] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="studio-popover max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6"
          >
            <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-surface-inset text-ink">
                  <Keyboard className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-ink">
                    {lang === "bn" ? "কীবোর্ড শর্টকাট" : "Keyboard Shortcuts"}
                  </h2>
                  <p className="text-xs text-ink-muted">
                    {lang === "bn"
                      ? "যেকোনো সময় ? চাপুন"
                      : "Press ? anywhere to toggle this guide"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close shortcuts"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted transition hover:border-line-strong hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {GROUPS.map((group) => (
                <div key={group.title.en}>
                  <h3 className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    {lang === "bn" ? group.title.bn : group.title.en}
                  </h3>
                  <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface-inset/70">
                    {group.items.map((item) => (
                      <li
                        key={item.desc.en}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                      >
                        <span className="text-ink-body">
                          {lang === "bn" ? item.desc.bn : item.desc.en}
                        </span>
                        <span className="flex shrink-0 items-center gap-1">
                          {item.keys.map((k) => (
                            <kbd
                              key={k}
                              className="min-w-[24px] rounded-md border border-line-strong bg-surface-elevated px-1.5 py-0.5 text-center font-mono text-[11px] font-semibold text-ink"
                            >
                              {k}
                            </kbd>
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
