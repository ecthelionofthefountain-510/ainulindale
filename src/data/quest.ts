/**
 * The Quest of the Ring on the map of Middle-earth, from Bag End to the Grey
 * Havens. The days are those of the Tale of Years; the places are fractions of
 * assets/middle-earth.webp.
 */
import type { Moment } from '@/data/timed-map';

/** Width / height of the chart. */
export const QUEST_RATIO = 941 / 1872;

/** The moments by name, for what is to be seen on the map. */
export const BARROWS = 1;
export const COUNCIL = 3;
export const MORIA = 4;
export const BREAKING = 6;
export const HELM = 7;
export const ITHILIEN = 8;
export const BEACONS = 9;
export const PELENNOR = 11;
export const DOOM = 12;
export const KING = 13;
export const WEDDING = 14;
export const BYWATER = 15;
export const HAVENS = 16;

export interface Spot {
  name: string;
  x: number;
  y: number;
  side: 'left' | 'right' | 'above' | 'below' | 'shore';
}

export interface QuestMoment extends Moment {
  /** What the map looks at, and how near. */
  look: { x: number; y: number; near: number };
  /** The names to write on the map, where the chart has none of its own. */
  spots?: Spot[];
  /** How far the darkness of Mordor has come, 0..1. */
  shadow: number;
}

