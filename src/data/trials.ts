/**
 * Trials of Mordor — the quiz, in tiers that darken as you descend. The questions
 * themselves are in `trial-bank.ts`; here they are dealt, with their answers
 * shuffled for play.
 */
import { BankRow, EASY, GATE, HARD, IMPOSSIBLE, MEDIUM, VERY_HARD } from '@/data/trial-bank';

export interface Trial {
  id: string;
  question: string;
  options: string[];
  /** Index of the true answer in `options`. */
  answer: number;
  /** A line of lore, told once the question is answered. */
  why: string;
}

const fromBank = (tier: string, rows: BankRow[]): Trial[] =>
  rows.map(([question, truth, lies, why], i) => ({
    id: `${tier}-${i + 1}`,
    question,
    options: [truth, ...lies],
    answer: 0,
    why,
  }));

export interface TrialTier {
  id: string;
  name: string;
  /** How hard it is, in plain words. */
  level: string;
  trials: Trial[];
}

export const TIERS: TrialTier[] = [
  { id: 'gate', name: 'The Iron Gate', level: 'Warm-up', trials: fromBank('gate', GATE) },
  { id: 'easy', name: 'The Ash Road', level: 'Easy', trials: fromBank('easy', EASY) },
  { id: 'medium', name: 'The Winding Stair', level: 'Medium', trials: fromBank('medium', MEDIUM) },
  { id: 'hard', name: 'Shelob’s Lair', level: 'Hard', trials: fromBank('hard', HARD) },
  { id: 'very-hard', name: 'The Pits of Angband', level: 'Very hard', trials: fromBank('very-hard', VERY_HARD) },
  { id: 'impossible', name: 'The Void', level: 'Impossible', trials: fromBank('impossible', IMPOSSIBLE) },
];

/** The most questions asked in one sitting. */
export const ROUND_LENGTH = 10;

/** The Dark Tower's climb: so many floors to each tier, from the gate to the void. */
const FLOORS_PER_TIER = 4;
export const CLIMB_FLOORS = FLOORS_PER_TIER * TIERS.length;

function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** What is left to ask in each tier, so that nothing comes back until all of it has been asked. */
const unasked = new Map<string, Trial[]>();

function draw(tier: TrialTier, count: number): Trial[] {
  let pile = unasked.get(tier.id) ?? [];
  if (pile.length < count) pile = [...pile, ...shuffle(tier.trials.filter((trial) => !pile.includes(trial)))];
  unasked.set(tier.id, pile.slice(count));
  return shuffle(pile.slice(0, count));
}

/** Questions from a tier in a random order, each with its answers shuffled (and `answer` re-pointed). */
export function dealTrials(tier: TrialTier, count = ROUND_LENGTH): Trial[] {
  return draw(tier, count).map((trial) => {
    const order = shuffle(trial.options.map((_, i) => i));
    return { ...trial, options: order.map((i) => trial.options[i]), answer: order.indexOf(trial.answer) };
  });
}

/** A question on the climb, with the name of the tier it came from. */
export type ClimbTrial = Trial & { tier: string };

/** One climb: a question for each floor, darkening as you rise. */
export function dealClimb(): ClimbTrial[] {
  return TIERS.flatMap((tier) =>
    dealTrials(tier, FLOORS_PER_TIER).map((trial) => ({ ...trial, tier: tier.name })),
  );
}
