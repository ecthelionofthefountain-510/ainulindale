/**
 * The regions of Arda. Each region is a mood: its own palette, gradient sky and
 * glow. Screens adopt a region so the whole app "feels" like where you are.
 */

export type RegionKey = 'arda' | 'shire' | 'rivendell' | 'mordor' | 'minas-tirith' | 'moria' | 'beleriand' | 'numenor' | 'aman' | 'lamps' | 'ainur' | 'awakening' | 'rings' | 'fading';

export interface RegionTheme {
  key: RegionKey;
  /** Display name shown in headers. */
  name: string;
  /** Small line under the name. */
  tagline: string;
  /** Status-bar content colour. */
  mode: 'dark' | 'light';
  /** Background gradient, top to bottom (>= 2 stops). */
  sky: readonly [string, string, ...string[]];
  /** Card / panel background. */
  surface: string;
  /** Slightly raised or alternate surface. */
  surfaceAlt: string;
  border: string;
  text: string;
  textMuted: string;
  /** Primary accent (borders, active states). */
  accent: string;
  /** Softer accent (secondary highlights). */
  accentSoft: string;
  /** Colour used for glows / pins / embers. */
  glow: string;
}

export const REGIONS: Record<RegionKey, RegionTheme> = {
  arda: {
    key: 'arda',
    name: 'Arda',
    tagline: 'The world that is',
    mode: 'dark',
    sky: ['#0a0e24', '#13203a', '#1c2f3a'],
    surface: 'rgba(20,32,52,0.62)',
    surfaceAlt: 'rgba(30,46,70,0.7)',
    border: '#2c4258',
    text: '#e9d9a8',
    textMuted: '#8a97b8',
    accent: '#f0d789',
    accentSoft: '#cbd6f0',
    glow: '#f0d789',
  },
  shire: {
    key: 'shire',
    name: 'The Shire',
    tagline: 'Your bookshelf',
    mode: 'light',
    sky: ['#f5ecd6', '#e7d8b3'],
    surface: '#eaddbb',
    surfaceAlt: '#e0cfa0',
    border: '#cdb884',
    text: '#4a3b1c',
    textMuted: '#8a7444',
    accent: '#5f7a2e',
    accentSoft: '#6fa03c',
    glow: '#7cc47a',
  },
  rivendell: {
    key: 'rivendell',
    name: 'Rivendell',
    tagline: 'Lore of Arda',
    mode: 'dark',
    sky: ['#0e1c22', '#16323a', '#1d3f43'],
    surface: '#173035',
    surfaceAlt: '#1f4248',
    border: '#2f5a5a',
    text: '#e6f0ea',
    textMuted: '#8fb4ad',
    accent: '#8fdcc9',
    accentSoft: '#e0c987',
    glow: '#8fdcc9',
  },
  mordor: {
    key: 'mordor',
    name: 'Mordor',
    tagline: 'The trial',
    mode: 'dark',
    sky: ['#1a0a08', '#2c0f0b', '#3d130c'],
    surface: '#2a100c',
    surfaceAlt: '#3a1712',
    border: '#5a201a',
    text: '#f2ddd4',
    textMuted: '#b06a58',
    accent: '#e0603f',
    accentSoft: '#f0a06e',
    glow: '#e0603f',
  },
  'minas-tirith': {
    key: 'minas-tirith',
    name: 'Minas Tirith',
    tagline: 'Your deeds remembered',
    mode: 'dark',
    // Gondor at dawn: twilight blue stone lifting toward a gold sky, silver + gold accents.
    sky: ['#161e33', '#28324f', '#55618a'],
    surface: '#222b43',
    surfaceAlt: '#2d3958',
    border: '#45537d',
    text: '#f0efe6',
    textMuted: '#9aa6c4',
    accent: '#e8cf82',
    accentSoft: '#cdd6ec',
    glow: '#f0dd9a',
  },
  moria: {
    key: 'moria',
    name: 'Moria',
    tagline: 'The Black Pit',
    mode: 'dark',
    // Cold stone, and the silver that only answers to the moon.
    sky: ['#070a10', '#0f151f', '#1b2533'],
    surface: '#161e2a',
    surfaceAlt: '#212c3b',
    border: '#3b4a5f',
    text: '#e8eef6',
    textMuted: '#93a4ba',
    accent: '#b9dcff',
    accentSoft: '#d8e6f5',
    glow: '#a9d4ff',
  },
  beleriand: {
    key: 'beleriand',
    name: 'Beleriand',
    tagline: 'Tales of the First Age',
    mode: 'dark',
    // The Elder Days by firelight: charred wood, old parchment, Silmaril gold.
    sky: ['#120d0a', '#1d1510', '#33241a'],
    surface: '#241a13',
    surfaceAlt: '#33261b',
    border: '#5a4430',
    text: '#f1e6cf',
    textMuted: '#b09a7c',
    accent: '#e6c27a',
    accentSoft: '#f0dcae',
    glow: '#ffdf9a',
  },
  numenor: {
    key: 'numenor',
    name: 'Númenor',
    tagline: 'The Land of Gift',
    mode: 'dark',
    // Deep water and the gold of a proud island.
    sky: ['#07141d', '#0d2230', '#163647'],
    surface: '#122b3a',
    surfaceAlt: '#1a3a4c',
    border: '#335a6d',
    text: '#eef0e2',
    textMuted: '#9dbac4',
    accent: '#e9c877',
    accentSoft: '#bfe0e4',
    glow: '#ffe08a',
  },
  aman: {
    key: 'aman',
    name: 'Aman',
    tagline: 'The Blessed Realm',
    mode: 'dark',
    // The hour when the lights of the Two Trees mingle: silver, gold, and deep dusk.
    sky: ['#0f1030', '#1c1d48', '#2f2c5c'],
    surface: '#22234c',
    surfaceAlt: '#2d2e60',
    border: '#4d4c86',
    text: '#f3efe2',
    textMuted: '#b3b2d4',
    accent: '#f2d27e',
    accentSoft: '#dbe4f5',
    glow: '#f2d27e',
  },
  lamps: {
    key: 'lamps',
    name: 'The Years of the Lamps',
    tagline: 'The Spring of Arda',
    mode: 'dark',
    // Young leaves under two lights, one silver-blue and one golden.
    sky: ['#0b1a14', '#12291f', '#1f4030'],
    surface: '#17332a',
    surfaceAlt: '#204438',
    border: '#3f6b57',
    text: '#f0f2e2',
    textMuted: '#a5c2ae',
    accent: '#f0d27a',
    accentSoft: '#c8e6f4',
    glow: '#ffe08a',
  },
  awakening: {
    key: 'awakening',
    name: 'The Awakening',
    tagline: 'Under the stars',
    mode: 'dark',
    // Starlight on still water, before there was a Sun.
    sky: ['#070d1c', '#0e1a30', '#1a3048'],
    surface: '#16263f',
    surfaceAlt: '#203452',
    border: '#3d587c',
    text: '#eef2f4',
    textMuted: '#9fb5cf',
    accent: '#cfe0ff',
    accentSoft: '#f2dca0',
    glow: '#dfeaff',
  },
  rings: {
    key: 'rings',
    name: 'The Rings of Power',
    tagline: 'Middle-earth in the Second Age',
    mode: 'dark',
    // A smithy at night: dark bronze, and the gold that lies cooling in it.
    sky: ['#120c0a', '#21150f', '#3a2417'],
    surface: '#2e1f17',
    surfaceAlt: '#3e2b20',
    border: '#6e5036',
    text: '#f5ead8',
    textMuted: '#c0a488',
    accent: '#f0c060',
    accentSoft: '#f0dcae',
    glow: '#ffcf70',
  },
  fading: {
    key: 'fading',
    name: 'The Fading Years',
    tagline: 'Middle-earth in the Third Age',
    mode: 'dark',
    // Grey stone in the rain, and a little gold that is still left.
    sky: ['#0c0e10', '#16191c', '#283036'],
    surface: '#22282c',
    surfaceAlt: '#30383d',
    border: '#55626a',
    text: '#eef0ec',
    textMuted: '#a5b2b6',
    accent: '#e6c98a',
    accentSoft: '#f0e2bc',
    glow: '#ffd98a',
  },
  ainur: {
    key: 'ainur',
    name: 'The Ainur',
    tagline: 'The Holy Ones',
    mode: 'dark',
    // The dark before there was light, and voices in it.
    sky: ['#04050f', '#090d24', '#131a3e'],
    surface: '#141a3a',
    surfaceAlt: '#1e2650',
    border: '#3a4680',
    text: '#eef0fa',
    textMuted: '#a6b0d6',
    accent: '#f2dc9c',
    accentSoft: '#c3d5fb',
    glow: '#f6e6b4',
  },
};

export function getRegion(key: RegionKey): RegionTheme {
  return REGIONS[key];
}