export const QUEST: QuestMoment[] = [
  {
    when: '23 Sept. 3018',
    title: 'Out of the Shire',
    text: 'The day after his birthday Frodo locks the door of Bag End and sets out on foot with Sam and Pippin. Black riders are already asking for a Baggins.',
    look: { x: 0.47, y: 0.53, near: 1 },
    shadow: 0,
  },
  {
    when: '26–28 Sept. 3018',
    title: 'The Old Forest',
    text: 'A willow swallows Merry and Pippin, and Tom Bombadil sings them free. Then a barrow-wight takes all four. Tom saves them again, and gives them old swords from the mound.',
    look: { x: 0.33, y: 0.45, near: 1.45 },
    spots: [{ name: 'The Barrow-downs', x: 0.325, y: 0.432, side: 'below' }],
    shadow: 0.05,
  },
  {
    when: '6 Oct. 3018',
    title: 'The knife in the dark',
    text: 'In Bree they met a ranger called Strider. On Weathertop five of the Nine find them in the night, and Frodo is stabbed with a Morgul blade.',
    look: { x: 0.37, y: 0.44, near: 1.35 },
    spots: [{ name: 'Weathertop', x: 0.465, y: 0.425, side: 'above' }],
    shadow: 0.06,
  },
  {
    when: '25 Oct. 3018',
    title: 'The Council of Elrond',
    text: 'The Ring cannot be hidden and cannot be used. It must go back into the fire. “I will take the Ring,” says Frodo, and eight are chosen to go with him.',
    look: { x: 0.42, y: 0.48, near: 1.4 },
    shadow: 0,
  },
  {
    when: '15 Jan. 3019',
    title: 'The Bridge of Khazad-dûm',
    text: 'Snow closed the pass over the mountains, so they went beneath them. Gandalf holds the bridge against the Balrog, breaks it, and falls into the dark.',
    look: { x: 0.46, y: 0.53, near: 1.5 },
    spots: [{ name: 'Moria', x: 0.475, y: 0.549, side: 'right' }],
    shadow: 0.2,
  },
  {
    when: '16 Feb. 3019',
    title: 'The gifts of Galadriel',
    text: 'They rested a month in the Golden Wood and hardly knew how long. Now the Lady gives each of them a gift, and they let the Great River carry them south.',
    look: { x: 0.5, y: 0.56, near: 1.5 },
    spots: [{ name: 'Lothlórien', x: 0.54, y: 0.573, side: 'left' }],
    shadow: 0,
  },
  {
    when: '26 Feb. 3019',
    title: 'The breaking of the Fellowship',
    text: 'Boromir tries to take the Ring, and dies defending Merry and Pippin from the Orcs. Frodo crosses the river to go alone. Sam will not let him.',
    look: { x: 0.55, y: 0.6, near: 1.6 },
    spots: [{ name: 'Amon Hen', x: 0.578, y: 0.612, side: 'left' }],
    shadow: 0.08,
  },
  {
    when: '3 March 3019',
    title: 'Helm’s Deep',
    text: 'Gandalf has come back in white, and Théoden rides again. All night they hold the wall, while the Ents drown Isengard. Gollum leads Frodo through the marshes.',
    look: { x: 0.48, y: 0.63, near: 1.45 },
    spots: [{ name: 'Helm’s Deep', x: 0.325, y: 0.645, side: 'above' }],
    shadow: 0.12,
  },
  {
    when: '7 March 3019',
    title: 'Faramir',
    text: 'Frodo and Sam are caught in Ithilien by Boromir’s brother. Faramir finds out what they are carrying, and does not want it. He gives them food, and lets them go.',
    look: { x: 0.55, y: 0.66, near: 1.5 },
    spots: [{ name: 'Henneth Annûn', x: 0.6, y: 0.655, side: 'above' }],
    shadow: 0.2,
  },
  {
    when: '8 March 3019',
    title: 'The beacons are lit',
    text: 'Fire runs from hilltop to hilltop: Gondor calls for aid. Gandalf rides for Minas Tirith with Pippin. Aragorn takes the Paths of the Dead.',
    look: { x: 0.47, y: 0.67, near: 1.6 },
    spots: [{ name: 'Dunharrow', x: 0.335, y: 0.664, side: 'below' }],
    shadow: 0.34,
  },
  {
    when: '13 March 3019',
    title: 'Shelob’s lair',
    text: 'Gollum has led them into a trap. Sam drives off the great spider with Galadriel’s light, but Orcs carry Frodo away. At Pelargir Aragorn takes the black ships.',
    look: { x: 0.54, y: 0.71, near: 1.5 },
    spots: [{ name: 'Cirith Ungol', x: 0.64, y: 0.703, side: 'above' }],
    shadow: 0.46,
  },
  {
    when: '15 March 3019',
    title: 'The Pelennor Fields',
    text: 'Rohan comes at cockcrow. Théoden falls, and Éowyn and Merry kill the Witch-king. Denethor burns himself. Then Aragorn lands. There is war in the north, too.',
    look: { x: 0.6, y: 0.6, near: 1 },
    spots: [
      { name: 'The Pelennor', x: 0.5, y: 0.752, side: 'below' },
      { name: 'Lothlórien', x: 0.54, y: 0.573, side: 'left' },
      { name: 'Dale', x: 0.905, y: 0.385, side: 'left' },
    ],
    shadow: 0.3,
  },
  {
    when: '25 March 3019',
    title: 'Mount Doom',
    text: 'Sam has freed Frodo, and Aragorn draws the Eye to the Black Gate. In the Mountain Frodo claims the Ring. Gollum takes it and falls, and Sauron’s power ends.',
    look: { x: 0.66, y: 0.66, near: 1.5 },
    spots: [{ name: 'The Black Gate', x: 0.672, y: 0.624, side: 'above' }],
    shadow: 0.4,
  },
  {
    when: '1 May 3019',
    title: 'The Return of the King',
    text: 'Aragorn is crowned before the gates of Minas Tirith. Frodo carries the crown to him and Gandalf sets it on his head. That summer a new White Tree is found in the snow.',
    look: { x: 0.5, y: 0.66, near: 1.3 },
    shadow: 0,
  },
  {
    when: 'Midsummer 3019',
    title: 'The wedding',
    text: 'Elrond has ridden south with his daughter Arwen. She marries Aragorn in the white city, and chooses to live and die as Men do. Her father must part from her for ever.',
    look: { x: 0.5, y: 0.63, near: 1.2 },
    shadow: 0,
  },
  {
    when: '3 Nov. 3019',
    title: 'The battle of Bywater',
    text: 'The hobbits come home to a Shire ruled by thugs. Merry and Pippin rouse the people, and win. At the door of Bag End Saruman is killed by Wormtongue, his own servant.',
    look: { x: 0.28, y: 0.45, near: 1.5 },
    spots: [{ name: 'Bywater', x: 0.262, y: 0.418, side: 'below' }],
    shadow: 0.1,
  },
  {
    when: '29 Sept. 3021',
    title: 'The Grey Havens',
    text: 'The Shire is saved, but not for Frodo, whose wounds do not heal. He sails with Bilbo, Gandalf, Elrond and Galadriel. Sam goes home, and says: “Well, I’m back.”',
    look: { x: 0.28, y: 0.46, near: 1.3 },
    spots: [{ name: 'The Grey Havens', x: 0.05, y: 0.437, side: 'shore' }],
    shadow: 0,
  },
];

