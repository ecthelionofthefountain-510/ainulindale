/**
 * Trials of Mordor — the quiz bank, in tiers that darken as you descend. Each
 * question has four answers and the index of the true one (as written;
 * `dealTrials` shuffles them for play). The gate's six are Arda's own; the tiers
 * below it came from the "Tales of the First Age" game.
 */

export interface Trial {
  id: string;
  question: string;
  options: [string, string, string, string];
  answer: number;
}

const GATE: Trial[] = [
  {
    id: 'three-rings',
    question: 'Who forged the Three Elven Rings in secret?',
    options: ['Fëanor', 'Celebrimbor', 'Sauron', 'Aulë'],
    answer: 1,
  },
  {
    id: 'first-dark-lord',
    question: 'Who was the first Dark Lord, master to Sauron?',
    options: ['Saruman', 'Morgoth', 'Glaurung', 'Angmar'],
    answer: 1,
  },
  {
    id: 'ring-unmade',
    question: 'In whose fires was the One Ring unmade?',
    options: ['Angband', 'Orodruin', 'Utumno', 'Thangorodrim'],
    answer: 1,
  },
  {
    id: 'aragorn-king',
    question: 'By what name did Aragorn rule as king?',
    options: ['Elendil', 'Elessar', 'Isildur', 'Eärnur'],
    answer: 1,
  },
  {
    id: 'shelob',
    question: 'What manner of creature was Shelob?',
    options: ['A dragon', 'A great spider', 'A Balrog', 'A werewolf'],
    answer: 1,
  },
  {
    id: 'ringbearer',
    question: 'Who bore the One Ring to Mount Doom?',
    options: ['Bilbo', 'Frodo', 'Boromir', 'Gollum'],
    answer: 1,
  },
];

const EASY: Trial[] = [
  {
    id: 'easy-1',
    question: 'What is the name of the continent where most of the First Age stories take place?',
    options: ['Aman', 'Beleriand', 'Middle-earth', 'Numenor'],
    answer: 1,
  },
  {
    id: 'easy-2',
    question: 'Who was the greatest Elven smith and creator of the Silmarils?',
    options: ['Fëanor', 'Finwë', 'Maedhros', 'Celebrimbor'],
    answer: 0,
  },
  {
    id: 'easy-3',
    question: 'Which character is known for slaying Morgoth\'s first great dragon, Glaurung?',
    options: ['Húrin', 'Túrin', 'Fingolfin', 'Ecthelion'],
    answer: 1,
  },
  {
    id: 'easy-4',
    question: 'Which of these characters is a Maia?',
    options: ['Melian', 'Finrod', 'Thingol', 'Glorfindel'],
    answer: 0,
  },
  {
    id: 'easy-5',
    question: 'What was the name of the hidden Elven city built by Turgon?',
    options: ['Doriath', 'Nargothrond', 'Gondolin', 'Menegroth'],
    answer: 2,
  },
  {
    id: 'easy-6',
    question: 'Who fell in love with Lúthien?',
    options: ['Fëanor', 'Túrin', 'Beren', 'Maeglin'],
    answer: 2,
  },
  {
    id: 'easy-7',
    question: 'Which sea lies between Aman and Middle-earth?',
    options: ['Sea of Rhûn', 'Bay of Balar', 'Belegaer', 'Helcaraxë'],
    answer: 2,
  },
  {
    id: 'easy-8',
    question: 'Which race was created by Aulë?',
    options: ['Elves', 'Men', 'Dwarves', 'Ents'],
    answer: 2,
  },
  {
    id: 'easy-9',
    question: 'Who was the High King of the Noldor when they first returned to Middle-earth?',
    options: ['Fëanor', 'Finarfin', 'Fingolfin', 'Finwë'],
    answer: 2,
  },
  {
    id: 'easy-10',
    question: 'What was the name of the great enemy and dark lord of the First Age?',
    options: ['Sauron', 'Morgoth', 'Ungoliant', 'Gothmog'],
    answer: 1,
  },
];

