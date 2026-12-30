/**
 * How far you have come in the First Age tales, persisted locally. For each hero
 * we keep the trail of chapters walked (the last is where you are, so stepping
 * back is just dropping it), and what has been earned for good.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { HERO_IDS, HeroId, TALES } from '@/data/tales';

export const TALES_KEY = 'arda.tales.v1';

export interface TaleProgress {
  trail: number[];
  /** Some ending has been reached. */
  finished: boolean;
  /** The tale's battle has been won. */
  won: boolean;
}

const FRESH: TaleProgress = { trail: [0], finished: false, won: false };
type Progress = Partial<Record<HeroId, TaleProgress>>;

interface TalesState {
  ready: boolean;
  progressOf: (hero: HeroId) => TaleProgress;
  goTo: (hero: HeroId, chapter: number) => void;
  stepBack: (hero: HeroId) => void;
  /** Back to the first chapter; what has been earned stays. */
  restart: (hero: HeroId) => void;
  recordVictory: (hero: HeroId) => void;
  /** Reached an ending: remember it, and let the tale begin anew next time. */
  finish: (hero: HeroId) => void;
  finished: HeroId[];
  won: HeroId[];
}

const TalesContext = createContext<TalesState | null>(null);

/** Keeps only what still fits the tales as they are now written. */
export function soundTales(raw: unknown): Progress {
  const out: Progress = {};
  if (typeof raw !== 'object' || raw === null) return out;
  for (const hero of HERO_IDS) {
    const saved = (raw as Record<string, Partial<TaleProgress> | undefined>)[hero];
    if (!saved) continue;
    const count = TALES[hero].chapters.length;
    const trail = Array.isArray(saved.trail) ? saved.trail : [];
    const sound = trail.length > 0 && trail.every((i) => Number.isInteger(i) && i >= 0 && i < count);
    out[hero] = { trail: sound ? trail : [0], finished: saved.finished === true, won: saved.won === true };
  }
  return out;
}

export function TalesProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<Progress>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(TALES_KEY);
        if (raw) setProgress(soundTales(JSON.parse(raw)));
      } catch {
        // First run or unreadable store: start fresh.
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(TALES_KEY, JSON.stringify(progress)).catch(() => {});
  }, [progress, ready]);

  const change = useCallback((hero: HeroId, edit: (p: TaleProgress) => TaleProgress) => {
    setProgress((prev) => ({ ...prev, [hero]: edit(prev[hero] ?? FRESH) }));
  }, []);

  const value = useMemo<TalesState>(
    () => ({
      ready,
      progressOf: (hero) => progress[hero] ?? FRESH,
      goTo: (hero, chapter) => change(hero, (p) => ({ ...p, trail: [...p.trail, chapter] })),
      stepBack: (hero) => change(hero, (p) => (p.trail.length > 1 ? { ...p, trail: p.trail.slice(0, -1) } : p)),
      restart: (hero) => change(hero, (p) => ({ ...p, trail: [0] })),
      recordVictory: (hero) => change(hero, (p) => ({ ...p, won: true })),
      finish: (hero) => change(hero, (p) => ({ ...p, trail: [0], finished: true })),
      finished: HERO_IDS.filter((h) => progress[h]?.finished),
      won: HERO_IDS.filter((h) => progress[h]?.won),
    }),
    [ready, progress, change],
  );

  return <TalesContext.Provider value={value}>{children}</TalesContext.Provider>;
}

export function useTales(): TalesState {
  const ctx = useContext(TalesContext);
  if (!ctx) throw new Error('useTales must be used within TalesProvider');
  return ctx;
}