type Point = [x: number, y: number];

export interface Traveller {
  id: string;
  color: string;
  /** What to call them, from a certain moment on. */
  names: { from: number; name: string }[];
  /** The moments between which they are on the map. */
  from: number;
  to: number;
  start: Point;
  /** The way they go to be where they are at each moment after the first. */
  legs: Point[][];
}

const RAUROS: Point = [0.585, 0.612];
const MINAS_TIRITH: Point = [0.535, 0.738];

export const TRAVELLERS: Traveller[] = [
  {
    id: 'ring',
    color: '#b3200f',
    names: [
      { from: 0, name: 'Frodo, Sam and Pippin' },
      { from: BARROWS, name: 'The four hobbits' },
      { from: BARROWS + 1, name: 'Strider and the hobbits' },
      { from: COUNCIL, name: 'The Fellowship' },
      { from: BREAKING, name: 'Frodo and Sam' },
      { from: KING, name: 'The four hobbits' },
      { from: HAVENS, name: 'Frodo' },
    ],
    from: 0,
    to: HAVENS,
    start: [0.218, 0.408],
    legs: [
      [[0.265, 0.427], [0.325, 0.432]],
      [[0.35, 0.408], [0.385, 0.391], [0.465, 0.425]],
      [[0.462, 0.455], [0.435, 0.493]],
      [[0.425, 0.525], [0.475, 0.549]],
      [[0.54, 0.573]],
      [[0.575, 0.595], RAUROS, [0.612, 0.607]],
      [[0.635, 0.598]],
      [[0.668, 0.618], [0.628, 0.634], [0.6, 0.655]],
      [[0.592, 0.672]],
      [[0.598, 0.7], [0.64, 0.703]],
      [[0.668, 0.699]],
      [[0.715, 0.708], [0.767, 0.682]],
      [[0.68, 0.655], [0.6, 0.668], MINAS_TIRITH],
      [],
      [[0.47, 0.69], [0.39, 0.655], [0.4, 0.605], [0.33, 0.575], [0.38, 0.51], [0.44, 0.45], [0.385, 0.391], [0.262, 0.418]],
      [[0.2, 0.426], [0.13, 0.43], [0.05, 0.437]],
    ],
  },
  {
    id: 'aragorn',
    color: '#1f6b4a',
    names: [{ from: BREAKING, name: 'Aragorn, Legolas and Gimli' }, { from: KING, name: 'King Elessar' }, { from: BYWATER, name: 'Elessar and Arwen' }],
    from: BREAKING,
    to: HAVENS,
    start: [0.574, 0.617],
    legs: [
      [[0.505, 0.622], [0.45, 0.63], [0.385, 0.65], [0.325, 0.645]],
      [[0.37, 0.615], [0.39, 0.64]],
      [[0.335, 0.664]],
      [[0.285, 0.69], [0.33, 0.73], [0.42, 0.785]],
      [[0.5, 0.782], [0.578, 0.76], [0.553, 0.746]],
      [[0.582, 0.7], [0.6, 0.655], [0.664, 0.63]],
      [[0.6, 0.66], [0.58, 0.7], [0.55, 0.735]],
      [],
      [],
      [],
    ],
  },
  {
    id: 'hobbits',
    color: '#b8741a',
    names: [{ from: BREAKING, name: 'Merry and Pippin' }, { from: ITHILIEN, name: 'Merry' }],
    from: BREAKING,
    to: DOOM,
    start: [0.572, 0.606],
    legs: [
      [[0.53, 0.611], [0.488, 0.606], [0.415, 0.6]],
      [[0.425, 0.635]],
      [[0.395, 0.66]],
      [[0.43, 0.677], [0.458, 0.69]],
      [[0.45, 0.725], [0.492, 0.742]],
      [],
    ],
  },
  {
    id: 'gandalf',
    color: '#f4f6fb',
    names: [{ from: HELM, name: 'Gandalf' }, { from: ITHILIEN, name: 'Gandalf and Pippin' }, { from: PELENNOR, name: 'Gandalf' }],
    from: HELM,
    to: WEDDING,
    start: [0.366, 0.637],
    legs: [
      [[0.4, 0.647]],
      [[0.455, 0.672]],
      [[0.49, 0.7], [0.518, 0.706]],
      [],
      [[0.57, 0.715], [0.592, 0.65], [0.705, 0.635]],
      [[0.6, 0.65], [0.57, 0.71], [0.518, 0.706]],
      [],
    ],
  },
  // Back to the river, to hold it as long as he could, and then home with an arrow in him.
  {
    id: 'faramir',
    color: '#7b4fa0',
    names: [{ from: ITHILIEN, name: 'Faramir' }],
    from: ITHILIEN,
    to: PELENNOR,
    start: [0.628, 0.657],
    legs: [[], [[0.605, 0.69], [0.57, 0.715]], [[0.528, 0.722]]],
  },
  // They left home on the very day of the crowning, and went by the Golden Wood.
  {
    id: 'arwen',
    color: '#6fa8dc',
    names: [{ from: KING, name: 'Elrond and Arwen' }],
    from: KING,
    to: WEDDING,
    start: [0.438, 0.494],
    legs: [[[0.49, 0.505], [0.53, 0.54], [0.54, 0.573], [0.5, 0.615], [0.43, 0.64], [0.46, 0.685], [0.5, 0.728]], []],
  },
  // Still shut up in his tower at midsummer. Then the Ents let him go.
  {
    id: 'saruman',
    color: '#8a7f9c',
    names: [{ from: WEDDING, name: 'Saruman' }],
    from: WEDDING,
    to: BYWATER,
    start: [0.372, 0.618],
    legs: [[[0.335, 0.59], [0.3, 0.53], [0.275, 0.47], [0.2, 0.43], [0.19, 0.408]], []],
  },
];

