/**
 * Beleriand through the long war against Morgoth, from the siege of Angband until the
 * sea came in, and the heroes whose tales begin at its places. The years are those of
 * the Sun, as the Tale of Years has them. Coords are fractions of assets/beleriand.webp.
 */
import type { HeroId } from '@/data/tales';
import { TALE_ART } from '@/data/tale-art';
import type { MapPlace, Moment } from '@/data/timed-map';

/** The chart, in its own pixels. */
export const BELERIAND = { w: 1122, h: 1402 };
export const CHART_RATIO = BELERIAND.w / BELERIAND.h;

/** The moments by name, for what is to be seen on the map. */
export const SIEGE = 0;
export const HIDDEN = 1;
export const DRAGON = 2;
export const EOL = 3;
export const FLAME = 4;
export const JEWEL = 5;
export const TEARS = 6;
export const NARGOTHROND = 7;
export const DORIATH = 8;
export const GONDOLIN = 9;
export const HAVENS = 10;
export const WRATH = 11;
export const SUNK = 12;

/** `shadow` is how far the darkness of Angband has come, 0..1; `look` is the part of the chart it happens in. */
export const BELERIAND_MOMENTS: (Moment & { shadow: number; look: number })[] = [
  {
    when: 'F.A. 60',
    title: 'The siege of Angband',
    text: 'Morgoth tests the Noldor, and loses a whole army. Now they close a ring around his fortress. It will hold for nearly four hundred years, but it has no northern side.',
    shadow: 0.12,
    look: 0.62,
  },
  {
    when: 'F.A. 102–116',
    title: 'The hidden cities',
    text: 'Ulmo has warned two friends in their dreams. Finrod builds Nargothrond in the caves by the Narog. Turgon leads his whole people to Gondolin, and is not seen again.',
    shadow: 0.1,
    look: 0.42,
  },
  {
    when: 'F.A. 260',
    title: 'The first dragon',
    text: 'Glaurung crawls out of Angband by night, and the Elves flee from him. But he is not full-grown. Fingon’s archers ride around him and drive him home. A long peace follows.',
    shadow: 0.16,
    look: 0.6,
  },
  {
    when: 'F.A. 400',
    title: 'A son from the dark wood',
    text: 'Aredhel, Turgon’s sister, once left Gondolin and was caught in the wood of Eöl. Now she comes home with their son Maeglin. Eöl follows them, and she dies by his spear.',
    shadow: 0.14,
    look: 0.68,
  },
  {
    when: 'F.A. 455',
    title: 'The Sudden Flame',
    text: 'In the middle of winter rivers of fire run out of Angband, and the siege is over in a night. Fingolfin rides alone to the gates and wounds Morgoth seven times before he falls.',
    shadow: 0.44,
    look: 0.55,
  },
  {
    when: 'F.A. 465',
    title: 'A jewel from the crown',
    text: 'The king of Doriath has asked for a Silmaril as the price of his daughter. So Beren and Lúthien walk into Angband, sing Morgoth to sleep, and cut one from his crown.',
    shadow: 0.42,
    look: 0.66,
  },
  {
    when: 'F.A. 472',
    title: 'Unnumbered Tears',
    text: 'Elves, Men and Dwarves attack together, and come as far as the gates. Then they are betrayed. Fingon falls, Húrin is taken, and the dead are piled into a green hill.',
    shadow: 0.62,
    look: 0.6,
  },
  {
    when: 'F.A. 495',
    title: 'The dragon in Nargothrond',
    text: 'Túrin has talked the hidden city into open war, and built a bridge to its doors. Over that bridge comes Glaurung. Four years later Túrin kills him, and then himself.',
    shadow: 0.7,
    look: 0.4,
  },
  {
    when: 'F.A. 502–506',
    title: 'The ruin of Doriath',
    text: 'Dwarves kill Thingol for the Silmaril, and Melian’s girdle is gone. Dior, son of Beren, takes the throne. Then the sons of Fëanor come, and Elves kill Elves again.',
    shadow: 0.76,
    look: 0.7,
  },
  {
    when: 'F.A. 510',
    title: 'The fall of Gondolin',
    text: 'Maeglin was caught, and told Morgoth the way. At midsummer come Balrogs, dragons and wolves. Tuor and Idril get a few out through a secret tunnel, with their son Eärendil.',
    shadow: 0.86,
    look: 0.52,
  },
  {
    when: 'F.A. 538–542',
    title: 'The last hope',
    text: 'The sons of Fëanor burn the Havens of Sirion too. Elwing throws herself into the sea with the Silmaril. Eärendil carries it west, all the way to the Valar, and asks for help.',
    shadow: 0.9,
    look: 0.3,
  },
  {
    when: 'F.A. 545–587',
    title: 'The War of Wrath',
    text: 'The host of Valinor lands in the west. The war takes more than forty years. At the last Eärendil comes flying, and the greatest of dragons falls on the towers of Thangorodrim.',
    shadow: 0.4,
    look: 0.62,
  },
  {
    when: 'after the war',
    title: 'Beneath the waves',
    text: 'Morgoth is thrust out into the Void. But the land could not bear such a war. It cracks, and the sea comes in over all of it, except for some mountains in the east.',
    shadow: 0,
    look: 0.6,
  },
];

