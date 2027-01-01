/**
 * Lets the system "back" (Android's back gesture, the browser back button) close
 * what's on top — an open sheet first, then the scene itself with its fly-out —
 * instead of the router yanking you straight to the map.
 *
 * Native: a plain BackHandler listener. Web (how the app ships): while a guard is
 * active we push a duplicate history entry (same URL, same router state), so a
 * back press only pops that duplicate. A capture-phase popstate listener catches
 * it before expo-router's own listener sees it and hands it to the top guard.
 * Guards stack: the newest active one handles the press.
 */
import { useEffect, useRef } from 'react';
import { BackHandler, Platform } from 'react-native';

interface Guard {
  onBack: () => void;
  /** The guard's history entry was already popped by a back press. */
  consumed: boolean;
}

const stack: Guard[] = [];
/** Pops we trigger ourselves (to drop a guard's entry) and must hide from the router. */
let ownPops = 0;
/** Waiting for those pops to land. */
let settled: (() => void)[] = [];

function onPopState(e: PopStateEvent) {
  if (ownPops > 0) {
    ownPops--;
    e.stopImmediatePropagation();
    if (ownPops === 0) {
      const waiting = settled;
      settled = [];
      waiting.forEach((run) => run());
    }
    return;
  }
  const top = stack.pop();
  if (!top) return;
  e.stopImmediatePropagation();
  top.consumed = true;
  top.onBack();
}

// On the window itself listeners are called in the order they came, capturing or not. So
// this has to be in place before the router's own, and the root layout loads this file.
if (Platform.OS === 'web' && typeof window !== 'undefined') {
  window.addEventListener('popstate', onPopState, { capture: true });
}

/**
 * Run something once the history is still. Closing a guarded sheet takes a history
 * entry back a moment later; navigating before that has landed would have the new
 * page taken back instead. Call it from an effect, after the sheet has closed.
 */
export function whenHistorySettles(run: () => void) {
  if (ownPops === 0) run();
  else settled.push(run);
}

export function useBackGuard(active: boolean, onBack: () => void) {
  const handler = useRef(onBack);
  handler.current = onBack;

  useEffect(() => {
    if (!active) return;

    if (Platform.OS !== 'web') {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        handler.current();
        return true;
      });
      return () => sub.remove();
    }

    const guard: Guard = { onBack: () => handler.current(), consumed: false };
    let armed = false;
    // Defer a beat so the router has pushed this screen's own history entry first
    // (its linking runs after our effects); otherwise we'd duplicate the map's.
    const timer = setTimeout(() => {
      window.history.pushState(window.history.state, '', window.location.href);
      stack.push(guard);
      armed = true;
    }, 80);

    return () => {
      clearTimeout(timer);
      if (!armed || guard.consumed) return;
      const i = stack.indexOf(guard);
      if (i >= 0) stack.splice(i, 1);
      // Closed by the UI, not by back: drop the duplicate entry quietly.
      ownPops++;
      window.history.back();
    };
  }, [active]);
}
