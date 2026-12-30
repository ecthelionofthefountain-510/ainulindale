/**
 * The sky outside Bag End, by your own clock. Tolkien set Hobbiton at about the
 * latitude of Oxford, so that is where the sun rises and sets here.
 */
const LATITUDE = (51.75 * Math.PI) / 180;
const DAY = 86_400_000;
/** Minutes of twilight on either side of sunrise and sunset. */
const TWILIGHT = 45;

export type Light = 'day' | 'dusk' | 'night';

export function lightAt(now: Date): Light {
  const start = new Date(now.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / DAY) + 1;
  const tilt = -0.4093 * Math.cos((2 * Math.PI * (dayOfYear + 10)) / 365);
  const half = (Math.acos(-Math.tan(LATITUDE) * Math.tan(tilt)) / Math.PI) * 720;
  // Noon by the sun is an hour later on the clock in summer time.
  const offset = now.getTimezoneOffset();
  const winter = Math.max(offset, start.getTimezoneOffset(), new Date(now.getFullYear(), 6, 1).getTimezoneOffset());
  const fromNoon = Math.abs(now.getHours() * 60 + now.getMinutes() - 720 - (winter - offset));
  if (fromNoon < half - TWILIGHT) return 'day';
  return fromNoon <= half + TWILIGHT ? 'dusk' : 'night';
}

const MONTH = 29.530588853;
const A_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
const PHASES = [
  'New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous',
  'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent',
];

/** The moon's phase, 0 (new) to 7, and what it is called. */
export function moonAt(now: Date): { phase: number; name: string } {
  const age = ((((now.getTime() - A_NEW_MOON) / DAY) % MONTH) + MONTH) % MONTH;
  const phase = Math.round((age / MONTH) * 8) % 8;
  return { phase, name: PHASES[phase] };
}
