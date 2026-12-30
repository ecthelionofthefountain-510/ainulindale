/**
 * How you have fared in the trials of Mordor, persisted locally: true answers in
 * a row (at any depth, from one sitting to the next), the best round at each
 * depth, and the highest floor of the Dark Tower. The climb does not touch the row. An answer counts the moment it is given, so leaving a trial saves nothing.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { CLIMB_FLOORS, ROUND_LENGTH, TIERS } from '@/data/trials';

export const TRIALS_KEY = 'arda.trials.v1';

/** True answers in a row for the torch to burn at its highest. */
export const FULL_FIRE = 20;

interface TrialsRecord {
  streak: number;
  longest: number;
  /** True answers given in all. */
  right: number;
  /** Best score by tier id; a tier never finished is absent. */
  best: Record<string, number>;
  /** Highest floor reached in the Dark Tower. */
  tower: number;
}

const FRESH: TrialsRecord = { streak: 0, longest: 0, right: 0, best: {}, tower: 0 };

interface TrialsState extends TrialsRecord {
  recordAnswer: (right: boolean) => void;
  recordRound: (tierId: string, score: number) => void;
  recordFloor: (floor: number) => void;
}

const TrialsContext = createContext<TrialsState | null>(null);

const count = (n: unknown): number => (typeof n === 'number' && Number.isInteger(n) && n > 0 ? n : 0);

/** Keeps only what is sound, and fits the tiers as they now are. */
export function soundTrials(raw: unknown): TrialsRecord {
  if (typeof raw !== 'object' || raw === null) return FRESH;
  const saved = raw as Partial<Record<keyof TrialsRecord, unknown>>;
  const rounds = (typeof saved.best === 'object' && saved.best !== null ? saved.best : {}) as Record<string, unknown>;
  const best: Record<string, number> = {};
  for (const tier of TIERS) {
    if (tier.id in rounds) best[tier.id] = Math.min(count(rounds[tier.id]), tier.trials.length, ROUND_LENGTH);
  }
  const streak = count(saved.streak);
  const longest = Math.max(streak, count(saved.longest));
  return { streak, longest, right: Math.max(longest, count(saved.right)), best, tower: Math.min(CLIMB_FLOORS, count(saved.tower)) };
}

export function TrialsProvider({ children }: { children: React.ReactNode }) {
  const [record, setRecord] = useState<TrialsRecord>(FRESH);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(TRIALS_KEY);
        if (raw) setRecord(soundTrials(JSON.parse(raw)));
      } catch {
        // First run or unreadable store: start fresh.
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(TRIALS_KEY, JSON.stringify(record)).catch(() => {});
  }, [record, ready]);

  const recordAnswer = useCallback((right: boolean) => {
    setRecord((r) => {
      if (!right) return { ...r, streak: 0 };
      const streak = r.streak + 1;
      return { ...r, streak, longest: Math.max(r.longest, streak), right: r.right + 1 };
    });
  }, []);

  const recordRound = useCallback((tierId: string, score: number) => {
    setRecord((r) => ({ ...r, best: { ...r.best, [tierId]: Math.max(r.best[tierId] ?? 0, score) } }));
  }, []);

  const recordFloor = useCallback((floor: number) => {
    setRecord((r) => (floor > r.tower ? { ...r, tower: floor } : r));
  }, []);

  const value = useMemo<TrialsState>(
    () => ({ ...record, recordAnswer, recordRound, recordFloor }),
    [record, recordAnswer, recordRound, recordFloor],
  );

  return <TrialsContext.Provider value={value}>{children}</TrialsContext.Provider>;
}

export function useTrials(): TrialsState {
  const ctx = useContext(TrialsContext);
  if (!ctx) throw new Error('useTrials must be used within TrialsProvider');
  return ctx;
}
