import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/**
 * The time, to the half minute. Null until the page is live: the pages are
 * pre-rendered, and must not carry the hour they were built.
 */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const refresh = () => setNow(new Date());
    refresh();
    const timer = setInterval(refresh, 30_000);
    const sub = AppState.addEventListener('change', refresh);
    return () => {
      clearInterval(timer);
      sub.remove();
    };
  }, []);
  return now;
}
