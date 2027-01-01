/**
 * Middle-earth in the Second Age: the peace after the flood, the Elven-smiths and
 * their rings, Sauron's long war, and the alliance that ended it. The dates are those
 * of the Tale of Years. Coords are fractions of assets/rings/middle-earth.webp.
 */
import type { MapPlace, Moment } from '@/data/timed-map';

/** The chart, in its own pixels. */
export const RINGS = { w: 1700, h: 1080 };
export const RINGS_RATIO = RINGS.w / RINGS.h;

/** The moments by name, for what is to be seen on the map. */
export const PEACE = 0;
export const SMITHS = 1;
export const TOWER = 2;
export const GIFTS = 3;
export const FORGING = 4;
export const ONE = 5;
export const SACK = 6;
export const FLEET = 7;
export const NINE = 8;
export const TAKEN = 9;
export const REALMS = 10;
export const ALLIANCE = 11;
export const CUT = 12;

/** `shadow` is how far Sauron's darkness has come, 0..1; `look` is the part of the chart it happens in. */
export const RINGS_MOMENTS: (Moment & { shadow: number; look: number })[] = [
  {
    when: 'S.A. 1',
    title: 'After the flood',
    text: 'Beleriand lies under the sea. Many Elves have sailed west, but not all. Gil-galad is High King in Lindon, and Círdan builds the Grey Havens.',
    shadow: 0,
    look: 0.22,
  },
  {
    when: 'S.A. 750',
    title: 'The Elven-smiths',
    text: 'Some of the Noldor move east and found Eregion, close to the gates of Khazad-dûm. Never have Elves and Dwarves been better friends, or made finer things.',
    shadow: 0,
    look: 0.48,
  },
  {
    when: 'c. S.A. 1000',
    title: 'A land behind mountains',
    text: 'Sauron never went to be judged after Morgoth’s fall. Now he sees Númenor growing strong, and wants a fortress. He chooses Mordor, and begins to build Barad-dûr.',
    shadow: 0.25,
    look: 0.88,
  },
  {
    when: 'c. S.A. 1200',
    title: 'The Lord of Gifts',
    text: 'A fair stranger comes to the Elves and calls himself Annatar. In Lindon, Gil-galad and Elrond turn him away. In Eregion they let him in, for he has much to teach.',
    shadow: 0.2,
    look: 0.35,
  },
  {
    when: 'S.A. 1500–1590',
    title: 'The Rings of Power',
    text: 'With his help the smiths make rings that hold great power. Then he leaves, and Celebrimbor makes three more, alone. Those Sauron never touched.',
    shadow: 0.2,
    look: 0.46,
  },
  {
    when: 'c. S.A. 1600',
    title: 'One to rule them',
    text: 'In the fire of Orodruin Sauron forges a ring of his own, to master all the others. But when he puts it on the Elves hear his thought, and take theirs off.',
    shadow: 0.5,
    look: 0.88,
  },
  {
    when: 'S.A. 1693–1699',
    title: 'The fall of Eregion',
    text: 'Sauron comes to take the rings by force. Eregion is laid waste and Celebrimbor dies, but tells nothing of the Three. Elrond finds refuge in a hidden valley.',
    shadow: 0.85,
    look: 0.5,
  },
  {
    when: 'S.A. 1700',
    title: 'Sails from Númenor',
    text: 'Only Lindon still holds out when a great fleet comes in from the sea. Sauron’s army is destroyed, and he gets home to Mordor with little more than a bodyguard.',
    shadow: 0.4,
    look: 0.34,
  },
  {
    when: 'c. S.A. 2251',
    title: 'The Nine',
    text: 'Nine lords of Men took rings from Sauron, and grew mighty. One by one they faded, until no one could see them but he. Now they ride as his Ringwraiths.',
    shadow: 0.66,
    look: 0.82,
  },
  {
    when: 'S.A. 3262',
    title: 'The king’s prisoner',
    text: 'Ar-Pharazôn lands with an army so great that Sauron’s own servants desert him. So he comes out, kneels, and lets himself be taken to Númenor. It is what he wants.',
    shadow: 0.2,
    look: 0.72,
  },
  {
    when: 'S.A. 3320',
    title: 'Arnor and Gondor',
    text: 'Númenor is gone. Elendil and his sons come ashore with nine ships, and found two kingdoms: Arnor in the north and Gondor in the south. But Sauron has also come home.',
    shadow: 0.34,
    look: 0.72,
  },
  {
    when: 'S.A. 3430–3434',
    title: 'The Last Alliance',
    text: 'Gil-galad and Elendil march together, with the greatest host since the War of Wrath. They win the battle before the Black Gate, and lay siege to Barad-dûr.',
    shadow: 0.62,
    look: 0.8,
  },
  {
    when: 'S.A. 3441',
    title: 'The Ring is taken',
    text: 'Sauron comes out himself. Gil-galad and Elendil fall, and he with them. With his father’s broken sword Isildur cuts the Ring from his hand, and will not destroy it.',
    shadow: 0,
    look: 0.88,
  },
];

