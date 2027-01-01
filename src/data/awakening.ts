/**
 * The waking of the peoples: the Dwarves that Aulë made in secret, the Elves by
 * Cuiviénen and their long road west, and Men at the first sunrise. While the Trees
 * shone in Aman, all this lay in starlight. Coords are fractions of
 * assets/awakening/east.webp; the far east lies as it is often
 * drawn from Tolkien's own sketches, with Hildórien between the mountains and the sea.
 * Dates are from the Annals, in Years of the Trees, each nearly ten of the Sun's.
 */
import { TALE_ART } from '@/data/tale-art';
import type { MapPlace, Moment } from '@/data/timed-map';

/** The chart, in its own pixels. */
export const EAST = { w: 1700, h: 1080 };
export const EAST_RATIO = EAST.w / EAST.h;

/** The moments by name, for what is to be seen on the map. */
export const AULE = 0;
export const ELVES = 1;
export const RIDER = 2;
export const SIEGE = 3;
export const MARCH = 4;
export const RIVER = 5;
export const FERRY = 6;
export const DWARVES = 7;
export const MEN = 8;
export const BEOR = 9;

/** `shadow` is how dark it is, 0..1; `look` is the part of the chart it happens in. */
export const AWAKENINGS: (Moment & { shadow: number; look: number })[] = [
  {
    when: 'before the Elves',
    title: 'Aulë’s secret',
    text: 'Aulë cannot wait for the Children of Ilúvatar. Under the mountains he makes seven Fathers of the Dwarves. Eru finds him out, and lets them live, but they must sleep.',
    shadow: 0.66,
    look: 0.5,
  },
  {
    when: 'Y.T. 1050',
    title: 'The Elves awake',
    text: 'Varda has kindled new stars, and under them the first Elves open their eyes by the water of Cuiviénen. The stars are the first thing they ever see.',
    shadow: 0.58,
    look: 0.85,
  },
  {
    when: 'Y.T. 1085',
    title: 'Oromë hears singing',
    text: 'The Hunter rides far into the east, and hears voices. Some of the Elves hide from him, for a dark rider has been there before him, and taken those who strayed.',
    shadow: 0.58,
    look: 0.85,
  },
  {
    when: 'Y.T. 1090–1100',
    title: 'War for the Elves’ sake',
    text: 'The Valar march on Utumno. The siege is long, and the north is broken and changed by it. Tulkas throws Melkor down, and he is led away in chains.',
    shadow: 0.52,
    look: 0.46,
  },
  {
    when: 'Y.T. 1105',
    title: 'The Great March',
    text: 'The Valar call the Elves to Aman. Ingwë, Finwë and Elwë lead three hosts west, round the north of the Sea of Helcar. Others will not leave the stars, and stay.',
    shadow: 0.5,
    look: 0.73,
  },
  {
    when: 'Y.T. 1115',
    title: 'The Great River',
    text: 'They come to Anduin, and beyond it the Misty Mountains, taller than they are today. Some of the Teleri lose heart. Led by Lenwë, they turn south along the water.',
    shadow: 0.5,
    look: 0.56,
  },
  {
    when: 'Y.T. 1132',
    title: 'The island that sailed',
    text: 'Ulmo draws an island to the shore and carries the Vanyar and the Noldor over the sea. Many of the Teleri stay behind, looking for Elwë, who is lost in a wood.',
    shadow: 0.48,
    look: 0.2,
  },
  {
    when: 'Y.T. 1250',
    title: 'The Dwarves come west',
    text: 'The seven Fathers have long since woken, Durin all alone. Now their people come over the Blue Mountains, and the Elves of Beleriand are amazed to meet them.',
    shadow: 0.5,
    look: 0.43,
  },
  {
    when: 'F.A. 1',
    title: 'Men awake',
    text: 'The Sun rises for the first time, and it rises in the west. In Hildórien the first Men open their eyes. No Vala comes to guide them, and so they follow the light.',
    shadow: 0,
    look: 0.87,
  },
  {
    when: 'F.A. 310',
    title: 'A fire in Ossiriand',
    text: 'Bëor and his people have crossed the last mountains. One night the Elf-king Finrod finds their camp, takes up a harp while they sleep, and plays. They wake and listen.',
    shadow: 0,
    look: 0.34,
  },
];

