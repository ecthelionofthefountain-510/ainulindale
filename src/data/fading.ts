/**
 * Middle-earth in the Third Age, before the War of the Ring: three thousand years in
 * which the Ring lay hidden, and kingdoms wore away. The dates are those of the Tale of
 * Years. The chart is the one of the Second Age; coords are fractions of it.
 */
import { RINGS } from '@/data/rings';
import type { MapPlace, Moment } from '@/data/timed-map';

/** The moments by name, for what is to be seen on the map. */
export const LOST = 0;
export const SPLIT = 1;
export const WIZARDS = 2;
export const ANGMAR = 3;
export const SHIRE = 4;
export const NORTH = 5;
export const BALROG = 6;
export const MORGUL = 7;
export const FOUND = 8;
export const EORL = 9;
export const SMAUG = 10;
export const BURGLAR = 11;
export const RETURN = 12;
export const PARTY = 13;

/** How far the darkness has come from Mordor, over the forest and out of Angmar, 0..1;
 *  `look` is the part of the chart it happens in. */
export const FADING_MOMENTS: (Moment & { mordor: number; wood: number; north: number; look: number })[] = [
  {
    when: 'T.A. 2',
    title: 'The Ring is lost',
    text: 'Isildur rides north with the Ring, and Orcs fall on him by the Gladden Fields. In the river it slips from his finger. He is shot, and it sinks into the mud.',
    mordor: 0,
    wood: 0,
    north: 0,
    look: 0.59,
  },
  {
    when: 'T.A. 861',
    title: 'Arnor is divided',
    text: 'The king’s three sons cannot agree, and share the kingdom between them: Arthedain, Cardolan and Rhudaur. Soon they quarrel about Weathertop.',
    mordor: 0,
    wood: 0,
    north: 0,
    look: 0.41,
  },
  {
    when: 'c. T.A. 1000–1100',
    title: 'The wizards',
    text: 'Five old men come over the sea, sent by the Valar. At the same time a shadow falls on Greenwood. Something has moved into the hill of Dol Guldur.',
    mordor: 0,
    wood: 0.6,
    north: 0,
    look: 0.52,
  },
  {
    when: 'T.A. 1300–1409',
    title: 'The Witch-king',
    text: 'A nameless lord raises the realm of Angmar in the far north, to destroy what is left of Arnor. Rhudaur joins him. Weathertop burns and Cardolan is laid waste.',
    mordor: 0,
    wood: 0.7,
    north: 0.75,
    look: 0.45,
  },
  {
    when: 'T.A. 1601–1636',
    title: 'The Shire',
    text: 'Two brothers, Marcho and Blanco, lead the hobbits over the Brandywine to good, empty land. Then comes the Great Plague. Many die, but the Shire lives on.',
    mordor: 0,
    wood: 0.7,
    north: 0.5,
    look: 0.35,
  },
  {
    when: 'T.A. 1974–1975',
    title: 'Fornost falls',
    text: 'Angmar takes the last city, and the last king drowns in the ice. A fleet from Gondor comes too late to save him. But it ends Angmar, and the Witch-king flees.',
    mordor: 0,
    wood: 0.7,
    north: 0.65,
    look: 0.4,
  },
  {
    when: 'T.A. 1980–1999',
    title: 'Durin’s Bane',
    text: 'The Dwarves dig too deep after mithril, and wake a Balrog that has hidden there since Morgoth fell. Khazad-dûm is left empty. Some go on to Erebor.',
    mordor: 0.15,
    wood: 0.7,
    north: 0,
    look: 0.63,
  },
  {
    when: 'T.A. 2002–2050',
    title: 'No more kings',
    text: 'The Nine take Minas Ithil, and it becomes Minas Morgul. Gondor’s king rides there to fight their lord, and is never seen again. Now the Stewards rule.',
    mordor: 0.35,
    wood: 0.7,
    north: 0,
    look: 0.8,
  },
  {
    when: 'T.A. 2463',
    title: 'A birthday present',
    text: 'The Wise form a White Council against Dol Guldur. The same year Déagol finds a ring in the river. Sméagol strangles him for it, and hides under the mountains.',
    mordor: 0.35,
    wood: 0.85,
    north: 0,
    look: 0.58,
  },
  {
    when: 'T.A. 2510',
    title: 'The ride of Eorl',
    text: 'Gondor is about to lose a great battle when horsemen come riding from the north. In thanks they are given the land of Calenardhon. They call it the Mark.',
    mordor: 0.35,
    wood: 0.85,
    north: 0,
    look: 0.62,
  },
  {
    when: 'T.A. 2770',
    title: 'The dragon',
    text: 'Smaug has heard of the gold in Erebor. He burns the town of Dale, kills every Dwarf he finds and lies down on the hoard. Thrór and his family get away.',
    mordor: 0.35,
    wood: 0.9,
    north: 0,
    look: 0.74,
  },
  {
    when: 'T.A. 2941',
    title: 'The burglar',
    text: 'Gandalf sends Bilbo Baggins with thirteen Dwarves to Erebor. Smaug dies, and the White Council drives Sauron from Dol Guldur. And Bilbo has found a ring.',
    mordor: 0.4,
    wood: 0.25,
    north: 0,
    look: 0.68,
  },
  {
    when: 'T.A. 2951',
    title: 'The Eye opens',
    text: 'Sauron had only been waiting to go home. Now he shows himself in Mordor, and builds Barad-dûr again. He knows of no ring in the Shire. Not yet.',
    mordor: 0.75,
    wood: 0.5,
    north: 0,
    look: 0.88,
  },
  {
    when: 'T.A. 3001–3018',
    title: 'A long-expected party',
    text: 'Bilbo turns 111, puts on the ring and is gone. Frodo gets it. Gandalf searches for seventeen years before he is sure what it is. By then the Nine are riding.',
    mordor: 0.9,
    wood: 0.6,
    north: 0,
    look: 0.38,
  },
];