const at = (x: number, y: number) => ({ x: x / RINGS.w, y: y / RINGS.h });

export const RINGS_PLACES: (MapPlace & { /** The last moment it is there. */ until?: number })[] = [
  {
    id: 'lindon',
    name: 'Lindon',
    tagline: 'the last of the old lands',
    ...at(345, 375),
    glow: '#bfe4f4',
    lore: [
      'A strip of Beleriand that the sea left standing, on both sides of the Gulf of Lhûn. In the Blue Mountains beside it, Belegost and Nogrod lie in ruins.',
      'Here Gil-galad holds his court, the last High King of the Noldor in Middle-earth. Elrond is his herald. At the Grey Havens Círdan has ships ready for any Elf who wants to go west.',
    ],
    later: [
      { from: GIFTS, text: 'Annatar is not let in. Gil-galad doesn’t know who he is, but he doesn’t trust him, and sends warnings to the other Elves. Not everyone listens.' },
      { from: ONE, text: 'Gil-galad has been given two of the Three: Vilya, the ring of air, and Narya, the ring of fire. He keeps them hidden.' },
      { from: SACK, text: 'All Eriador is overrun. Gil-galad holds the line at the river Lhûn, and waits for help from over the sea.' },
      { from: FLEET, text: 'Tar-Minastir’s fleet has come at the last moment. Vilya goes to Elrond in time, and Narya to Círdan, who will give it to a wizard one day.' },
      { from: ALLIANCE, text: 'The king has marched east, and Círdan with him. Gil-galad will not come back. After him the Noldor have no High King.' },
    ],
  },
  {
    id: 'eregion',
    name: 'Eregion',
    tagline: 'the land of the Elven-smiths',
    ...at(775, 560),
    glow: '#ffe08a',
    since: SMITHS,
    lore: [
      'Men call it Hollin, after the holly that grows here. The city is Ost-in-Edhil, and its best smiths are a brotherhood, the Gwaith-i-Mírdain.',
      'Their master is Celebrimbor, grandson of Fëanor. He has his grandfather’s hands, and his longing to make something that lasts.',
    ],
    later: [
      { from: GIFTS, text: 'Annatar says that Middle-earth could be as fair as Valinor. That is just what the smiths want to hear. Galadriel mistrusts him from the start.' },
      { from: FORGING, text: 'Sixteen rings were made with Annatar’s help. Celebrimbor made the Three by himself, for healing and for keeping things unstained.' },
      { from: ONE, text: 'Now they know who Annatar was. The Three are sent away and hidden, and the smiths wait for what must come.' },
      { from: SACK, text: 'Ost-in-Edhil is a ruin. Celebrimbor was tortured, and gave up the Seven and the Nine. His body was carried before Sauron’s army as a banner.' },
      { from: FLEET, text: 'No one lives here any more. Only the holly is left, and the stones that remember who shaped them.' },
    ],
  },
  {
    id: 'khazad-dum',
    name: 'Khazad-dûm',
    tagline: 'the greatest of the Dwarf-halls',
    ...at(893, 480),
    glow: '#ffb25a',
    nameAbove: true,
    lore: [
      'When Belegost and Nogrod were broken, many of their Dwarves came here to Durin’s folk, with all that they could do. Now the halls are richer than ever.',
      'The great treasure is mithril, which is found nowhere else in Middle-earth. That is what drew the Elven-smiths to live next door.',
    ],
    later: [
      { from: SMITHS, text: 'Narvi the Dwarf and Celebrimbor the Elf make the western doors together. They open for anyone who is a friend and says so.' },
      { from: FORGING, text: 'Durin’s folk say that their king got his ring from the Elven-smiths themselves, and not from Sauron.' },
      { from: SACK, text: 'The Dwarves came out and fell on Sauron’s army from behind, so that Elrond got away. Then they shut the doors, and Sauron could not open them.' },
      { from: NINE, text: 'The seven rings have not made the Dwarves into wraiths. They only made them hungry for gold, and hard to command.' },
      { from: ALLIANCE, text: 'Durin’s folk march with the Alliance. Every people stands on both sides in this war, it is said, except the Elves.' },
    ],
  },
  {
    id: 'lorinand',
    name: 'Lórinand',
    tagline: 'the wood by the Silverlode',
    ...at(990, 565),
    glow: '#f4e08a',
    lore: [
      'The Elves here are mostly descended from the Nandor, who turned back from the Great March. One day the wood will be called Lothlórien.',
      'There are no golden trees yet. The mallorn seeds are still in Númenor.',
    ],
    later: [
      { from: ONE, text: 'Galadriel has Nenya, the ring of water. Once it was hers she began to long for the sea.' },
      { from: ALLIANCE, text: 'Their king Amdír marched with Gil-galad, but would not wait for orders. He was driven into the marshes with more than half his people, and died there.' },
    ],
  },
  {
    id: 'greenwood',
    name: 'Greenwood',
    tagline: 'before it was Mirkwood',
    ...at(1120, 400),
    glow: '#9fe08a',
    lore: [
      'The forest is green and full of song. Oropher, an Elf from Doriath, has become king of the wood-elves, and has learned to live as they do.',
      'He wants no part in the business of the Noldor, or of their smiths.',
    ],
    later: [
      { from: TOWER, text: 'Oropher doesn’t like what he hears from the south. His people begin to move north, a little at a time.' },
      { from: ALLIANCE, text: 'Oropher would not take orders from Gil-galad, and charged too early. He fell before the gates. His son Thranduil led a third of them home again.' },
    ],
  },
  {
    id: 'mordor',
    name: 'Mordor',
    tagline: 'the Dark Tower and the Mountain of Fire',
    ...at(1540, 800),
    glow: '#ff6a3a',
    since: TOWER,
    lore: [
      'Mountains on three sides, and a volcano in the middle. Orodruin is why Sauron wants it. He needs a fire hot enough for what he is going to make.',
    ],
    later: [
      { from: TOWER, text: 'The tower will take six hundred years to build.' },
      { from: ONE, text: 'He put much of his own strength into the Ring, or it could not have ruled the others. With it, he finished Barad-dûr. As long as it exists, the tower’s roots cannot be destroyed.' },
      { from: NINE, text: 'These are the Dark Years. Sauron rules almost everyone east of the sea, and many Men worship him as a god.' },
      { from: TAKEN, text: 'The tower stands empty. Its lord left it of his own will, for he saw that he could not beat Númenor with an army. He would do it with words.' },
      { from: REALMS, text: 'His body went down with Númenor, and he can never look fair again. But his spirit came home over the sea, and the Ring is on his hand.' },
      { from: ALLIANCE, text: 'The siege lasts for seven years. Elendil’s son Anárion is killed by a stone thrown from the tower.' },
      { from: CUT, text: 'Elrond and Círdan urge Isildur to throw the Ring into the fire, which is so near. He keeps it, as payment for his father and his brother.' },
    ],
  },
  {
    id: 'rivendell',
    name: 'Rivendell',
    tagline: 'the hidden valley',
    ...at(858, 352),
    glow: '#8fdcc9',
    nameAbove: true,
    since: SACK,
    lore: [
      'Gil-galad sent Elrond to help Eregion, but he came too late. He took those who had got away with him north, and found a valley that the enemy could not.',
      'It was meant as a stronghold in a war. It became a home.',
    ],
    later: [
      { from: FLEET, text: 'The Elves hold council, and decide that Imladris, as they call it, shall be their fortress in the east. Elrond stays as its lord.' },
      { from: ALLIANCE, text: 'The hosts of Gil-galad and Elendil rest here for three years, and forge their weapons. No one has since seen an army so fair.' },
      { from: CUT, text: 'The shards of Narsil will be brought here, and wait for three thousand years.' },
    ],
  },
  {
    id: 'tharbad',
    name: 'Lond Daer',
    tagline: 'the haven of the Númenóreans',
    ...at(528, 640),
    glow: '#a8d8ff',
    since: SMITHS,
    until: TAKEN,
    lore: [
      'Aldarion, the sailor-king of Númenor, had a harbour built here at the mouth of the Gwathló. His people needed timber for their ships.',
      'The forests that once covered all of this land were cut down, and never grew back. Those who lived in them never forgave it.',
    ],
    later: [
      { from: FLEET, text: 'Ciryatur, the admiral, lands part of his force here and comes up behind Sauron. That decides the war.' },
      { from: NINE, text: 'The Númenóreans no longer come to help. They build forts along the coast, and take tribute.' },
    ],
  },
  {
    id: 'arnor',
    name: 'Annúminas',
    tagline: 'Elendil’s city',
    ...at(520, 318),
    glow: '#dfe8ff',
    since: REALMS,
    lore: [
      'Elendil’s four ships were blown ashore in Lindon, where Gil-galad became his friend. He built his city by Lake Evendim, and is High King over both kingdoms.',
      'He often goes to a tower in the west and looks into a seeing-stone there. It shows him the sea, and the lost road to Eressëa.',
    ],
    later: [{ from: CUT, text: 'Isildur is High King now. He will set out for the north with the Ring, and never arrive.' }],
  },
  {
    id: 'gondor',
    name: 'Osgiliath',
    tagline: 'the chief city of Gondor',
    ...at(1318, 790),
    glow: '#f0dd9a',
    since: REALMS,
    lore: [
      'The city of the stars, built across Anduin. Isildur and Anárion have their thrones side by side in the great hall.',
      'Each also has a fortress of his own: Isildur has Minas Ithil, the tower of the Moon, on the very edge of Mordor, and Anárion has Minas Anor, the tower of the Sun. The second will be called Minas Tirith.',
    ],
    later: [
      { from: ALLIANCE, text: 'Sauron struck first, took Minas Ithil and burned the White Tree. Isildur got away by boat with a seedling, and Anárion held the river until help came.' },
      { from: CUT, text: 'Isildur plants the seedling in Minas Anor, in memory of his brother.' },
    ],
  },
  {
    id: 'dagorlad',
    name: 'Dagorlad',
    tagline: 'the battle plain',
    ...at(1400, 672),
    glow: '#ffb0a0',
    nameAbove: true,
    since: ALLIANCE,
    lore: [
      'The plain before the Black Gate of Mordor. The battle went on for days, and no one could stand against Gil-galad’s spear and Elendil’s sword.',
      'The dead were buried here, but the marshes have crept over the graves. Three thousand years later two hobbits will see their faces in the water.',
    ],
    later: [],
  },
];
