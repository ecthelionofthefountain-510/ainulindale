/**
 * Númenor, from the gift to the wave. The moments the years stop at, and the
 * places on the isle; coords are fractions of assets/numenor/isle.webp.
 */

/** Width / height of the chart. */
export const ISLE_RATIO = 1122 / 1402;

export interface Moment {
  year: number;
  title: string;
  /** Three or four lines on a phone; the panel does not grow. */
  text: string;
  /** How dark it has grown, 0..1. */
  shadow: number;
}

export const MOMENTS: Moment[] = [
  {
    year: 32,
    title: 'The Land of Gift',
    text: 'The Valar raised an island for the Men who had stood against Morgoth. Elros, brother of Elrond, is its first king.',
    shadow: 0,
  },
  {
    year: 600,
    title: 'Sails in the east',
    text: 'The first ships of Númenor reach the shores of Middle-earth. They come as friends, and as teachers.',
    shadow: 0,
  },
  {
    year: 1800,
    title: 'Lords of the coasts',
    text: 'They who came with gifts now come for tribute. They have all that Men can have, and have begun to envy the Elves their endless life.',
    shadow: 0.12,
  },
  {
    year: 2251,
    title: 'A people divided',
    text: 'Tar-Atanamir spoke openly against the ban on sailing west, and clung to life until his wits left him. Only the Faithful still welcome the Elves.',
    shadow: 0.24,
  },
  {
    year: 2899,
    title: 'Lord of the West',
    text: 'Ar-Adûnakhôr takes the sceptre and a title that belongs to Manwë alone. In his days the Elven-tongues are forbidden.',
    shadow: 0.36,
  },
  {
    year: 3175,
    title: 'A last light',
    text: 'Tar-Palantir repents and tends the White Tree again. But few follow him, and no answer comes out of the West.',
    shadow: 0.2,
  },
  {
    year: 3262,
    title: 'The prisoner',
    text: 'Ar-Pharazôn brings Sauron home in chains, as a trophy. Before three years have passed, the captive is the king’s closest counsellor.',
    shadow: 0.46,
  },
  {
    year: 3310,
    title: 'The Great Armament',
    text: 'Afraid of death, the king builds a fleet to take immortality by force. Clouds shaped like eagles come out of the west, with lightning under their wings.',
    shadow: 0.62,
  },
  {
    year: 3319,
    title: 'The Downfall',
    text: 'The king set foot on the shore of Aman, and the world was changed. The sea took Númenor. Nine ships of the Faithful were blown east, to Middle-earth.',
    shadow: 0.3,
  },
];

/** The last moment, when the wave comes. */
export const DOWNFALL = MOMENTS.length - 1;
/** From here Sauron's temple burns in Armenelos. */
export const TEMPLE = 7;

export interface IslePlace {
  id: string;
  name: string;
  tagline: string;
  x: number;
  y: number;
  glow: string;
  nameAbove?: boolean;
  lore: string[];
  /** What the place has come to, from a certain moment on; the latest one counts. */
  later: { from: number; text: string }[];
}