export interface BeleriandPlace extends MapPlace {
  /** The heroes whose tales begin here. */
  heroes: HeroId[];
  /** The last moment it is there; what has no such moment stands until the sea comes. */
  until?: number;
}

const at = (x: number, y: number) => ({ x: x / BELERIAND.w, y: y / BELERIAND.h });

export const PLACES: BeleriandPlace[] = [
  {
    id: 'angband',
    name: 'Angband',
    tagline: 'the Hells of Iron',
    x: 0.716,
    y: 0.275,
    glow: '#ff7a4a',
    heroes: ['fingolfin', 'eonwe'],
    lore: ['Three smoking peaks, and under them the halls where Morgoth sits with the Silmarils in his crown. He piled up Thangorodrim himself, out of slag.'],
    later: [
      { from: SIEGE, text: 'He can’t get out with an army. But in the north the siege has a gap, and spies go out that way.' },
      { from: FLAME, text: 'He won, but he has a limp now, and a wound from Fingolfin’s sword that never heals. He has not gone out to fight since.' },
      { from: TEARS, text: 'Húrin sits in a stone chair high on the mountain. Through Morgoth’s eyes he must watch what becomes of his children.' },
      { from: HAVENS, text: 'The north is his, and nearly all of the south. He doesn’t think anyone will come. Pity is a thing he does not understand, and so he never expects it.' },
      { from: WRATH, text: 'The pits are broken open and the thralls come out into the light. Morgoth is dragged from the deepest hall, and his crown is hammered into a collar.' },
    ],
  },
  {
    id: 'mithrim',
    name: 'Mithrim',
    tagline: 'where the Noldor came ashore',
    x: 0.183,
    y: 0.275,
    glow: '#ffb04a',
    heroes: ['feanor'],
    nameAbove: true,
    lore: ['The Noldor made their first camp by this grey lake, in the land called Hithlum. Fingolfin rules here, and his son Fingon after him.'],
    later: [
      { from: FLAME, text: 'The mountains held against the fire. Fingolfin is dead, and Fingon is High King.' },
      { from: TEARS, text: 'Fingon is dead. Morgoth has given Hithlum to the Easterlings who betrayed the others, and will not let them leave it.' },
    ],
  },
  {
    id: 'dor-lomin',
    name: 'Dor-lómin',
    tagline: 'the land of the House of Hador',
    x: 0.178,
    y: 0.337,
    glow: '#e0c26a',
    heroes: ['hurin'],
    lore: ['The Elf-kings gave this land to the Men of Hador, tall and golden-haired, who had become their best friends in war.'],
    later: [
      { from: SIEGE, text: 'No Men have come here yet. They are still somewhere far to the east.' },
      { from: EOL, text: 'Men have come over the mountains. Hador will soon be lord here.' },
      { from: FLAME, text: 'Hador fell in the fire, guarding the king’s retreat.' },
      { from: TEARS, text: 'The men of Dor-lómin held the rear so that Turgon could get away. Húrin stood last of all, and cried each time he struck that day would come again.' },
    ],
  },
  {
    id: 'dorthonion',
    name: 'Dorthonion',
    tagline: 'the highland of pines',
    x: 0.383,
    y: 0.289,
    glow: '#8fd0a0',
    heroes: ['beren'],
    lore: ['Highlands with dark lakes and pine forest. Finrod’s brothers, Angrod and Aegnor, keep watch here over the plain.'],
    later: [
      { from: EOL, text: 'The Men of the House of Bëor live here now, under the protection of the Elves.' },
      { from: FLAME, text: 'Angrod and Aegnor burned with their people. Barahir and twelve others go on fighting as outlaws in the woods.' },
      { from: JEWEL, text: 'Taur-nu-Fuin, the forest under night. Beren was the last who lived here, and even he had to go.' },
    ],
  },
  {
    id: 'vinyamar',
    name: 'Vinyamar',
    tagline: 'the empty halls beside the Sea',
    x: 0.109,
    y: 0.399,
    glow: '#7ac4f0',
    heroes: ['tuor'],
    lore: ['Turgon’s first halls in Middle-earth, under Mount Taras.'],
    later: [
      { from: SIEGE, text: 'The halls are full of people still. But Turgon has found a valley, and told almost no one.' },
      { from: HIDDEN, text: 'They left by night, a few at a time. At Ulmo’s bidding Turgon hung up a helm, a mail-coat and a sword, for someone who has not been born yet.' },
      { from: GONDOLIN, text: 'The armour is gone from the wall. Tuor found it, and wore it to Gondolin.' },
    ],
  },
  {
    id: 'brithombar',
    name: 'Brithombar',
    tagline: 'a haven of the Falas',
    x: 0.129,
    y: 0.585,
    glow: '#a8dcd8',
    heroes: ['cirdan'],
    lore: [
      'Where the river Brithon meets the Sea stands one of the two great havens of the Falas. Its people are the Falathrim, the first shipbuilders of Middle-earth.',
    ],
    later: [
      { from: HIDDEN, text: 'Finrod’s masons have helped Círdan to build the walls higher.' },
      { from: NARGOTHROND, text: 'Morgoth’s army came the year after the great battle and broke the havens down. Círdan got away with some of his people to the isle of Balar.' },
    ],
  },
  {
    id: 'gondolin',
    name: 'Gondolin',
    tagline: 'the Hidden City',
    x: 0.533,
    y: 0.432,
    glow: '#f4f0d8',
    heroes: ['ecthelion'],
    lore: ['A white city on a hill, in a green valley with mountains all around it. Turgon built it in memory of Tirion. No one who finds the way in may leave.'],
    later: [
      { from: SIEGE, text: 'There is only an empty valley here. Turgon found it with Ulmo’s help, and is building in secret.' },
      { from: HIDDEN, text: 'It took more than fifty years to build, and now it is done.' },
      { from: EOL, text: 'Eöl was thrown from the walls for what he did. Maeglin stood by and said nothing. He stays, and the king grows fond of him.' },
      { from: TEARS, text: 'Turgon came out with ten thousand, to everyone’s surprise. Now he is High King, and has closed the city again.' },
      { from: GONDOLIN, text: 'Ecthelion and Gothmog, lord of Balrogs, killed each other by the fountain. Turgon would not leave his tower. Glorfindel fell in the pass, so that the others could get away.' },
    ],
  },
  {
    id: 'menegroth',
    name: 'Menegroth',
    tagline: 'the Thousand Caves of Doriath',
    x: 0.725,
    y: 0.598,
    glow: '#8fe0b0',
    heroes: ['thingol', 'melian', 'luthien'],
    lore: ['Thingol’s halls are carved like a beech wood under the ground. Around all of Doriath lies the Girdle of Melian, where no one finds the way unless she wills it.'],
    later: [
      { from: HIDDEN, text: 'Thingol has heard of the blood that was shed at Alqualondë. He has forbidden the tongue of the Noldor in his kingdom.' },
      { from: JEWEL, text: 'Beren came back with the Silmaril, in a hand that a wolf had bitten off. Thingol gave in. After that he could not stop looking at the jewel.' },
      { from: DORIATH, text: 'Dior fell, and three of Fëanor’s sons with him. His two small boys were left in the forest, and never found. His daughter Elwing got away with the Silmaril.' },
    ],
  },
  {
    id: 'belegost',
    name: 'Belegost',
    tagline: 'a mansion of the Dwarves',
    x: 0.914,
    y: 0.678,
    glow: '#e08a4a',
    heroes: ['azaghal'],
    lore: ['The Dwarves of the Blue Mountains trade with the Elves, and work for them. A little to the south lies their other city, Nogrod.'],
    later: [
      { from: TEARS, text: 'The Dwarves alone could stand against dragon-fire, behind their iron masks. Azaghâl stabbed Glaurung in the belly as he died. His people carried him home, singing.' },
      { from: DORIATH, text: 'It was smiths from Nogrod who killed Thingol. Belegost would have no part in it. Beren and the Ents caught the army of Nogrod on its way home.' },
    ],
  },
  {
    id: 'nargothrond',
    name: 'Nargothrond',
    tagline: 'the halls above the Narog',
    x: 0.381,
    y: 0.731,
    glow: '#c8a0e0',
    heroes: ['turin'],
    lore: ['The largest kingdom of the Noldor is ruled from a cave. Finrod is its king, the wisest of them and the best friend that Men ever had.'],
    later: [
      { from: SIEGE, text: 'Finrod has not yet had his dream. There are only caves above a river.' },
      { from: HIDDEN, text: 'Dwarves helped him to widen the halls. In thanks for his treasures they made him the Nauglamír, a necklace that will cause much grief.' },
      { from: JEWEL, text: 'Finrod had sworn to help Beren’s family. He went with him, and died in Sauron’s dungeon, killing a wolf with his bare hands.' },
      { from: NARGOTHROND, text: 'The bridge could not be taken down in time. Glaurung lay on the gold for four years, until Túrin came for him at Cabed-en-Aras.' },
      { from: DORIATH, text: 'Húrin, set free at last, came here and found the necklace. He threw it at Thingol’s feet. Thingol wanted the Silmaril set in it.' },
    ],
  },
  {
    id: 'himring',
    name: 'Himring',
    tagline: 'the cold hill of Maedhros',
    ...at(900, 512),
    glow: '#f0a070',
    heroes: [],
    lore: [
      'Maedhros, Fëanor’s eldest son, once hung by one hand from a cliff in Angband. Fingon saved him. After that he gave up the crown to Fingon’s father, and chose the most dangerous border for himself.',
    ],
    later: [
      { from: FLAME, text: 'The other brothers were driven off, but Himring held. Maedhros fought as if he were already dead.' },
      { from: TEARS, text: 'The great attack was his plan. Now his people live scattered in the woods, and the oath is almost all they have left.' },
      { from: HAVENS, text: 'The oath has made the brothers attack their own kin twice. At the Havens Maglor found two boys, Elrond and Elros, and took care of them.' },
      { from: WRATH, text: 'Maedhros and Maglor steal the last two Silmarils, and the jewels burn their hands. One throws himself into a chasm of fire. The other casts his into the sea.' },
    ],
  },
  {
    id: 'nan-elmoth',
    name: 'Nan Elmoth',
    tagline: 'the wood of the Dark Elf',
    ...at(1003, 655),
    glow: '#a890d8',
    heroes: [],
    art: TALE_ART['melian-nan-elmoth'],
    since: DRAGON,
    until: EOL,
    lore: [
      'The trees are so high that the sun never gets in. Thingol once met Melian here. Now Eöl lives in the dusk, a great smith who hates the Noldor and learned his craft from the Dwarves.',
    ],
    later: [{ from: EOL, text: 'Aredhel went riding, and the wood drew her in until she came to his door. It is said that she was not wholly unwilling. But he never let her go home.' }],
  },
  {
    id: 'sirion',
    name: 'Havens of Sirion',
    tagline: 'where the last ones gathered',
    ...at(262, 1175),
    glow: '#a0e0f0',
    heroes: [],
    since: DORIATH,
    until: HAVENS,
    lore: [
      'Those who are left of Doriath live in the reeds here, where the river meets the sea. Ulmo keeps his hand over them.',
      'Here Eärendil of Gondolin grows up with Elwing of Doriath. Their sons are Elrond and Elros.',
    ],
    later: [
      { from: GONDOLIN, text: 'Now those who got away from Gondolin have come too. Tuor will one day sail west with Idril, and no one is sure what became of them.' },
      { from: HAVENS, text: 'Ulmo lifted Elwing out of the waves and gave her the shape of a white bird. So she reached Eärendil’s ship, with the Silmaril on her breast.' },
    ],
  },
  {
    id: 'lindon',
    name: 'Lindon',
    tagline: 'what the sea left',
    ...at(1035, 700),
    glow: '#bfe4f4',
    heroes: [],
    since: SUNK,
    lore: [
      'Of all Beleriand only the green land under the Blue Mountains is left, and even that is torn in two by a new gulf. Belegost and Nogrod are in ruins.',
      'Many of the Elves are forgiven, and sail home. Others stay with Gil-galad. Here the Second Age begins.',
    ],
    later: [],
  },
  {
    id: 'tol-fuin',
    name: 'Tol Fuin',
    tagline: 'the top of Dorthonion',
    ...at(440, 395),
    glow: '#8fd0a0',
    heroes: [],
    since: SUNK,
    lore: ['The highest part of the pine-lands still stands above the water, far out at sea. No one lives there.'],
    later: [],
  },
  {
    id: 'himling',
    name: 'Himling',
    tagline: 'the top of Himring',
    ...at(858, 496),
    glow: '#f0a070',
    heroes: [],
    since: SUNK,
    lore: ['A small island with a ruin on it. It was Maedhros’s fortress once.'],
    later: [],
  },
  {
    id: 'tol-morwen',
    name: 'Tol Morwen',
    tagline: 'the stone of the unhappy',
    ...at(372, 905),
    glow: '#e0c26a',
    heroes: [],
    since: SUNK,
    lore: ['The grave of Túrin, and of his mother Morwen. It had been foretold that the sea would never cover it, and it did not.'],
    later: [],
  },
];