const MEDIUM: Trial[] = [
  {
    id: 'medium-1',
    question: 'What is the name of the sword that Túrin reforges from Anglachel?',
    options: ['Gurthang', 'Andúril', 'Narsil', 'Orcrist'],
    answer: 0,
  },
  {
    id: 'medium-2',
    question: 'Which Elven realm did Finrod Felagund rule?',
    options: ['Gondolin', 'Nargothrond', 'Doriath', 'Hithlum'],
    answer: 1,
  },
  {
    id: 'medium-3',
    question: 'Who was known as the Lord of Waters among the Valar?',
    options: ['Ulmo', 'Oromë', 'Mandos', 'Aulë'],
    answer: 0,
  },
  {
    id: 'medium-4',
    question: 'Which of the Silmarils was recovered by Beren and Lúthien?',
    options: ['The one in Morgoth\'s crown', 'The one taken by Fëanor', 'The one in Valinor', 'None'],
    answer: 0,
  },
  {
    id: 'medium-5',
    question: 'Who built Gondolin?',
    options: ['Fëanor', 'Turgon', 'Fingolfin', 'Thingol'],
    answer: 1,
  },
  {
    id: 'medium-6',
    question: 'Which creatures of Gothmog\'s guard did Húrin hew down in his last stand at the Nirnaeth Arnoediad?',
    options: ['Trolls', 'Dragons', 'Balrogs', 'Wargs'],
    answer: 0,
  },
  {
    id: 'medium-7',
    question: 'Who forged the Silmarils?',
    options: ['Celebrimbor', 'Fëanor', 'Maeglin', 'Aulë'],
    answer: 1,
  },
  {
    id: 'medium-8',
    question: 'What is the name of the mountain range separating Beleriand from the lands to the north?',
    options: ['Ered Luin', 'Ered Gorgoroth', 'Ered Engrin', 'Ered Wethrin'],
    answer: 2,
  },
  {
    id: 'medium-9',
    question: 'Which Maia was sent to corrupt the Elves and Men as Morgoth\'s servant?',
    options: ['Sauron', 'Gothmog', 'Eönwë', 'Melian'],
    answer: 0,
  },
  {
    id: 'medium-10',
    question: 'What was the name of Lúthien’s hound companion?',
    options: ['Huan', 'Carcharoth', 'Draugluin', 'Gurth'],
    answer: 0,
  },
];

const HARD: Trial[] = [
  {
    id: 'hard-1',
    question: 'What was the name of the sword Túrin used to slay Glaurung?',
    options: ['Anglachel', 'Gurthang', 'Narsil', 'Orcrist'],
    answer: 1,
  },
  {
    id: 'hard-2',
    question: 'Who was the eldest of the Sons of Fëanor?',
    options: ['Celegorm', 'Maedhros', 'Maglor', 'Caranthir'],
    answer: 1,
  },
  {
    id: 'hard-3',
    question: 'Which fortress did Finrod Felagund build on the isle of Tol Sirion?',
    options: ['Minas Tirith', 'Barad-dûr', 'Gondolin', 'Nargothrond'],
    answer: 0,
  },
  {
    id: 'hard-4',
    question: 'Which river ran past the gates of Menegroth in Doriath?',
    options: ['Sirion', 'Aros', 'Gelion', 'Esgalduin'],
    answer: 3,
  },
  {
    id: 'hard-5',
    question: 'What was the fate of Eöl, the Dark Elf?',
    options: ['He fled to the East', 'He became a servant of Morgoth', 'He was executed by Turgon', 'He was slain by orcs'],
    answer: 2,
  },
  {
    id: 'hard-6',
    question: 'What was the true name of Glaurung\'s final victim, who unknowingly married her own brother?',
    options: ['Morwen', 'Aredhel', 'Nienor', 'Finduilas'],
    answer: 2,
  },
  {
    id: 'hard-7',
    question: 'Which Vala was responsible for shaping the mountains of Middle-earth?',
    options: ['Tulkas', 'Ulmo', 'Aulë', 'Mandos'],
    answer: 2,
  },
  {
    id: 'hard-8',
    question: 'What is the name of the sword reforged from the shards of Narsil?',
    options: ['Andúril', 'Gurthang', 'Anglachel', 'Ringil'],
    answer: 0,
  },
  {
    id: 'hard-9',
    question: 'Which name, meaning ‘One-handed’, was given to Beren after Carcharoth bit off his hand?',
    options: ['Felagund', 'Erchamion', 'Dagnir', 'Gorthol'],
    answer: 1,
  },
  {
    id: 'hard-10',
    question: 'Who sang the Ainulindalë before Eru Ilúvatar?',
    options: ['The Ainur', 'The Eldar', 'The Istari', 'The Edain'],
    answer: 0,
  },
];

