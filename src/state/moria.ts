/** What you have done in Moria: whether the Doors know you, and what you carved in the stone. */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useSyncExternalStore } from 'react';

export const MORIA_KEY = 'arda.moria.v1';
/** As much as the stone has room for. */
export const MOST_LETTERS = 24;

export interface Moria {
  /** The word has been spoken. */
  spoken: boolean;
  carving: string;
}

const NOTHING: Moria = { spoken: false, carving: '' };
let moria = NOTHING;
let asked = false;
const listeners = new Set<() => void>();

export function soundMoria(raw: unknown): Moria {
  const saved = (typeof raw === 'object' && raw !== null ? raw : {}) as Partial<Moria>;
  return {
    spoken: saved.spoken === true,
    carving: typeof saved.carving === 'string' ? saved.carving.slice(0, MOST_LETTERS) : '',
  };
}

function tell(next: Moria) {
  moria = next;
  listeners.forEach((l) => l());
}

export function changeMoria(change: Partial<Moria>) {
  tell({ ...moria, ...change });
  AsyncStorage.setItem(MORIA_KEY, JSON.stringify(moria)).catch(() => {});
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export function useMoria(): Moria {
  useEffect(() => {
    if (asked) return;
    asked = true;
    AsyncStorage.getItem(MORIA_KEY)
      .then((text) => {
        // Unless something has been done here already.
        if (text && moria === NOTHING) tell(soundMoria(JSON.parse(text)));
      })
      .catch(() => {});
  }, []);
  return useSyncExternalStore(
    subscribe,
    () => moria,
    () => NOTHING,
  );
}