export const ISLE_PLACES: IslePlace[] = [
  {
    id: 'sorontil',
    name: 'Sorontil',
    tagline: 'the heights of the north',
    x: 0.566,
    y: 0.182,
    glow: '#e8eef4',
    lore: [
      'The northern cape rises straight out of the sea, and eagles nest on its heights. The Forostar is the stoniest part of the isle, but its air is the clearest.',
      'That is why Tar-Meneldur, the fifth king, built a tall tower here, to watch the stars.',
    ],
    later: [{ from: 7, text: 'The clouds that come over the sea are shaped like eagles now, and people whisper that Manwë has sent them.' }],
  },
  {
    id: 'andunie',
    name: 'Andúnië',
    tagline: 'the haven of the sunset',
    x: 0.146,
    y: 0.385,
    glow: '#ffb46a',
    lore: [
      'The town looks west, towards the Undying Lands. In the early days the Elves came here in white ships from Tol Eressëa, with birds, flowers and healing herbs.',
      'The Lords of Andúnië descend from Silmariën, a king’s eldest daughter. From them come Elendil, and in the end Aragorn.',
    ],
    later: [
      { from: 3, text: 'The Lords of Andúnië are the foremost of the Faithful. They still honour the king, but keep their friendship with the Elves.' },
      { from: 4, text: 'The Elves come seldom now, and in secret. It is no longer safe to be seen on the quay when a white sail comes in.' },
      { from: 6, text: 'The quays are quiet. The Faithful were made to leave the west, and live in Rómenna under the king’s eye.' },
    ],
  },
  {
    id: 'meneltarma',
    name: 'Meneltarma',
    tagline: 'the Pillar of Heaven',
    x: 0.503,
    y: 0.418,
    glow: '#fff3c4',
    nameAbove: true,
    lore: [
      'On the summit there is no temple and no roof, only the open sky. The place is hallowed to Eru Ilúvatar, and no one but the king may speak there.',
      'Three times a year the king climbs the mountain with his people, to pray and give thanks. At its foot lies Noirinan, the Valley of the Tombs, where the kings are buried.',
    ],
    later: [
      { from: 3, text: 'Fewer and fewer make the climb, and the kings themselves neglect it.' },
      { from: 5, text: 'Tar-Palantir climbs the mountain again, as the first kings did.' },
      { from: 6, text: 'The summit lies deserted. No one dares go up, but not even Sauron has defiled it.' },
    ],
  },
  {
    id: 'romenna',
    name: 'Rómenna',
    tagline: 'the haven of the east',
    x: 0.668,
    y: 0.474,
    glow: '#7fe0ea',
    nameAbove: true,
    lore: [
      'At the head of a long bay lies the great harbour towards Middle-earth. From here Aldarion the Mariner sailed, the king’s son who loved the sea more than his home.',
      'He founded the Guild of Venturers, and their guildhouse was a ship, Eämbar, lying at anchor in the bay.',
    ],
    later: [
      { from: 2, text: 'The ships that come home sit low in the water, heavy with tribute.' },
      { from: 6, text: 'The Faithful live here now, gathered around Amandil and his son Elendil.' },
      { from: 7, text: 'Off the coast lie nine ships, loaded in silence with everything the Faithful wish to save: scrolls, the seven stones, and a young white tree.' },
    ],
  },
  {
    id: 'armenelos',
    name: 'Armenelos',
    tagline: 'the City of the Kings',
    x: 0.583,
    y: 0.532,
    glow: '#ffe08a',
    lore: [
      'The fairest city of the isle stands on a hill near the Meneltarma, with the tower and citadel that Elros raised.',
      'In the king’s court grows Nimloth, the White Tree, a gift from the Elves of Eressëa. Its flowers open in the evening and fill the night with their scent.',
    ],
    later: [
      { from: 4, text: 'The White Tree is no longer tended, and has begun to fail.' },
      { from: 5, text: 'Tar-Palantir tends the Tree once more. When it dies, he says, the line of the kings will die too.' },
      {
        from: 6,
        text: 'Sauron has the king’s ear, and wants the White Tree felled. One night Isildur goes in disguise to the court and steals a fruit from it. It nearly costs him his life.',
      },
      {
        from: 7,
        text: 'A temple to Morgoth stands in the city. Its dome was silver, but the smoke has turned it black. The first fire on its altar was lit with the wood of Nimloth.',
      },
    ],
  },
  {
    id: 'eldalonde',
    name: 'Eldalondë',
    tagline: 'the haven of the Elves',
    x: 0.262,
    y: 0.538,
    glow: '#9be8a8',
    lore: [
      'Where the river Nunduinë meets the Bay of Eldanna lies Eldalondë the Green, once said to be the most beautiful of all the havens.',
      'The Elves planted fragrant evergreens around it, and here alone on the isle grew the golden mallorn. Seeds from these trees later reached Gil-galad, and through Galadriel, Lothlórien.',
    ],
    later: [
      { from: 4, text: 'The fragrant trees still stand, but the ones who planted them no longer come.' },
      { from: 6, text: 'What was planted by Elves is out of favour now, and the haven lies empty.' },
    ],
  },
  {
    id: 'emerie',
    name: 'Emerië',
    tagline: 'the grasslands of the shepherds',
    x: 0.418,
    y: 0.607,
    glow: '#d8e07a',
    lore: [
      'Mile after mile of open grass and sheep. In a white house here lived Erendis, waiting for Aldarion, who had promised to be away two years and stayed away five.',
      'She raised their daughter Ancalimë among the flocks, far from the sound of the sea. The girl grew up to be the first ruling queen of Númenor.',
    ],
    later: [],
  },
  {
    id: 'nindamos',
    name: 'Nindamos',
    tagline: 'the village at the river’s mouth',
    x: 0.566,
    y: 0.668,
    glow: '#8fc4ff',
    lore: [
      'The Siril runs down from the Meneltarma, and grows slow and wide before it reaches the sea among marshes and sandbanks.',
      'Here on the south coast the sea is shallow and the shore is gentle, and the people of Nindamos live by fishing.',
    ],
    later: [{ from: 7, text: 'The nets hang drying. The men have been called to the king’s fleet.' }],
  },
];

/** The only place left, when all is over. */
export const SUMMIT: IslePlace = {
  id: 'summit',
  name: 'The lost summit',
  tagline: 'where the Pillar of Heaven stood',
  x: 0.503,
  y: 0.418,
  glow: '#fff3c4',
  lore: [
    'Afterwards the isle was called Akallabêth, the Downfallen. In the Elven-tongue it is Atalantë.',
    'Some of those who escaped believed that the hallowed peak of the Meneltarma had risen again, a lonely island in the wide sea. Many sailors looked for it. None of them found it.',
    'Elendil and his sons founded Arnor and Gondor. The fruit that Isildur saved became the White Tree of Minas Tirith.',
  ],
  later: [],
};