const VERY_HARD: Trial[] = [
  {
    id: 'very-hard-1',
    question: 'What was the name of the great wolf slain by Huan and Beren?',
    options: ['Carcharoth', 'Draugluin', 'Thuringwethil', 'Gothmog'],
    answer: 0,
  },
  {
    id: 'very-hard-2',
    question: 'Who was the last King of Númenor?',
    options: ['Elros', 'Tar-Palantir', 'Ar-Pharazôn', 'Tar-Míriel'],
    answer: 2,
  },
  {
    id: 'very-hard-3',
    question: 'What was the secret pass used by Frodo and Sam to enter Mordor?',
    options: ['Cirith Ungol', 'Isenmouthe', 'Udûn', 'Durthang'],
    answer: 0,
  },
  {
    id: 'very-hard-4',
    question: 'What jewel did Eärendil carry into the sky?',
    options: ['A Silmaril', 'The Arkenstone', 'Nenya', 'Elendilmir'],
    answer: 0,
  },
  {
    id: 'very-hard-5',
    question: 'Which Elven city was hidden in the valley of Tumladen?',
    options: ['Gondolin', 'Doriath', 'Nargothrond', 'Vinyamar'],
    answer: 0,
  },
  {
    id: 'very-hard-6',
    question: 'Which Vala foretold the fate of the Silmarils soon after they were made?',
    options: ['Ulmo', 'Mandos', 'Tulkas', 'Aulë'],
    answer: 1,
  },
  {
    id: 'very-hard-7',
    question: 'What was the name of the wolf bred by Morgoth that slew Huan and Beren?',
    options: ['Draugluin', 'Carcharoth', 'Garm', 'Ancalagon'],
    answer: 1,
  },
  {
    id: 'very-hard-8',
    question: 'Which lord of the House of Hador was taken captive at the Nirnaeth Arnoediad?',
    options: ['Hador', 'Galdor', 'Húrin', 'Tuor'],
    answer: 2,
  },
  {
    id: 'very-hard-9',
    question: 'Which metal, black and shining like jet, was devised by Eöl the Dark Elf?',
    options: ['Ithildin', 'Galvorn', 'Mithril', 'Tilkal'],
    answer: 1,
  },
  {
    id: 'very-hard-10',
    question: 'Which Elf first coined the name \'Morgoth\' for Melkor?',
    options: ['Fingolfin', 'Fëanor', 'Thingol', 'Finrod'],
    answer: 1,
  },
  {
    id: 'very-hard-11',
    question: 'Who kept the Doors of Felagund in Nargothrond after Finrod\'s departure?',
    options: ['Gwindor', 'Orodreth', 'Edrahil', 'Minaseth'],
    answer: 1,
  },
  {
    id: 'very-hard-12',
    question: 'By what name are the brothers Mandos and Lórien known together, as the Masters of Spirits?',
    options: ['Aratar', 'Valier', 'Istari', 'Fëanturi'],
    answer: 3,
  },
  {
    id: 'very-hard-13',
    question: 'What was the true identity of the being that guided Túrin and his men to Amon Rûdh?',
    options: ['Beleg', 'Andróg', 'Mîm', 'Gwindor'],
    answer: 2,
  },
  {
    id: 'very-hard-14',
    question: 'Which pass did Celegorm and Curufin hold until the Dagor Bragollach?',
    options: ['Pass of Aglon', 'Anach', 'Cirith Ninniach', 'Isenmouthe'],
    answer: 0,
  },
  {
    id: 'very-hard-15',
    question: 'Who prophesied the Dagor Dagorath — the final battle in Tolkien’s legendarium?',
    options: ['Mandos', 'Andreth', 'Glorfindel', 'Finrod'],
    answer: 0,
  },
];

