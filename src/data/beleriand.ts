/**
 * The places on the chart of Beleriand and the heroes whose tales begin there.
 * Coords are fractions of assets/beleriand.webp (drawn by scripts/draw-beleriand.py).
 */
import type { HeroId } from '@/data/tales';

export interface BeleriandPlace {
  id: string;
  name: string;
  tagline: string;
  x: number;
  y: number;
  glow: string;
  heroes: HeroId[];
}

/** Width / height of the chart. */
export const CHART_RATIO = 1080 / 1935;

export const PLACES: BeleriandPlace[] = [
  { id: 'angband', name: 'Angband', tagline: 'the Hells of Iron', x: 0.6, y: 0.17, glow: '#ff7a4a', heroes: ['fingolfin', 'eonwe'] },
  { id: 'mithrim', name: 'Mithrim', tagline: 'where the Noldor came ashore', x: 0.3, y: 0.236, glow: '#ffb04a', heroes: ['feanor'] },
  { id: 'dor-lomin', name: 'Dor-lómin', tagline: 'the land of the House of Hador', x: 0.3, y: 0.3, glow: '#e0c26a', heroes: ['hurin'] },
  { id: 'dorthonion', name: 'Dorthonion', tagline: 'the highland of pines', x: 0.665, y: 0.305, glow: '#8fd0a0', heroes: ['beren'] },
  { id: 'vinyamar', name: 'Vinyamar', tagline: 'the empty halls beside the Sea', x: 0.15, y: 0.385, glow: '#7ac4f0', heroes: ['tuor'] },
  { id: 'gondolin', name: 'Gondolin', tagline: 'the Hidden City', x: 0.5, y: 0.395, glow: '#f4f0d8', heroes: ['ecthelion'] },
  { id: 'menegroth', name: 'Menegroth', tagline: 'the Thousand Caves of Doriath', x: 0.62, y: 0.565, glow: '#8fe0b0', heroes: ['thingol', 'melian', 'luthien'] },
  { id: 'belegost', name: 'Belegost', tagline: 'a mansion of the Dwarves', x: 0.85, y: 0.53, glow: '#e08a4a', heroes: ['azaghal'] },
  { id: 'nargothrond', name: 'Nargothrond', tagline: 'the halls above the Narog', x: 0.235, y: 0.64, glow: '#c8a0e0', heroes: ['turin'] },
];
