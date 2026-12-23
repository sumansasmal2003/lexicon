"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CURRICULUM_STAGES as LOCAL_STAGES } from "@/curriculum/meta";
import type { LessonMeta, LocalizedText, StageDefinition } from "@/curriculum/types";
import type { GrammarDataSource } from "@/lib/grammar-types";

export interface FlatLessonMeta extends LessonMeta {
  stageTitle: LocalizedText;
  levelLabel: string;
}

interface GrammarMetaContextValue {
  stages: StageDefinition[];
  allLessons: FlatLessonMeta[];
  totalLessons: number;
  source: GrammarDataSource;
  hydratedFromApi: boolean;
  isLessonReady: (stage: string, slug: string) => boolean;
  refreshGrammarMeta: () => Promise<void>;
}

function flattenStages(stages: StageDefinition[]): FlatLessonMeta[] {
  return stages.flatMap((stage) =>
    stage.lessons.map((lesson) => ({
      ...lesson,
      stageTitle: stage.title,
      levelLabel: stage.levelLabel,
    }))
  );
}

const DEFAULT_FLAT = flattenStages(LOCAL_STAGES);

const GrammarMetaContext = createContext<GrammarMetaContextValue>({
  stages: LOCAL_STAGES,
  allLessons: DEFAULT_FLAT,
  totalLessons: DEFAULT_FLAT.length,
  source: "local-fallback",
  hydratedFromApi: false,
  isLessonReady: () => true,
  refreshGrammarMeta: async () => {},
});

export const GRAMMAR_META_REFRESH_EVENT = "lexicon-grammar-meta-updated";

export function GrammarMetaProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [stages, setStages] = useState<StageDefinition[]>(LOCAL_STAGES);
  const [source, setSource] = useState<GrammarDataSource>("local-fallback");
  const [hydratedFromApi, setHydratedFromApi] = useState(false);

  const refreshGrammarMeta = useCallback(async () => {
    try {
      const res = await fetch("/api/grammar/meta", { cache: "no-store" });
      if (!res.ok) return;
      const json = (await res.json()) as {
        ok?: boolean;
        source?: GrammarDataSource;
        stages?: StageDefinition[];
      };
      if (json.ok && Array.isArray(json.stages) && json.stages.length > 0) {
        setStages(json.stages);
        setSource(json.source === "mongodb" ? "mongodb" : "local-fallback");
        setHydratedFromApi(true);
      }
    } catch {
      // Keep local fallback silently
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/grammar/meta", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok || cancelled) return;
        const json = (await res.json()) as {
          ok?: boolean;
          source?: GrammarDataSource;
          stages?: StageDefinition[];
        };
        if (
          !cancelled &&
          json.ok &&
          Array.isArray(json.stages) &&
          json.stages.length > 0
        ) {
          setStages(json.stages);
          setSource(json.source === "mongodb" ? "mongodb" : "local-fallback");
          setHydratedFromApi(true);
        }
      })
      .catch(() => {
        // Keep local fallback silently
      });

    const onRefresh = () => {
      void refreshGrammarMeta();
    };
    window.addEventListener(GRAMMAR_META_REFRESH_EVENT, onRefresh);
    return () => {
      cancelled = true;
      window.removeEventListener(GRAMMAR_META_REFRESH_EVENT, onRefresh);
    };
  }, [refreshGrammarMeta]);

  const allLessons = useMemo(() => flattenStages(stages), [stages]);

  const readyKeySet = useMemo(() => {
    const s = new Set<string>();
    for (const l of allLessons) {
      s.add(`${l.stage}/${l.slug}`);
    }
    return s;
  }, [allLessons]);

  const isLessonReady = useCallback(
    (stage: string, slug: string) => readyKeySet.has(`${stage}/${slug}`),
    [readyKeySet]
  );

  const value = useMemo<GrammarMetaContextValue>(
    () => ({
      stages,
      allLessons,
      totalLessons: allLessons.length,
      source,
      hydratedFromApi,
      isLessonReady,
      refreshGrammarMeta,
    }),
    [stages, allLessons, source, hydratedFromApi, isLessonReady, refreshGrammarMeta]
  );

  return (
    <GrammarMetaContext.Provider value={value}>
      {children}
    </GrammarMetaContext.Provider>
  );
}

export const useGrammarMeta = () => useContext(GrammarMetaContext);