const IMPOSSIBLE: Trial[] = [
  {
    id: 'impossible-1',
    question: 'What was the original name of the Maia who later became Sauron?',
    options: ['Curumo', 'Aiwendil', 'Annatar', 'Mairon'],
    answer: 3,
  },
  {
    id: 'impossible-2',
    question: 'Which Vala was said to have created the Two Lamps, Illuin and Ormal?',
    options: ['Yavanna', 'Aulë', 'Manwë', 'Varda'],
    answer: 1,
  },
  {
    id: 'impossible-3',
    question: 'The hidden valley of Gondolin lay just east of the upper waters of which river?',
    options: ['Sirion', 'Gelion', 'Narog', 'Aros'],
    answer: 0,
  },
  {
    id: 'impossible-4',
    question: 'Which Elf is said to have written down the Ainulindalë?',
    options: ['Daeron', 'Rúmil', 'Maglor', 'Fëanor'],
    answer: 1,
  },
  {
    id: 'impossible-5',
    question: 'Who devised the name ‘Sindar’ for the Grey-elves?',
    options: ['The Vanyar', 'The Green-elves', 'The exiled Noldor', 'The Dwarves of Belegost'],
    answer: 2,
  },
  {
    id: 'impossible-6',
    question: 'Who was the mother of Lúthien Tinúviel?',
    options: ['Varda', 'Yavanna', 'Melian', 'Galadriel'],
    answer: 2,
  },
  {
    id: 'impossible-7',
    question: 'What is the Quenya word for \'star\'?',
    options: ['elen', 'elendil', 'éarendil', 'tirion'],
    answer: 0,
  },
  {
    id: 'impossible-8',
    question: 'What was the name of the sword used by Túrin to slay Glaurung?',
    options: ['Gurthang', 'Anglachel', 'Narsil', 'Dramborleg'],
    answer: 0,
  },
  {
    id: 'impossible-9',
    question: 'What is the name of the land where the two Trees of Valinor grew?',
    options: ['Eldamar', 'Valinor', 'Aman', 'Ezellohar'],
    answer: 3,
  },
  {
    id: 'impossible-10',
    question: 'Which Dwarf made Angrist, the knife used to cut a Silmaril from Morgoth\'s crown?',
    options: ['Telchar', 'Narvi', 'Gamil Zirak', 'Durin III'],
    answer: 0,
  },
];

export interface TrialTier {
  id: string;
  name: string;
  /** How hard it is, in plain words. */
  level: string;
  trials: Trial[];
}

export const TIERS: TrialTier[] = [
  { id: 'gate', name: 'The Iron Gate', level: 'Warm-up', trials: GATE },
  { id: 'easy', name: 'The Ash Road', level: 'Easy', trials: EASY },
  { id: 'medium', name: 'The Winding Stair', level: 'Medium', trials: MEDIUM },
  { id: 'hard', name: 'Shelob’s Lair', level: 'Hard', trials: HARD },
  { id: 'very-hard', name: 'The Pits of Angband', level: 'Very hard', trials: VERY_HARD },
  { id: 'impossible', name: 'The Void', level: 'Impossible', trials: IMPOSSIBLE },
];

/** The most questions asked in one sitting. */
export const ROUND_LENGTH = 10;

/** The Dark Tower's climb: so many floors to each tier, from the gate to the void. */
const FLOORS_PER_TIER = 4;
export const CLIMB_FLOORS = FLOORS_PER_TIER * TIERS.length;

function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** One round of a tier: questions in a random order, each with its answers shuffled (and `answer` re-pointed). */
export function dealTrials(tier: TrialTier): Trial[] {
  return shuffle(tier.trials)
    .slice(0, ROUND_LENGTH)
    .map((trial) => {
      const order = shuffle([0, 1, 2, 3]);
      return {
        ...trial,
        options: order.map((i) => trial.options[i]) as Trial['options'],
        answer: order.indexOf(trial.answer),
      };
    });
}

/** A question on the climb, with the name of the tier it came from. */
export type ClimbTrial = Trial & { tier: string };

/** One climb: a question for each floor, darkening as you rise. */
export function dealClimb(): ClimbTrial[] {
  return TIERS.flatMap((tier) =>
    dealTrials(tier)
      .slice(0, FLOORS_PER_TIER)
      .map((trial) => ({ ...trial, tier: tier.name })),
  );
}
