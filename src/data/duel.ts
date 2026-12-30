/**
 * The duel: the rules of battle in the First Age tales, kept free of any UI.
 *
 * Each round the enemy shows what it is about to do and you answer it. A guard
 * halves a blow, and a guard against a heavy blow leaves the enemy open; an
 * open enemy deals nothing and takes half as much again. The great moves need
 * rounds to recover, so the art is to save them for an opening.
 */
import type { Battle } from '@/data/tales';

export type Intent = 'strike' | 'heavy' | 'open';
export type Move = 'strike' | 'guard' | 'first' | 'second';

export interface Duel {
  hero: number;
  foe: number;
  intent: Intent;
  /** Rounds until each great move is ready again. */
  rest: { first: number; second: number };
  round: number;
  /** What the last round did, for the log and the hit effects. */
  last: { move: Move; dealt: number; taken: number; answered: Intent } | null;
  result: 'won' | 'lost' | null;
}

export const FULL = 100;
const COOLDOWN = { first: 3, second: 5 };
const BLOWS: Record<Exclude<Move, 'guard'>, [number, number]> = {
  strike: [8, 13],
  first: [16, 22],
  second: [23, 31],
};

type Random = () => number;
const roll = ([min, max]: [number, number], random: Random) => min + Math.floor(random() * (max - min + 1));

function nextIntent(random: Random): Intent {
  const r = random();
  return r < 0.5 ? 'strike' : r < 0.88 ? 'heavy' : 'open';
}

export function beginDuel(random: Random = Math.random): Duel {
  return {
    hero: FULL,
    foe: FULL,
    // Never open with a gift.
    intent: random() < 0.6 ? 'strike' : 'heavy',
    rest: { first: 0, second: 0 },
    round: 1,
    last: null,
    result: null,
  };
}

export function isReady(duel: Duel, move: Move): boolean {
  return duel.result === null && (move === 'strike' || move === 'guard' || duel.rest[move] === 0);
}

export function fight(duel: Duel, move: Move, battle: Battle, random: Random = Math.random): Duel {
  if (!isReady(duel, move)) return duel;
  const { intent } = duel;

  let dealt = move === 'guard' ? 0 : roll(BLOWS[move], random);
  if (intent === 'open') dealt = Math.round(dealt * 1.5);
  const foe = Math.max(0, duel.foe - dealt);

  let taken = 0;
  // A fallen enemy doesn't strike back.
  if (foe > 0 && intent !== 'open') {
    taken = roll(battle.might, random) * (intent === 'heavy' ? 2 : 1);
    if (move === 'guard') taken = Math.round(taken * 0.5);
  }
  const hero = Math.max(0, duel.hero - taken);

  const cool = (key: 'first' | 'second') => (move === key ? COOLDOWN[key] : Math.max(0, duel.rest[key] - 1));
  return {
    hero,
    foe,
    intent: move === 'guard' && intent === 'heavy' ? 'open' : nextIntent(random),
    rest: { first: cool('first'), second: cool('second') },
    round: duel.round + 1,
    last: { move, dealt, taken, answered: intent },
    result: foe === 0 ? 'won' : hero === 0 ? 'lost' : null,
  };
}
