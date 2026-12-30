/**
 * The days you have read, persisted locally as local calendar dates
 * ("2026-12-30"), and the streaks they make. A streak still stands on the day
 * after your last reading, until that day too has passed.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';

export const DAYS_KEY = 'arda.days.v1';

const two = (n: number) => String(n).padStart(2, '0');
/** The local calendar day, as "2026-12-30". */
export const dayOf = (d: Date) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;

/** Keeps only real calendar days, each once, in order. */
export function soundDays(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && shiftDay(d, 0) === d))].sort();
}

/** The calendar day `offset` days from `key`; safe across clock changes. */
export function shiftDay(key: string, offset: number): string {
  const [y, m, d] = key.split('-').map(Number);
  return dayOf(new Date(y, m - 1, d + offset));
}

/** Days in a row ending at `key`, which counts as 0 if it was not read. */
function runEndingAt(days: Set<string>, key: string): number {
  let n = 0;
  for (let day = key; days.has(day); day = shiftDay(day, -1)) n++;
  return n;
}

export function currentStreak(days: Set<string>, today: string): number {
  return runEndingAt(days, days.has(today) ? today : shiftDay(today, -1));
}

export function longestStreak(days: Set<string>): number {
  let best = 0;
  for (const day of days) {
    if (!days.has(shiftDay(day, 1))) best = Math.max(best, runEndingAt(days, day));
  }
  return best;
}

interface ReadingDaysState {
  today: string;
  days: Set<string>;
  readToday: boolean;
  streak: number;
  longest: number;
  /** Mark today as read, or take it back. */
  toggleToday: () => void;
  markToday: () => void;
}

const ReadingDaysContext = createContext<ReadingDaysState | null>(null);

export function ReadingDaysProvider({ children }: { children: React.ReactNode }) {
  const [days, setDays] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState(() => dayOf(new Date()));

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(DAYS_KEY);
        if (raw) {
          const sound = soundDays(JSON.parse(raw));
          setDays((prev) => new Set([...sound, ...prev]));
        }
      } catch {
        // First run or unreadable store: start fresh.
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(DAYS_KEY, JSON.stringify([...days].sort())).catch(() => {});
  }, [days, ready]);

  // The app may lie open past midnight, or be picked up again the next morning.
  useEffect(() => {
    const refresh = () => setToday(dayOf(new Date()));
    const timer = setInterval(refresh, 30_000);
    const sub = AppState.addEventListener('change', refresh);
    return () => {
      clearInterval(timer);
      sub.remove();
    };
  }, []);

  const toggleToday = useCallback(() => {
    const now = dayOf(new Date());
    setToday(now);
    setDays((prev) => {
      const next = new Set(prev);
      if (!next.delete(now)) next.add(now);
      return next;
    });
  }, []);

  const markToday = useCallback(() => {
    const now = dayOf(new Date());
    setToday(now);
    setDays((prev) => (prev.has(now) ? prev : new Set(prev).add(now)));
  }, []);

  const value = useMemo<ReadingDaysState>(
    () => ({
      today,
      days,
      readToday: days.has(today),
      streak: currentStreak(days, today),
      longest: longestStreak(days),
      toggleToday,
      markToday,
    }),
    [today, days, toggleToday, markToday],
  );

  return <ReadingDaysContext.Provider value={value}>{children}</ReadingDaysContext.Provider>;
}

export function useReadingDays(): ReadingDaysState {
  const ctx = useContext(ReadingDaysContext);
  if (!ctx) throw new Error('useReadingDays must be used within ReadingDaysProvider');
  return ctx;
}
