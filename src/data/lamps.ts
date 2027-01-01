/**
 * The Years of the Lamps, from the first war to the day the Valar went into the
 * West. Tolkien never drew this map; what is known is that Arda was whole and even,
 * with a great lake in its middle and a Lamp at either end. Coords are fractions of
 * assets/lamps/raw.webp. The years are Valian Years, far longer than ours.
 */
import type { MapPlace, Moment } from '@/data/timed-map';

/** Width / height of the chart. */
export const LAMPS_RATIO = 1086 / 1448;

/** The moments by name, for what is to be seen on the map. */
export const WAR = 0;
export const TULKAS = 1;
export const LIT = 2;
export const SPRING = 3;
export const UTUMNO = 4;
export const FALL = 5;
export const WEST = 6;

/** `shadow` is how dark it is, 0..1. */
export const LAMPS_MOMENTS: (Moment & { shadow: number })[] = [
  {
    when: 'V.Y. 1',
    title: 'The First War',
    text: 'The Valar come down into a world without shape or light. What they build up, Melkor tears down: he spills the seas and throws the mountains over.',
    shadow: 0.62,
  },
  {
    when: 'V.Y. 1500',
    title: 'The laughter of Tulkas',
    text: 'The strongest of them all comes last, and he comes laughing. Melkor flees from him into the outer dark, and for a long while there is peace.',
    shadow: 0.5,
  },
  {
    when: 'V.Y. 1900',
    title: 'The Two Lamps',
    text: 'Aulë makes two Lamps, Varda fills them with light, and Manwë hallows them. They stand on pillars higher than any mountain, and there is no night.',
    shadow: 0.16,
  },
  {
    when: 'under the Lamps',
    title: 'The Spring of Arda',
    text: 'Yavanna’s seeds wake, and the first forests and beasts come forth. In the middle, where the two lights meet, the Valar live on the green isle of Almaren.',
    shadow: 0,
  },
  {
    when: 'V.Y. 3400',
    title: 'Something in the north',
    text: 'The Valar rest and hold a wedding feast, for Tulkas and Nessa. Meanwhile Melkor slips back and digs Utumno. Forests sicken, and beasts grow horns.',
    shadow: 0.24,
  },
  {
    when: 'V.Y. 3450',
    title: 'The Fall of the Lamps',
    text: 'Melkor strikes without warning and breaks the pillars. Fire runs out over the lands and the seas rise. Almaren is gone, and so is the shape of Arda.',
    shadow: 0.42,
  },
  {
    when: 'V.Y. 3500',
    title: 'Into the West',
    text: 'The Valar leave the broken lands and raise a new home across the sea, Aman. There Yavanna sings on a green mound, and two Trees begin to grow.',
    shadow: 0.56,
  },
];

export const LAMPS_PLACES: (MapPlace & { /** The last moment it is there. */ until?: number })[] = [
  {
    id: 'illuin',
    name: 'Illuin',
    tagline: 'the Lamp of the north',
    x: 0.5,
    y: 0.325,
    glow: '#bfe4ff',
    since: LIT,
    lore: [
      'The northern Lamp. Its name has to do with the colour blue, and its light is often imagined as cool and silvery.',
      'Aulë made the vessels at Yavanna’s asking, for nothing she had planted could grow in the dark.',
    ],
    later: [
      { from: UTUMNO, text: 'To the north of the pillar, where the light is thin, something has begun to dig.' },
      {
        from: FALL,
        text: 'Where the Lamp fell, the inland sea of Helcar was left behind. Ages later the first Elves woke by a bay of that sea, Cuiviénen, under the stars.',
      },
    ],
  },
  {
    id: 'ormal',
    name: 'Ormal',
    tagline: 'the Lamp of the south',
    x: 0.5,
    y: 0.815,
    glow: '#ffd36a',
    since: LIT,
    lore: [
      'The southern Lamp, whose name has to do with gold. Between it and Illuin the whole earth lay in an unchanging day.',
      'In one older version of the tale Melkor himself made the pillars, and made them of ice, so that they melted.',
    ],
    later: [
      { from: FALL, text: 'In the early writings the fall of Ormal left a great sea in the south, as Illuin’s did in the north. Tolkien called it Ringil.' },
    ],
  },
  {
    id: 'almaren',
    name: 'Almaren',
    tagline: 'the first home of the Valar',
    x: 0.5,
    y: 0.508,
    glow: '#c8f09a',
    lore: [
      'A green isle in the Great Lake, in the very middle of the world. Here the lights of both Lamps met and mingled.',
      'It was the first place in Arda where anyone lived, before there were Elves, Men or even a Sun.',
    ],
    later: [
      { from: WAR, text: 'There is no one here yet. The Valar are still fighting for the world they came to shape.' },
      { from: LIT, text: 'When the Lamps were lit, the Valar built their first halls here.' },
      { from: SPRING, text: 'The halls of the Valar stand among young trees, and their friends the Maiar are gathered around them.' },
      { from: UTUMNO, text: 'Everyone is at the feast. Tulkas, weary from his labours, has fallen asleep, and Melkor knows it.' },
      { from: FALL, text: 'The isle went under when the Lamps fell. The Valar could only save what was left of the world, and had to let Melkor go.' },
    ],
  },
  {
    id: 'forests',
    name: 'The first forests',
    tagline: 'the seeds of Yavanna',
    x: 0.3,
    y: 0.425,
    glow: '#9be07a',
    since: SPRING,
    until: UTUMNO,
    lore: [
      'Mosses, grasses and great ferns came first, and then trees as tall as living mountains, with their tops in the clouds.',
      'There were beasts on the plains and in the woods. But no flower had opened yet, and no bird had sung. They were still to come.',
    ],
    later: [{ from: UTUMNO, text: 'Green things rot, rivers choke with weeds, and flies breed in the still water. Yavanna sees it, and knows that Melkor is back.' }],
  },
  {
    id: 'utumno',
    name: 'Utumno',
    tagline: 'the first stronghold of Melkor',
    x: 0.33,
    y: 0.245,
    glow: '#ff6a3a',
    since: UTUMNO,
    lore: [
      'Deep under the mountains of the north, where the light of Illuin was faint and cold, Melkor dug his first fortress.',
      'He had come over the walls of the night with spirits he had drawn to his side during the Music.',
    ],
    later: [
      {
        from: FALL,
        text: 'Utumno survives the ruin. Here Melkor gathers his Balrogs, and here, it is said, he later bred the first Orcs. It stood until the Valar came for him, for the sake of the Elves.',
      },
    ],
  },
  {
    id: 'ekkaia',
    name: 'Ekkaia',
    tagline: 'the Encircling Sea',
    x: 0.83,
    y: 0.86,
    glow: '#8fd0e8',
    // After that the way to Aman lies over it.
    until: FALL,
    lore: [
      'The Outer Sea goes all the way round the world. Beyond it are only the Walls of the World, and then the Void.',
      'Its lord is Ulmo, who seldom lives on land, not even with the other Valar. From here he hears all the waters of the earth.',
    ],
    later: [{ from: FALL, text: 'The seas have left their beds, and the shape of every shore is new.' }],
  },
];
