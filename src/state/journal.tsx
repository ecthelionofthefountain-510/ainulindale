/**
 * The book in the reading chair, persisted locally: which work you are in the
 * middle of, a bookmark in every work you have begun, and so the pages you have
 * read in all.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { WORKS } from '@/data/works';

export const JOURNAL_KEY = 'arda.journal.v1';
const MOST_PAGES = 9999;

export interface Bookmark {
  page: number;
  /** Pages in your copy, if you have said. */
  total: number | null;
  finished: boolean;
}

interface Journal {
  current: string | null;
  bookmarks: Record<string, Bookmark>;
  /** Pages from earlier readings of works begun anew. */
  past: number;
}

const EMPTY: Journal = { current: null, bookmarks: {}, past: 0 };
const UNOPENED: Bookmark = { page: 0, total: null, finished: false };

interface JournalState {
  current: string | null;
  bookmarks: Record<string, Bookmark>;
  /** Pages read in all. */
  pages: number;
  /** Take a work to the chair. One already finished is begun anew. */
  begin: (id: string) => void;
  setPage: (page: number) => void;
  setTotal: (total: number | null) => void;
  /** Close the book on its last page, and empty the chair. */
  finish: () => void;
}

const JournalContext = createContext<JournalState | null>(null);

const whole = (n: unknown, most = MOST_PAGES): number =>
  typeof n === 'number' && Number.isFinite(n) ? Math.max(0, Math.min(most, Math.floor(n))) : 0;

export function soundJournal(raw: unknown): Journal {
  if (typeof raw !== 'object' || raw === null) return EMPTY;
  const saved = raw as Partial<Record<keyof Journal, unknown>>;
  const marks = (typeof saved.bookmarks === 'object' && saved.bookmarks !== null ? saved.bookmarks : {}) as Record<
    string,
    Partial<Bookmark> | null
  >;
  const bookmarks: Journal['bookmarks'] = {};
  for (const { id } of WORKS) {
    const mark = marks[id];
    if (!mark) continue;
    const total = whole(mark.total) || null;
    bookmarks[id] = { page: whole(mark.page, total ?? MOST_PAGES), total, finished: mark.finished === true };
  }
  const current = typeof saved.current === 'string' && saved.current in bookmarks ? saved.current : null;
  return { current, bookmarks, past: whole(saved.past, Number.MAX_SAFE_INTEGER) };
}

export function JournalProvider({ children }: { children: React.ReactNode }) {
  const [journal, setJournal] = useState<Journal>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(JOURNAL_KEY);
        if (raw) setJournal(soundJournal(JSON.parse(raw)));
      } catch {
        // First run or unreadable store: start fresh.
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(JOURNAL_KEY, JSON.stringify(journal)).catch(() => {});
  }, [journal, ready]);

  const begin = useCallback((id: string) => {
    setJournal((j) => {
      const mark = j.bookmarks[id] ?? UNOPENED;
      const anew = mark.finished;
      return {
        current: id,
        bookmarks: { ...j.bookmarks, [id]: anew ? { ...mark, page: 0, finished: false } : mark },
        past: anew ? j.past + mark.page : j.past,
      };
    });
  }, []);

  /** Change the bookmark of the book in the chair. */
  const edit = useCallback((change: (mark: Bookmark) => Bookmark, close = false) => {
    setJournal((j) => {
      if (!j.current) return j;
      const mark = change(j.bookmarks[j.current] ?? UNOPENED);
      return { ...j, current: close ? null : j.current, bookmarks: { ...j.bookmarks, [j.current]: mark } };
    });
  }, []);

  const value = useMemo<JournalState>(
    () => ({
      current: journal.current,
      bookmarks: journal.bookmarks,
      pages: journal.past + Object.values(journal.bookmarks).reduce((sum, b) => sum + b.page, 0),
      begin,
      setPage: (page) => edit((b) => ({ ...b, page: whole(page, b.total ?? MOST_PAGES) })),
      setTotal: (total) =>
        edit((b) => {
          const most = whole(total) || null;
          return { ...b, total: most, page: Math.min(b.page, most ?? MOST_PAGES) };
        }),
      finish: () => edit((b) => ({ ...b, page: b.total ?? b.page, finished: true }), true),
    }),
    [journal, begin, edit],
  );

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>;
}

export function useJournal(): JournalState {
  const ctx = useContext(JournalContext);
  if (!ctx) throw new Error('useJournal must be used within JournalProvider');
  return ctx;
}