const at = (x: number, y: number) => ({ x: x / RINGS.w, y: y / RINGS.h });

export const FADING_PLACES: (MapPlace & { /** The last moment it is there. */ until?: number })[] = [
  {
    id: 'havens',
    name: 'Grey Havens',
    tagline: 'where the ships go west',
    ...at(345, 385),
    glow: '#bfe4f4',
    lore: [
      'Gil-galad is dead and Lindon is growing empty. Every year a few more Elves come down to the harbour, and do not turn back.',
      'Círdan the Shipwright builds for them. He is one of the oldest Elves in Middle-earth, and he has promised to stay until the last ship.',
    ],
    later: [
      { from: WIZARDS, text: 'Círdan sees who the wizards really are, and keeps it to himself. To the one who seems smallest, Gandalf, he gives Narya, the ring of fire, for the cold years to come.' },
      { from: NORTH, text: 'Gondor’s fleet is so big that the harbours cannot hold it. To those who live here it is a whole army. To Gondor it is a small one.' },
      { from: BALROG, text: 'The sons of the last king survived. Círdan helped them, and now they live in secret as rangers, with Elrond as their friend.' },
      { from: RETURN, text: 'The ships leave more often now.' },
    ],
  },
  {
    id: 'fornost',
    name: 'Fornost',
    tagline: 'the last city of Arnor',
    ...at(625, 318),
    glow: '#dfe8ff',
    lore: [
      'The fortress of the kings in the North Downs. Elendil built his own city by Lake Evendim, but there are too few people left to fill it, and the court has moved here.',
      'The North-kingdom never got over the Gladden Fields. Isildur and three of his sons fell there, and the youngest was still a child in Rivendell.',
    ],
    later: [
      { from: SPLIT, text: 'Fornost is now the capital of Arthedain only. In the two other kingdoms the royal line soon dies out.' },
      { from: ANGMAR, text: 'King Arveleg fell at Weathertop. His young son holds the city and the downs, with help from Círdan’s Elves.' },
      { from: SHIRE, text: 'The king gave the hobbits their land. All he asked was that they mend the roads and bridges, help his messengers, and call him their lord.' },
      { from: NORTH, text: 'King Arvedui fled north, to the Snowmen of Forochel. A ship came for him, but the ice crushed it. Two seeing-stones went down with him.' },
      { from: BALROG, text: 'No one lives here. Grass grows over the walls, and people in Bree call the place Deadmen’s Dike, and keep away.' },
    ],
  },
  {
    id: 'weathertop',
    name: 'Weathertop',
    tagline: 'the tower of Amon Sûl',
    ...at(715, 440),
    glow: '#ffd9a0',
    since: SPLIT,
    until: SHIRE,
    lore: [
      'A tall watchtower on a bare hill. Elendil stood here once and looked for Gil-galad coming out of the west.',
      'In the tower is the best of the North’s three seeing-stones. All three kingdoms want it.',
    ],
    later: [
      { from: ANGMAR, text: 'The tower is burned and broken. The stone was carried off to Fornost in time.' },
      { from: SHIRE, text: 'Only a ring of stones is left on the hill. One day a hobbit will be wounded there.' },
    ],
  },
  {
    id: 'angmar',
    name: 'Carn Dûm',
    tagline: 'the fortress of Angmar',
    ...at(905, 190),
    glow: '#c9a8ff',
    since: ANGMAR,
    until: NORTH,
    lore: [
      'The Witch-king rules here over Orcs and wild hillmen. No one in the North knows who he is.',
      'He is the lord of the Nine, and serves Sauron. Gondor is still strong, but Arnor is weak and divided, so that is where he begins.',
    ],
    later: [
      { from: SHIRE, text: 'He has sent evil spirits into the old burial mounds of Cardolan. They are still there when Frodo comes by.' },
      { from: NORTH, text: 'His army is wiped out. Eärnur of Gondor wanted to go after him, but the Elf-lord Glorfindel held him back: that one will fall far in the future, and not by the hand of man.' },
    ],
  },
  {
    id: 'shire',
    name: 'The Shire',
    tagline: 'the land of the hobbits',
    ...at(495, 455),
    glow: '#9fe08a',
    since: SHIRE,
    lore: [
      'Good farmland that the kings of Arnor once owned, and then forgot. The hobbits came here from Bree, and began to count their years from the day they crossed the bridge.',
      'They are a people that few have heard of, and they like it that way.',
    ],
    later: [
      { from: NORTH, text: 'The hobbits say that they sent some archers to help the king at Fornost. None of them came back, and no one else has written it down.' },
      { from: BALROG, text: 'There is no king any more, so they choose a Thain to stand in for him until he returns.' },
      { from: EORL, text: 'They don’t know it, but rangers guard their borders night and day.' },
      { from: SMAUG, text: 'Not long ago Bandobras Took drove off a band of Orcs at Greenfields. Then came the Long Winter, and Gandalf helped them through it. He has liked hobbits ever since.' },
      { from: BURGLAR, text: 'Bilbo comes home in the middle of an auction of his own things. The ring is in his pocket.' },
      { from: RETURN, text: 'Bilbo tells of his adventures to anyone who will listen. He doesn’t seem to grow older.' },
      { from: PARTY, text: 'Gandalf made Bilbo leave the ring behind. No one before him had ever given it up of his own will. In the spring of 3018 Gandalf throws it in the fire at Bag End, and reads what is written on it.' },
    ],
  },
  {
    id: 'rivendell',
    name: 'Rivendell',
    tagline: 'the house of Elrond',
    ...at(858, 352),
    glow: '#8fdcc9',
    nameAbove: true,
    lore: [
      'Isildur’s squire got away from the Gladden Fields, and brought the pieces of Narsil here. Elrond said that the sword would not be forged again until the Ring was found.',
      'Elrond wears Vilya now, the strongest of the Three. No one speaks of it openly.',
    ],
    later: [
      { from: SPLIT, text: 'Elrond has married Celebrían, Galadriel’s daughter. They have two sons and a daughter, Arwen.' },
      { from: ANGMAR, text: 'The valley is under siege for a time, but holds out. Help comes over the mountains from Lórien.' },
      { from: BALROG, text: 'The heirs of the kings grow up here, one after another. The broken sword is kept for them.' },
      { from: EORL, text: 'Celebrían was taken by Orcs in the mountains. Her sons rescued her, but she found no joy in Middle-earth after that, and has sailed.' },
      { from: BURGLAR, text: 'Bilbo and the Dwarves rest here on the way, and Elrond reads the moon-letters on their map. A boy of ten lives in the house. They call him Estel.' },
      { from: RETURN, text: 'Estel is twenty, and is told his real name: Aragorn, Isildur’s heir. The day after he meets Arwen among the birches.' },
      { from: PARTY, text: 'Bilbo has moved in. He writes his book, and sleeps a good deal.' },
    ],
  },
  {
    id: 'gladden',
    name: 'Gladden Fields',
    tagline: 'where the Ring lies',
    ...at(1003, 425),
    glow: '#ffe08a',
    until: FOUND,
    lore: [
      'Marshes full of yellow irises, where the river Gladden runs out into Anduin.',
      'The Ring makes its bearer unseen, but it can also slip off. That was how it betrayed Isildur.',
    ],
    later: [
      { from: SPLIT, text: 'The Ring lies on the river bed. Hardly anyone remembers it, and those who do think it was washed out to sea.' },
      { from: WIZARDS, text: 'Small people live along the river, in holes and in boats. They are hobbits, though no one has yet heard the word.' },
      { from: FOUND, text: 'It was Sméagol’s birthday, and he thought that the ring ought to be his. His family drove him out. He followed a stream up into the dark, where he lives on fish and calls the ring his precious.' },
    ],
  },
  {
    id: 'moria',
    name: 'Moria',
    tagline: 'Khazad-dûm, the halls of Durin',
    ...at(893, 482),
    glow: '#ffb25a',
    lore: [
      'The doors were shut in Sauron’s time, and Durin’s folk have kept much to themselves since then. They are still rich, and still digging.',
      'Mithril has almost run out near the surface. So they follow the vein north and down, under Caradhras.',
    ],
    later: [
      { from: BALROG, text: 'The Balrog killed King Durin VI, and his son the year after. The Dwarves who lived fled. From now on the place is called Moria, the black pit.' },
      { from: FOUND, text: 'Orcs are moving in. They worship what lives down there, or are too afraid not to obey.' },
      { from: SMAUG, text: 'Thrór will come here alone, and be killed by the Orc Azog. His people take revenge in a battle outside the east gate. They win, but no one dares to go in.' },
      { from: RETURN, text: 'In some years Balin will lead a party here from Erebor, to take the halls back. At first they send good news. Then they send none.' },
      { from: PARTY, text: 'No one has heard from Balin for over twenty years.' },
    ],
  },
  {
    id: 'lorien',
    name: 'Lothlórien',
    tagline: 'the Golden Wood',
    ...at(985, 575),
    glow: '#f4e08a',
    lore: [
      'Amdír fell in the war against Sauron, and his son Amroth is king here. Galadriel comes and goes. She planted the golden trees, from seeds that Gil-galad had from Númenor.',
    ],
    later: [
      { from: BALROG, text: 'Many flee from the terror in Moria. Among them is Nimrodel, whom Amroth loves. Both are lost on the way to the sea. Now Galadriel and Celeborn take care of the wood.' },
      { from: FOUND, text: 'Galadriel called the White Council together. She wanted Gandalf to lead it, but he said no, and it went to Saruman.' },
      { from: EORL, text: 'A mist came out of the wood when Eorl rode by, and hid his host from Dol Guldur.' },
      { from: BURGLAR, text: 'Saruman has held the Council back for ninety years. He hoped that the Ring would show itself if Sauron was left alone.' },
      { from: PARTY, text: 'Nenya keeps time and decay out of the wood. If the One is ever destroyed, that too will end.' },
    ],
  },
  {
    id: 'greenwood',
    name: 'Thranduil’s halls',
    tagline: 'the Elves of the great forest',
    ...at(1130, 320),
    glow: '#9fe08a',
    lore: [
      'Thranduil came back from Mordor with a third of his father’s army. He rules the north of Greenwood the Great, and wants to be left in peace.',
    ],
    later: [
      { from: WIZARDS, text: 'The forest is getting dark, and huge spiders creep in under the trees. Men begin to call it Mirkwood. Thranduil moves north and digs his halls in under the earth.' },
      { from: BALROG, text: 'Dwarves have come to the Lonely Mountain. The Elves trade with them, without quite trusting them.' },
      { from: SMAUG, text: 'They saw the smoke over Dale from the edge of the forest.' },
      { from: BURGLAR, text: 'Thranduil locked up thirteen Dwarves, and they got out in empty barrels. Then he fought side by side with them against the Orcs.' },
      { from: PARTY, text: 'Aragorn has caught Gollum and left him here. The Elves are kind, and let him climb a tree now and then. One night he doesn’t come down.' },
    ],
  },
  {
    id: 'dol-guldur',
    name: 'Dol Guldur',
    tagline: 'the hill of sorcery',
    ...at(1145, 512),
    glow: '#e07a5a',
    since: WIZARDS,
    lore: [
      'A bare hill in the south of the forest, where Oropher once had his home. Whoever lives there now is called the Necromancer.',
      'The Wise think that it is one of the Nine. It is worse than that.',
    ],
    later: [
      { from: FOUND, text: 'Gandalf went in alone to find out who it was, and the Necromancer slipped away to the east. For four hundred years there was peace. Now he is back, and stronger.' },
      { from: SMAUG, text: 'Gandalf will soon get in again. In a pit he finds a dying Dwarf, Thráin, who gives him a map and a key. And he learns the truth: it is Sauron, and he is looking for the Ring.' },
      { from: BURGLAR, text: 'The White Council attacked at last, and Sauron gave way almost at once. He had his plans ready.' },
      { from: RETURN, text: 'Three of the Nine have moved in. The forest will not be clean for a long time.' },
    ],
  },
  {
    id: 'erebor',
    name: 'Erebor',
    tagline: 'the Lonely Mountain',
    ...at(1386, 245),
    glow: '#ffcf70',
    since: BALROG,
    lore: [
      'Thráin I founded a kingdom under the mountain. Deep inside it he found a white jewel that shone by itself: the Arkenstone.',
      'After some generations in the Grey Mountains the royal family came back here, when dragons had chased them out. With the town of Dale outside the gate, it became the richest place in the North.',
    ],
    later: [
      { from: SMAUG, text: 'Thrór and his son Thráin got out through a secret door. Young Thorin was outside by chance. They are beggars now, and will work as smiths in other people’s villages.' },
      { from: BURGLAR, text: 'Bard of Esgaroth shot the dragon. Then five armies fought over the mountain, and Thorin died. Dáin is king, and Dale is being built up again.' },
      { from: PARTY, text: 'A messenger from Mordor has come to the gate. He offers rings, and asks about hobbits. Dáin gives him no answer, but sends Glóin and his son Gimli to ask Elrond.' },
    ],
  },
  {
    id: 'isengard',
    name: 'Isengard',
    tagline: 'Saruman’s tower',
    ...at(880, 690),
    glow: '#e8eef6',
    since: SMAUG,
    lore: [
      'Gondor built the tower of Orthanc in its great days, and then left it empty. Saruman asked if he could have the key, and the Steward was glad to give it to him.',
      'He wanted the tower because one of the seeing-stones was forgotten inside it. He told no one about that.',
    ],
    later: [
      { from: BURGLAR, text: 'Saruman says that the Ring rolled down Anduin to the sea long ago. He has people searching for it by the Gladden Fields.' },
      { from: RETURN, text: 'He has begun to call Isengard his own, and to fortify it. He has also sent spies to the Shire, for he wonders why Gandalf goes there so often.' },
      { from: PARTY, text: 'He looked into the stone, and Sauron looked back. When Gandalf comes to ask for advice, he is locked up on top of the tower.' },
    ],
  },
  {
    id: 'edoras',
    name: 'Edoras',
    tagline: 'the Riders of Rohan',
    ...at(1000, 790),
    glow: '#a9e08a',
    since: EORL,
    lore: [
      'Eorl the Young was king of a people far up by Anduin. He swore friendship with the Steward Cirion, and his people moved south with all their horses.',
      'His son Brego built the golden hall, Meduseld.',
    ],
    later: [
      { from: SMAUG, text: 'The Mark was overrun only twelve years ago. King Helm froze to death in the gorge that bears his name, but his nephew took the land back.' },
      { from: RETURN, text: 'Aragorn will ride here for some years, under another name.' },
      { from: PARTY, text: 'King Théoden has become old before his time. His counsellor Gríma whispers in his ear, and it is Saruman who pays him.' },
    ],
  },
  {
    id: 'minas-tirith',
    name: 'Minas Tirith',
    tagline: 'the city of Gondor',
    ...at(1238, 800),
    glow: '#f0dd9a',
    lore: [
      'It is called Minas Anor at first. The capital is Osgiliath on the river, and Gondor guards the borders of Mordor.',
      'For a thousand years Gondor grows greater and greater. Then it begins to fall apart, a little at a time.',
    ],
    later: [
      { from: SHIRE, text: 'Osgiliath was burned in a civil war, and the plague killed the king and all his children. The court has moved here. No one watches Mordor any more.' },
      { from: MORGUL, text: 'Now it is the tower of guard, Minas Tirith. The Steward Mardil rules until the king comes back. Everyone in his family will swear the same thing, for nearly a thousand years.' },
      { from: EORL, text: 'The Steward Cirion gave away a whole province, and got the best ally Gondor has ever had.' },
      { from: RETURN, text: 'The White Tree is dead, and no seedling can be found. They let it stand. A man who calls himself Thorongil will come and serve here, and burn the pirates’ fleet. It is Aragorn.' },
      { from: PARTY, text: 'In the archives Gandalf finds what Isildur wrote about the Ring. Denethor is Steward, a hard, clever man with two sons.' },
    ],
  },
  {
    id: 'minas-ithil',
    name: 'Minas Ithil',
    tagline: 'the tower of the Moon',
    ...at(1388, 800),
    glow: '#dfeaff',
    nameAbove: true,
    until: BALROG,
    lore: [
      'Isildur’s own city, white as moonlight, just below the mountains of Mordor. From here Gondor keeps watch so that nothing evil gets back in.',
    ],
    later: [
      { from: SHIRE, text: 'After the plague there are not enough people for the forts along the border. They stand empty.' },
      { from: BALROG, text: 'The Witch-king has come back from the north, and gathers the other eight in Mordor. No one in the city knows it yet.' },
    ],
  },
  {
    id: 'minas-morgul',
    name: 'Minas Morgul',
    tagline: 'the tower of black sorcery',
    ...at(1388, 800),
    glow: '#9affc8',
    nameAbove: true,
    since: MORGUL,
    lore: [
      'The Nine laid siege to Minas Ithil for two years. It still shines at night, but like something rotten.',
      'They got a seeing-stone here. It will find its way to Sauron.',
    ],
    later: [
      { from: MORGUL, text: 'The Witch-king mocked Eärnur because he had once been carried away by his horse at Fornost. Mardil stopped him the first time. Not the second.' },
      { from: RETURN, text: 'Ithilien, the garden of Gondor, lies just outside. The last people there are leaving it.' },
      { from: PARTY, text: 'In the summer of 3018 the gate opens, and nine riders in black come out. They ask for a land called Shire, and someone called Baggins.' },
    ],
  },
  {
    id: 'mordor',
    name: 'Mordor',
    tagline: 'the empty land',
    ...at(1545, 800),
    glow: '#ff6a3a',
    lore: [
      'Barad-dûr has been torn down. But the foundations are still there, for they were made with the Ring, and it was never destroyed.',
    ],
    later: [
      { from: SHIRE, text: 'Gondor’s guards have gone home. The passes lie open.' },
      { from: BALROG, text: 'The Nine are here, and make the land ready for their lord. They have a lot of time.' },
      { from: BURGLAR, text: 'Sauron has come home in secret. Everyone believes that he was beaten.' },
      { from: RETURN, text: 'The tower is rising again on its old foundations, and the Mountain of Fire has begun to burn.' },
      { from: PARTY, text: 'Gollum came too close to the border and was caught. They tortured him, and got two words out of him.' },
    ],
  },
];
