/**
 * The great shelves of Rivendell: eight books of lore, each with a handful of
 * things worth knowing. Keep an entry short enough to read at a glance.
 */

export interface LoreEntry {
  id: string;
  title: string;
  body: string;
}

export interface LoreBook {
  id: string;
  /** What stands on the spine; keep it short. */
  spine: string;
  title: string;
  subtitle: string;
  /** The leather. */
  color: string;
  /** Height and thickness on the shelf, as parts of the tallest and the thickest. */
  tall: number;
  thick: number;
  entries: LoreEntry[];
}

export const LORE: LoreBook[] = [
  {
    id: 'rings',
    spine: 'The Rings',
    title: 'Of the Rings of Power',
    subtitle: 'Three, Seven, Nine and One',
    color: '#6f2a22',
    tall: 1,
    thick: 1,
    entries: [
      {
        id: 'three-rings',
        title: 'The Three were kept hidden',
        body: 'Celebrimbor made Narya, Nenya and Vilya without Sauron’s hand, so they stayed unstained. While he wore the One, the Elves dared not use them.',
      },
      {
        id: 'three-stones',
        title: 'Fire, water and air',
        body: 'Narya bears a ruby, Nenya a white stone of adamant and Vilya a sapphire. Vilya is the mightiest of them, and Elrond wears it here in this house.',
      },
      {
        id: 'narya',
        title: 'Gandalf had a ring all along',
        body: 'When the wizards came to the Grey Havens, Círdan the Shipwright gave Narya to Gandalf, to help him kindle hearts in a world grown cold.',
      },
      {
        id: 'seven',
        title: 'The Dwarves would not be tamed',
        body: 'The Seven could not turn Dwarves into wraiths. They only made them hungrier for gold. Dragons consumed four of the rings, and Sauron took back three.',
      },
      {
        id: 'nine',
        title: 'Nine for mortal Men',
        body: 'Those who wore the Nine became kings, sorcerers and warriors in their day. Then they faded, one by one, and were the Ringwraiths.',
      },
      {
        id: 'one',
        title: 'Only fire shows the words',
        body: 'The One looks like a plain gold band. When it is heated, the writing appears: Elvish letters, but the Black Speech of Mordor.',
      },
    ],
  },
  {
    id: 'wise',
    spine: 'The Wise',
    title: 'Of the Wise',
    subtitle: 'Wizards, lords and riddles',
    color: '#3d4a6b',
    tall: 0.88,
    thick: 0.86,
    entries: [
      {
        id: 'five',
        title: 'There were five wizards',
        body: 'Saruman, Gandalf and Radagast are known in the tales. Two more, clad in blue, went into the East, and no song in the West tells what became of them.',
      },
      {
        id: 'olorin',
        title: 'Gandalf’s first name was Olórin',
        body: 'Before he was an old man with a staff he was a Maia in Valinor, dwelling in the gardens of Lórien. From Nienna he learned pity and patience.',
      },
      {
        id: 'mairon',
        title: 'Sauron was once Mairon',
        body: 'The Dark Lord began as a Maia of Aulë the Smith, and his name meant “the Admirable”. Then Melkor drew him into the shadow.',
      },
      {
        id: 'galadriel',
        title: 'Galadriel is older than the Sun',
        body: 'She was born in Valinor while the Two Trees still shone. By the time the Sun first rose, she had already crossed the Grinding Ice.',
      },
      {
        id: 'elros',
        title: 'Elrond had a brother',
        body: 'Elros chose the life of Men and became the first king of Númenor. Aragorn is his descendant, more than six thousand years later, which makes Elrond a very distant uncle.',
      },
      {
        id: 'bombadil',
        title: 'Nobody can place Tom Bombadil',
        body: 'The Ring did not make him vanish, and he handed it back with a smile. Tolkien left him a riddle, and meant to.',
      },
    ],
  },
  {
    id: 'peoples',
    spine: 'The Peoples',
    title: 'Of the Free Peoples',
    subtitle: 'And some that were not free',
    color: '#4a5a34',
    tall: 0.95,
    thick: 1,
    entries: [
      {
        id: 'cuivienen',
        title: 'The Elves woke to starlight',
        body: 'There was neither Sun nor Moon when they opened their eyes beside the water of Cuiviénen. The first thing they saw was the stars, and they have loved them ever since.',
      },
      {
        id: 'aule',
        title: 'The Dwarves were made in secret',
        body: 'Aulë was too impatient to wait for the Elves, so he shaped seven fathers of the Dwarves himself. Ilúvatar let them live, but they had to sleep until the Elves had woken.',
      },
      {
        id: 'hobbit-kinds',
        title: 'Three kinds of hobbit',
        body: 'Harfoots were the smallest and the most common, Stoors were broad and fond of water, and Fallohides were tall and fair, with a taste for adventure.',
      },
      {
        id: 'holbytla',
        title: 'What Théoden called them',
        body: 'In Rohan they had an old word for halflings: holbytla, “hole-builder”. In the tale, that is where the word hobbit comes from.',
      },
      {
        id: 'ents',
        title: 'The Ents were taught to speak',
        body: 'It was the Elves who woke the tree-herds and gave them words. The Ents have since made a language of their own, in which nothing is worth saying quickly.',
      },
      {
        id: 'entwives',
        title: 'The Entwives are still missing',
        body: 'They loved gardens more than wild woods, and crossed the Great River to tend them. War burned the land, and the Ents have been looking for them ever since.',
      },
    ],
  },
  {
    id: 'treasures',
    spine: 'Heirlooms',
    title: 'Of Blades and Heirlooms',
    subtitle: 'What was forged, found and handed down',
    color: '#7a5a1f',
    tall: 0.82,
    thick: 0.9,
    entries: [
      {
        id: 'narsil',
        title: 'A Dwarf made Aragorn’s sword',
        body: 'Narsil was the work of Telchar of Nogrod. It broke beneath Elendil when he fell, and was forged anew here in Rivendell as Andúril, Flame of the West.',
      },
      {
        id: 'glamdring',
        title: 'Gandalf’s sword belonged to a king',
        body: 'Glamdring, the Foe-hammer, was carried by Turgon of Gondolin. Thousands of years later it lay in a trolls’ cave, and it was Elrond who read its runes.',
      },
      {
        id: 'sting',
        title: 'Sting is only a knife',
        body: 'For an Elf it was a long dagger. For Bilbo it was a sword. It came out of the same cave as Glamdring, and its blade shines blue when Orcs are near.',
      },
      {
        id: 'mithril',
        title: 'Bilbo’s coat outvalued the Shire',
        body: 'Gandalf reckoned the little mithril coat was worth more than the whole Shire and everything in it. Bilbo had once lent it to a museum.',
      },
      {
        id: 'palantiri',
        title: 'Seven stones came over the sea',
        body: 'Elendil saved seven palantíri from the drowning of Númenor. The stones do not lie, but a strong will can choose what they show, as Denethor learned too late.',
      },
      {
        id: 'arkenstone',
        title: 'The Arkenstone went back',
        body: 'The Heart of the Mountain, which Thorin wanted above all else, was laid upon his breast when he was buried deep beneath Erebor.',
      },
    ],
  },
  {
    id: 'tongues',
    spine: 'Tongues',
    title: 'Of Tongues and Letters',
    subtitle: 'With a few words to use',
    color: '#2d5a58',
    tall: 0.92,
    thick: 0.8,
    entries: [
      {
        id: 'mae-govannen',
        title: 'Mae govannen',
        body: '“Well met”, in Sindarin. Glorfindel calls it out to Aragorn on the road to Rivendell, and it is the first thing this app says to you.',
      },
      {
        id: 'elen-sila',
        title: 'Elen síla lúmenn’ omentielvo',
        body: '“A star shines on the hour of our meeting.” Frodo says it to Gildor in the woods of the Shire, in Quenya, and the Elves are delighted.',
      },
      {
        id: 'mellon',
        title: 'Mellon',
        body: '“Friend”. The doors of Moria asked for nothing more than that, and it took a wizard most of an evening to notice.',
      },
      {
        id: 'finnish',
        title: 'The languages came first',
        body: 'Tolkien drew Quenya from his love of Finnish and Sindarin from his love of Welsh. He wrote that the stories were made to give the languages a world.',
      },
      {
        id: 'inner-names',
        title: 'Gimli is not his real name',
        body: 'Every Dwarf has a true name in the secret tongue of his people. They tell it to no one of another race, and do not even carve it on their tombs.',
      },
      {
        id: 'banazir',
        title: 'Sam was really Banazîr',
        body: 'Tolkien claimed only to have translated an old book, English names and all. In their own speech Sam was Banazîr Galbasi, and Merry was Kalimac Brandagamba.',
      },
    ],
  },
  {
    id: 'beasts',
    spine: 'Beasts',
    title: 'Of Beasts and Monsters',
    subtitle: 'From the eyries to the deep places',
    color: '#4a2d3f',
    tall: 0.86,
    thick: 0.94,
    entries: [
      {
        id: 'ancalagon',
        title: 'Smaug was not the greatest',
        body: 'Ancalagon the Black was the greatest of the winged dragons. When Eärendil cast him from the sky, his fall broke the towers of Thangorodrim.',
      },
      {
        id: 'glaurung',
        title: 'The first dragon had no wings',
        body: 'Glaurung, father of dragons, went on four legs and breathed fire. Worse than the fire were his eyes and his words, as Túrin and Nienor found out.',
      },
      {
        id: 'huan',
        title: 'A hound who spoke three times',
        body: 'Huan of Valinor was allowed to speak with words only three times before his death. He spent them all on Beren and Lúthien.',
      },
      {
        id: 'balrogs',
        title: 'Balrogs were spirits like Gandalf',
        body: 'They too were Maiar, but had followed Melkor. That is why the fight on the bridge in Moria was more even than it looked.',
      },
      {
        id: 'shelob',
        title: 'Shelob served nobody',
        body: 'She was a child of Ungoliant, the great spider who drank the light of the Two Trees. She lived near Mordor long before Sauron, and he let her stay.',
      },
      {
        id: 'shadowfax',
        title: 'Horses that carry only kings',
        body: 'The Mearas of Rohan would bear no one but the king and his sons. Shadowfax, the chief of them, made an exception for Gandalf.',
      },
    ],
  },
  {
    id: 'trees',
    spine: 'Trees & Stars',
    title: 'Of Trees and Stars',
    subtitle: 'What grows, and what shines',
    color: '#2f4f33',
    tall: 1,
    thick: 0.88,
    entries: [
      {
        id: 'two-trees',
        title: 'The Sun is a fruit',
        body: 'When the Two Trees were dying, silver Telperion bore one last flower and golden Laurelin one last fruit. They became the Moon and the Sun.',
      },
      {
        id: 'earendil',
        title: 'A Silmaril sails the sky',
        body: 'Eärendil crosses the heavens in his ship with the jewel on his brow. We call him the morning star. Galadriel caught his light in Frodo’s phial.',
      },
      {
        id: 'silmarils',
        title: 'Sky, earth and sea',
        body: 'Of the three Silmarils, one is a star. Maedhros threw himself into a fiery chasm with the second, and Maglor cast the third into the sea.',
      },
      {
        id: 'white-tree',
        title: 'The White Tree has a long line',
        body: 'It goes back to Nimloth of Númenor, and through it to a tree made in the likeness of Telperion. Isildur stole the fruit that saved the line.',
      },
      {
        id: 'mallorn',
        title: 'A golden tree in the Shire',
        body: 'Galadriel gave Sam a single seed from Lothlórien. He planted it where the Party Tree had been cut down, and a mallorn grew there.',
      },
      {
        id: 'athelas',
        title: 'The weed that heals',
        body: 'People in Gondor called it kingsfoil and thought it only smelled pleasant. In the hands of the true king, athelas could call people back from the Black Breath.',
      },
    ],
  },
  {
    id: 'halls',
    spine: 'Realms',
    title: 'Of Halls and Realms',
    subtitle: 'Those that stand, and those that fell',
    color: '#5a4632',
    tall: 0.9,
    thick: 1,
    entries: [
      {
        id: 'imladris',
        title: 'You are standing in Imladris',
        body: 'That is the Elvish name for Rivendell. Elrond founded it in the Second Age as a refuge from Sauron’s war, in a hidden valley west of the Misty Mountains.',
      },
      {
        id: 'moria',
        title: 'Moria was not its name',
        body: 'The Dwarves called it Khazad-dûm, their greatest city. It became Moria, the Black Chasm, when they had dug too deep for mithril and woken a Balrog.',
      },
      {
        id: 'two-towers',
        title: 'The towers of Sun and Moon',
        body: 'Minas Tirith was first called Minas Anor, Tower of the Sun. Its twin across the river was Minas Ithil, Tower of the Moon, until the Ringwraiths took it.',
      },
      {
        id: 'orthanc',
        title: 'Orthanc means two things',
        body: 'In Elvish it is “Mount Fang”. In the old speech of Rohan it is “the cunning mind”. Both suited Saruman very well.',
      },
      {
        id: 'numenor',
        title: 'An island shaped like a star',
        body: 'Númenor was a gift to the Men who had stood against Morgoth. Its last king sailed to win immortality by force, and the sea took the whole island.',
      },
      {
        id: 'gondolin',
        title: 'A city nobody could find',
        body: 'Gondolin lay hidden in a ring of mountains for hundreds of years. In the end it was betrayed from within, by Maeglin, the king’s own nephew.',
      },
    ],
  },
];

export const LORE_COUNT = LORE.reduce((sum, book) => sum + book.entries.length, 0);