/** From Minas Tirith westward along the White Mountains, in the order they take fire. */
export const BEACON_HILLS: Point[] = [
  [0.505, 0.676], [0.472, 0.667], [0.438, 0.662], [0.405, 0.668], [0.368, 0.66], [0.33, 0.651], [0.292, 0.653],
];

export interface Trail {
  /** The drawn line: how far along (in chart widths), and where. */
  s: number[];
  x: number[];
  y: number[];
  /** How far along they are at each moment from `from` on. */
  stops: number[];
}

/** The smooth line through all of a traveller's ways. */
export function trailOf(t: Traveller): Trail {
  const points: Point[] = [t.start];
  const ends = [0];
  for (const leg of t.legs) {
    points.push(...leg);
    ends.push(points.length - 1);
  }
  const s = [0];
  const x = [t.start[0]];
  const y = [t.start[1]];
  const reached = [0];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    for (let k = 1; k <= 8; k++) {
      const u = k / 8;
      const curve = (n: 0 | 1) =>
        0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * u * u + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * u * u * u);
      const [px, py] = [curve(0), curve(1)];
      s.push(s[s.length - 1] + Math.hypot(px - x[x.length - 1], (py - y[y.length - 1]) / QUEST_RATIO));
      x.push(px);
      y.push(py);
    }
    reached.push(s[s.length - 1]);
  }
  return { s, x, y, stops: ends.map((e) => reached[e]) };
}
