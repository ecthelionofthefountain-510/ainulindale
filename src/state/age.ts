/**
 * The Age the world is in, for as long as the app is open. The world map shows it,
 * and a land you visit sets it, so that you come out again in the same Age.
 */
import { useFocusEffect } from 'expo-router';
import { useCallback, useSyncExternalStore } from 'react';

export type Age = 'first' | 'second' | 'third';

let age: Age = 'third';
const listeners = new Set<() => void>();

export function setAge(next: Age) {
  if (next === age) return;
  age = next;
  listeners.forEach((tell) => tell());
}

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => {
    listeners.delete(tell);
  };
};

export function useAge(): Age {
  return useSyncExternalStore(
    subscribe,
    () => age,
    () => 'third' as const,
  );
}

let road = false;

/** Whether Aman was last reached by the Straight Road, and not over the seas of old. */
export const cameByRoad = () => road;
export function takeRoad(taken: boolean) {
  road = taken;
}

/** For a land's own screen: being here, you are in its Age, or in another that also has it.
 *  What lies before the Ages leaves the world as it was. */
export function useVisitedAge(here?: Age, also?: Age) {
  useFocusEffect(
    useCallback(() => {
      if (here && age !== also) setAge(here);
    }, [here, also]),
  );
}
