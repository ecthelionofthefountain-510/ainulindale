/**
 * The places on the chart of Beleriand and the heroes whose tales begin there.
 * Coords are fractions of assets/beleriand.webp.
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
export const CHART_RATIO = 937 / 1679;

export const PLACES: BeleriandPlace[] = [
  { id: 'angband', name: 'Angband', tagline: 'the Hells of Iron', x: 0.612, y: 0.166, glow: '#ff7a4a', heroes: ['fingolfin', 'eonwe'] },
  { id: 'mithrim', name: 'Mithrim', tagline: 'where the Noldor came ashore', x: 0.31, y: 0.217, glow: '#ffb04a', heroes: ['feanor'] },
  { id: 'dor-lomin', name: 'Dor-lómin', tagline: 'the land of the House of Hador', x: 0.31, y: 0.3, glow: '#e0c26a', heroes: ['hurin'] },
  { id: 'dorthonion', name: 'Dorthonion', tagline: 'the highland of pines', x: 0.73, y: 0.285, glow: '#8fd0a0', heroes: ['beren'] },
  { id: 'vinyamar', name: 'Vinyamar', tagline: 'the empty halls beside the Sea', x: 0.163, y: 0.362, glow: '#7ac4f0', heroes: ['tuor'] },
  { id: 'gondolin', name: 'Gondolin', tagline: 'the Hidden City', x: 0.507, y: 0.383, glow: '#f4f0d8', heroes: ['ecthelion'] },
  { id: 'menegroth', name: 'Menegroth', tagline: 'the Thousand Caves of Doriath', x: 0.645, y: 0.55, glow: '#8fe0b0', heroes: ['thingol', 'melian', 'luthien'] },
  { id: 'belegost', name: 'Belegost', tagline: 'a mansion of the Dwarves', x: 0.875, y: 0.522, glow: '#e08a4a', heroes: ['azaghal'] },
  { id: 'nargothrond', name: 'Nargothrond', tagline: 'the halls above the Narog', x: 0.232, y: 0.632, glow: '#c8a0e0', heroes: ['turin'] },
];
