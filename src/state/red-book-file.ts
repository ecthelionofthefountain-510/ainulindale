/**
 * Getting the Red Book out of the app as a file, and in again. The app ships on
 * the web, and this uses the browser's own means; elsewhere it is not offered.
 */
import { Platform } from 'react-native';

import { fileName, fileText, MOST_BYTES, openBook, Opened, RedBook } from '@/state/red-book';

export const CAN_KEEP = Platform.OS === 'web';

const asFile = (book: RedBook) => new File([fileText(book)], fileName(book), { type: 'text/plain' });

export function download(book: RedBook) {
  const url = URL.createObjectURL(asFile(book));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName(book);
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Whether this browser can hand a file to another app. */
export function canSend(): boolean {
  if (!CAN_KEEP || typeof navigator === 'undefined' || typeof navigator.canShare !== 'function') return false;
  return navigator.canShare({ files: [new File([''], 'a.txt', { type: 'text/plain' })] });
}

/** Offers the file to other apps. False if you thought better of it. */
export async function send(book: RedBook): Promise<boolean> {
  try {
    await navigator.share({ files: [asFile(book)], title: 'My Red Book' });
    return true;
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return false;
    throw e;
  }
}

/** Asks for a file and opens it. Must be called straight from a tap. */
export function pick(onOpened: (opened: Opened) => void) {
  const input = document.createElement('input');
  input.type = 'file';
  input.onchange = async () => {
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > MOST_BYTES) return onOpened({ problem: 'That file is not a copy of your Red Book.' });
    try {
      onOpened(openBook(await file.text()));
    } catch {
      onOpened({ problem: 'That file could not be read.' });
    }
  };
  input.click();
}