const at = (x: number, y: number) => ({ x: x / EAST.w, y: y / EAST.h });

export const EAST_PLACES: (MapPlace & { /** The last moment it is there. */ until?: number })[] = [
  {
    id: 'gundabad',
    name: 'Gundabad',
    tagline: 'where Durin slept',
    ...at(850, 262),
    glow: '#ffb25a',
    lore: [
      'Aulë made the Fathers strong and stubborn, because Melkor’s power still lay over the earth. Then he heard the voice of Ilúvatar: why did he reach beyond his own power?',
      'Aulë wept, and raised his hammer to break what he had made. But the Dwarves shrank from the blow and begged for mercy. They already had lives of their own, for Ilúvatar had accepted them.',
      'They had to sleep until the Elves had woken. Durin, the eldest, was laid to rest here.',
    ],
    later: [
      { from: ELVES, text: 'The Elves were to be first, and now they are here. But no one knows just when the Dwarves woke. They don’t say.' },
      {
        from: DWARVES,
        text: 'Durin woke alone, with no wife beside him. He wandered south until he looked into Mirrormere, and saw stars like a crown around his head. There he founded Khazad-dûm, which others call Moria.',
      },
    ],
  },
  {
    id: 'blue-mountains',
    name: 'The Blue Mountains',
    tagline: 'Belegost and Nogrod',
    ...at(612, 560),
    glow: '#ffb25a',
    art: TALE_ART['Belegost'],
    lore: [
      'Two of the seven Fathers were laid to sleep here, in the range that the Elves call Ered Luin. From them come the Firebeards and the Broadbeams.',
      'When Yavanna heard of the Dwarves she feared for her trees, for they would need wood. So the Ents were to come, and watch over the forests.',
    ],
    later: [
      { from: RIVER, text: 'The three hosts cross these mountains on their way to the coast. If they passed any Dwarves, no one tells of it.' },
      {
        from: DWARVES,
        text: 'Belegost and Nogrod are great halls now. Their smiths trade with Thingol, and will help him dig Menegroth. Much later the smiths of Nogrod would kill him.',
      },
      { from: BEOR, text: 'Three peoples of Men come over the passes, one after the other: the houses of Bëor, Haleth and Marach.' },
    ],
  },
  {
    id: 'orocarni',
    name: 'Orocarni',
    tagline: 'the Red Mountains',
    ...at(1520, 300),
    glow: '#ff8a5a',
    until: DWARVES,
    lore: [
      'The mountains of the far east, where the other four Fathers slept. From them come the Ironfists, the Stiffbeards, the Blacklocks and the Stonefoots.',
      'Hardly anything is told of these Dwarves, for their tales were never written down in the West.',
    ],
    later: [{ from: DWARVES, text: 'The four houses of the east are awake. But they still come to Gundabad when all the Dwarves gather.' }],
  },
  {
    id: 'helcar',
    name: 'The Sea of Helcar',
    tagline: 'where a Lamp once fell',
    ...at(1205, 455),
    glow: '#9fd0f0',
    until: RIDER,
    lore: [
      'An inland sea in the north of the world. It was left behind when Illuin, the northern Lamp, was thrown down.',
      'So the Elves woke beside the grave of the first light, and under the second.',
    ],
    later: [],
  },
  {
    id: 'utumno',
    name: 'Utumno',
    tagline: 'the pit of Melkor',
    ...at(725, 200),
    glow: '#ff6a3a',
    until: SIEGE,
    lore: [
      'Since the Lamps fell, Melkor has ruled here in the dark. The Valar have left Middle-earth to him.',
      'He learns of the Elves before the Valar do. Those he catches are brought here, and it is said that he twisted them into the first Orcs.',
    ],
    later: [
      {
        from: SIEGE,
        text: 'The gates are broken and the halls lie open to the sky. Melkor is bound with the chain Angainor, and is to sit three ages in the halls of Mandos. But the deepest vaults were never searched, and Sauron was not found.',
      },
    ],
  },
  {
    id: 'cuivienen',
    name: 'Cuiviénen',
    tagline: 'the Water of Awakening',
    ...at(1440, 405),
    glow: '#e4eeff',
    since: ELVES,
    until: RIVER,
    lore: [
      'A bay on the eastern shore of Helcar, with the sound of water falling over stone. The Elves began to speak, and called themselves Quendi, those who have voices.',
      'In a tale the Elves tell their children, Imin, Tata and Enel woke first, each with his wife beside him. They went through the woods, found others sleeping, and counted them. That is how Elves learned to count, and why they count by twelves.',
    ],
    later: [
      {
        from: RIDER,
        text: 'Oromë stays with them for a while, and then rides home with the news. He gives them the name Eldar, people of the stars.',
      },
      {
        from: MARCH,
        text: 'Those who stay are called Avari, the Unwilling. They would rather have starlight and the wide lands they know than a promise of Trees no one has seen.',
      },
    ],
  },
  {
    id: 'anduin',
    name: 'Anduin',
    tagline: 'the Great River',
    ...at(942, 580),
    glow: '#9fd8d0',
    since: RIVER,
    until: RIVER,
    lore: [
      'The broadest river the Elves have ever seen. Behind it stand the Misty Mountains, which Melkor is said to have raised to hinder Oromë on his rides.',
      'Those who turned aside here are the Nandor. Some of their people became the wood-elves of Mirkwood and Lórien.',
      'Lenwë’s son Denethor later led some of them over the mountains after all, to the green land of Ossiriand.',
    ],
    later: [],
  },
  {
    id: 'nan-elmoth',
    name: 'Nan Elmoth',
    tagline: 'the wood where time stood still',
    ...at(512, 455),
    glow: '#c8a8ff',
    since: FERRY,
    until: DWARVES,
    art: TALE_ART['melian-thingol-meeting'],
    lore: [
      'Elwë, lord of the Teleri, was walking alone through the wood when he heard nightingales, and then a voice. It was Melian the Maia. He took her hand, and they stood there while the stars wheeled and the trees grew tall around them.',
      'His people searched for him for years. When he came back he had given up Aman, and became Elu Thingol, king of Doriath.',
    ],
    later: [{ from: DWARVES, text: 'Thingol and Melian rule in Beleriand, and the Dwarves will soon be building them a palace under the earth.' }],
  },
  {
    id: 'falas',
    name: 'The Falas',
    tagline: 'the shore of parting',
    ...at(262, 590),
    glow: '#8fd8e8',
    since: FERRY,
    until: DWARVES,
    art: TALE_ART['falas-shore'],
    lore: [
      'The Elves had never seen the sea, and many were afraid of it. The Teleri came to love it, for Ossë and Uinen sat on the rocks by the shore and taught them.',
      'When Ulmo came back for the rest, Olwë led most of them west. The island stopped in the bay of Aman and became Tol Eressëa.',
      'Ossë begged some of them to stay, and they did. Círdan is their lord, and he will be the last to leave Middle-earth.',
    ],
    later: [],
  },
  {
    id: 'hildorien',
    name: 'Hildórien',
    tagline: 'the land of the Followers',
    ...at(1560, 745),
    glow: '#ffd88a',
    since: MEN,
    lore: [
      'The Elves call Men the Hildor, those who come after, and so this land got its name. It lies in the far east, by the shore of the East Sea.',
      'Men grow old and die, and where they go even the Valar do not know. That is the gift of Ilúvatar to them, though Melkor has taught them to fear it.',
    ],
    later: [
      {
        from: MEN,
        text: 'Melkor, free again, is said to have come here himself in secret. When Men later reached the west they would say only that a darkness lay behind them, and that they had turned their backs on it.',
      },
    ],
  },
  {
    id: 'finrod',
    name: 'Bëor’s camp',
    tagline: 'where Elves and Men first met',
    ...at(505, 655),
    glow: '#ffe2a0',
    since: BEOR,
    lore: [
      'The Men thought Finrod was one of the Valar. They called him Nóm, which means wisdom, and he stayed with them for a year and taught them.',
      'Bëor followed him home, and served him until he died of old age. The Elves had never seen that happen before.',
      'Among those who came from him was Beren. From here on, the tale is told in Beleriand.',
    ],
    later: [],
  },
];
