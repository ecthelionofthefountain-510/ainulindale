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
  /** May be empty: some places only have something to tell. */
  heroes: HeroId[];
  lore?: string[];
  /** Where the name goes; beneath the marker unless a neighbour is in the way. */
  nameAbove?: boolean;
}

/** Width / height of the chart. */
export const CHART_RATIO = 1247 / 1381;

export const PLACES: BeleriandPlace[] = [
  { id: 'angband', name: 'Angband', tagline: 'the Hells of Iron', x: 0.751, y: 0.190, glow: '#ff7a4a', heroes: ['fingolfin', 'eonwe'] },
  { id: 'mithrim', name: 'Mithrim', tagline: 'where the Noldor came ashore', x: 0.191, y: 0.242, glow: '#ffb04a', heroes: ['feanor'], nameAbove: true },
  { id: 'dor-lomin', name: 'Dor-lómin', tagline: 'the land of the House of Hador', x: 0.167, y: 0.295, glow: '#e0c26a', heroes: ['hurin'] },
  { id: 'dorthonion', name: 'Dorthonion', tagline: 'the highland of pines', x: 0.417, y: 0.257, glow: '#8fd0a0', heroes: ['beren'] },
  { id: 'vinyamar', name: 'Vinyamar', tagline: 'the empty halls beside the Sea', x: 0.108, y: 0.508, glow: '#7ac4f0', heroes: ['tuor'] },
  {
    id: 'brithombar',
    name: 'Brithombar',
    tagline: 'a haven of the Falas',
    x: 0.175,
    y: 0.629,
    glow: '#a8dcd8',
    heroes: [],
    lore: [
      'Where the river Brithon meets the Sea stands one of the two great havens of the Falas. Its people are the Falathrim, the first shipbuilders of Middle-earth, and their lord is Círdan the Shipwright.',
      'When the Noldor came, Finrod of Nargothrond helped to raise its walls anew. They held until the year after the Battle of Unnumbered Tears, when the armies of Morgoth came down to the coast and laid the havens waste.',
      'Círdan escaped by sea with those he could save, and found refuge on the Isle of Balar.',
    ],
  },
  { id: 'gondolin', name: 'Gondolin', tagline: 'the Hidden City', x: 0.584, y: 0.342, glow: '#f4f0d8', heroes: ['ecthelion'] },
  { id: 'menegroth', name: 'Menegroth', tagline: 'the Thousand Caves of Doriath', x: 0.790, y: 0.539, glow: '#8fe0b0', heroes: ['thingol', 'melian', 'luthien'] },
  { id: 'belegost', name: 'Belegost', tagline: 'a mansion of the Dwarves', x: 0.913, y: 0.655, glow: '#e08a4a', heroes: ['azaghal'] },
  { id: 'nargothrond', name: 'Nargothrond', tagline: 'the halls above the Narog', x: 0.571, y: 0.742, glow: '#c8a0e0', heroes: ['turin'] },
];
