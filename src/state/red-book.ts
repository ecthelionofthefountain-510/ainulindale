/**
 * The Red Book: everything the app remembers about you, as one file you can keep
 * somewhere safe and read in again on another phone. All of it otherwise lives
 * only in this browser's storage.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

import { JOURNAL_KEY, soundJournal } from '@/state/journal';
import { MORIA_KEY, soundMoria } from '@/state/moria';
import { READING_KEY, soundReading } from '@/state/reading';
import { DAYS_KEY, dayOf, soundDays } from '@/state/reading-days';
import { soundTales, TALES_KEY } from '@/state/tales';
import { soundTrials, TRIALS_KEY } from '@/state/trials';

/** When a copy was last saved. Not part of the book. */
const KEPT_KEY = 'arda.kept.v1';
/** What was here before a copy was read in, so that it can be put back. */
const BEFORE_KEY = 'arda.before.v1';

const VERSION = 1;
/** Far more than a lifetime's reading comes to. */
export const MOST_BYTES = 2_000_000;

/** Each part passes through its own store's check, so a damaged file can do no harm. */
const PARTS: Record<string, (raw: unknown) => unknown> = {
  [READING_KEY]: soundReading,
  [DAYS_KEY]: soundDays,
  [JOURNAL_KEY]: soundJournal,
  [TRIALS_KEY]: soundTrials,
  [TALES_KEY]: soundTales,
  [MORIA_KEY]: soundMoria,
};

export interface RedBook {
  app: 'arda';
  version: number;
  /** ISO time, or empty if the file does not say. */
  savedAt: string;
  parts: Record<string, unknown>;
}

function parse(text: string | null): unknown {
  try {
    return text === null ? null : JSON.parse(text);
  } catch {
    return null;
  }
}

/** The book as it stands now. */
export async function writeBook(): Promise<RedBook> {
  const saved = await AsyncStorage.multiGet(Object.keys(PARTS));
  const parts: RedBook['parts'] = {};
  for (const [key, text] of saved) {
    if (text !== null) parts[key] = PARTS[key](parse(text));
  }
  return { app: 'arda', version: VERSION, savedAt: new Date().toISOString(), parts };
}

export type Opened = { book: RedBook } | { problem: string };

/** Makes sense of a file's text, or says what is wrong with it. */
export function openBook(text: string): Opened {
  const raw = parse(text) as Partial<RedBook> | null;
  if (typeof raw !== 'object' || raw === null || raw.app !== 'arda' || typeof raw.parts !== 'object' || raw.parts === null) {
    return { problem: 'That file is not a copy of your Red Book.' };
  }
  if (typeof raw.version !== 'number' || raw.version > VERSION) {
    return { problem: 'That copy was written by a newer Arda. Update the app here first.' };
  }
  const parts: RedBook['parts'] = {};
  for (const key of Object.keys(PARTS)) {
    if (Object.hasOwn(raw.parts, key)) parts[key] = PARTS[key](raw.parts[key]);
  }
  if (Object.keys(parts).length === 0) return { problem: 'There is nothing written in that copy.' };
  const savedAt = typeof raw.savedAt === 'string' && !Number.isNaN(Date.parse(raw.savedAt)) ? raw.savedAt : '';
  return { book: { app: 'arda', version: raw.version, savedAt, parts } };
}

export interface Contents {
  works: number;
  pages: number;
  days: number;
  tales: number;
  answers: number;
}

/** What is in a book, counted. */
export function contentsOf(book: RedBook): Contents {
  const journal = soundJournal(book.parts[JOURNAL_KEY]);
  return {
    works: soundReading(book.parts[READING_KEY]).length,
    pages: journal.past + Object.values(journal.bookmarks).reduce((sum, b) => sum + b.page, 0),
    days: soundDays(book.parts[DAYS_KEY]).length,
    tales: Object.values(soundTales(book.parts[TALES_KEY])).filter((p) => p.finished).length,
    answers: soundTrials(book.parts[TRIALS_KEY]).right,
  };
}

/** Puts a book in place of all that is here. The stores must be read anew afterwards. */
async function lay(book: RedBook) {
  await AsyncStorage.multiSet(Object.entries(book.parts).map(([key, part]) => [key, JSON.stringify(part)]));
  const absent = Object.keys(PARTS).filter((key) => !(key in book.parts));
  if (absent.length > 0) await AsyncStorage.multiRemove(absent);
}

/** Reads a copy in, remembering what was here before. */
export async function restoreBook(book: RedBook) {
  await AsyncStorage.setItem(BEFORE_KEY, JSON.stringify(await writeBook()));
  await lay(book);
}

/** What was here before the last copy was read in, if anything. */
export async function bookBefore(): Promise<RedBook | null> {
  const text = await AsyncStorage.getItem(BEFORE_KEY);
  const opened = text === null ? null : openBook(text);
  return opened && 'book' in opened ? opened.book : null;
}

/** Undoes the last reading-in. */
export async function putBack(book: RedBook) {
  await lay(book);
  await AsyncStorage.removeItem(BEFORE_KEY);
}

/** The day a copy was last saved. */
export const lastKept = () => AsyncStorage.getItem(KEPT_KEY);
export const markKept = () => AsyncStorage.setItem(KEPT_KEY, dayOf(new Date()));

/** Plain text by its ending, which phones will let you send on; JSON files they often will not. */
export const fileName = (book: RedBook) => `arda-red-book-${dayOf(new Date(book.savedAt))}.txt`;
export const fileText = (book: RedBook) => JSON.stringify(book, null, 1);
