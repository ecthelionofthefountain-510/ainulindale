/**
 * Tales of the First Age: thirteen heroes of the Elder Days, each a branching tale
 * of short chapters. A choice leads to another chapter (its index), to the tale's
 * battle, or to one of its endings ("end:<id>"). A battle has a chapter for
 * victory and one for defeat, so how you fight changes what you read.
 *
 * Brought over from the "Tales of the First Age" web game, with its broken links
 * mended and the missing endings written.
 */
import type { ArtKey } from '@/data/tale-art';

export type HeroId = 'feanor' | 'fingolfin' | 'hurin' | 'turin' | 'beren' | 'luthien' | 'thingol' | 'melian' | 'tuor' | 'ecthelion' | 'azaghal' | 'cirdan' | 'eonwe';

export type Next = number | 'battle' | `end:${string}`;

export interface Chapter {
  place: string;
  art: ArtKey;
  text: string;
  choices: { text: string; next: Next }[];
}

export interface Battle {
  enemy: string;
  player: ArtKey;
  foe: ArtKey;
  /** Damage range of the enemy's ordinary blow. */
  might: [number, number];
  /** The hero's two great moves: the quicker, then the stronger. */
  specials: [string, string];
  /** What the enemy is seen to do before a blow, a crushing blow, and when it is open; plain words if left out. */
  tells?: { strike: string; heavy: string; open: string };
  /** Chapters that follow. */
  win: number;
  lose: number;
}

export interface Ending {
  title: string;
  art: ArtKey;
  paragraphs: string[];
}

export interface Tale {
  id: HeroId;
  name: string;
  epithet: string;
  chapters: Chapter[];
  battle?: Battle;
  endings: Record<string, Ending>;
}

export const TALES: Record<HeroId, Tale> = {
  feanor: {
    id: 'feanor',
    name: 'Fëanor',
    epithet: 'Maker of the Silmarils',
    battle: {
      enemy: 'The Balrogs',
      player: 'battle-feanor',
      foe: 'battle-balrog',
      might: [16, 22],
      specials: ['Spirit of Fire', 'Wrath of the Noldor'],
      win: 13,
      lose: 14,
    },
    chapters: [
      // 0
      {
        place: 'Tirion',
        art: 'Tirion',
        text: 'In the shining city of Tirion upon Túna, Fëanor completes his greatest work—the Silmarils. Three jewels of unparalleled beauty, capturing the light of the Two Trees. Their creation has demanded all his skill and much of his spirit.',
        choices: [
          { text: 'Present the Silmarils at court', next: 1 },
          { text: 'Keep them hidden from others', next: 2 },
        ],
      },
      // 1
      {
        place: 'Court of Finwë',
        art: 'court-of-finwe',
        text: 'The court of the High King Finwë marvels at the Silmarils’ radiance. Your father beams with pride, but you notice the hunger in Melkor’s eyes as he watches from the shadows. The Valar decree that such treasures should be shared with all.',
        choices: [
          { text: 'Share the light with all Valinor', next: 3 },
          { text: 'Refuse and guard your creation', next: 4 },
        ],
      },
      // 2
      {
        place: 'Hidden Forge',
        art: 'Feanors-forge',
        text: 'You keep the Silmarils secret, working tirelessly to enhance their protection. Rumors spread nonetheless. One night, you find evidence of an intruder in your forge—someone has been watching. Dark whispers reach your ears of Melkor’s interest.',
        choices: [
          { text: 'Seek the Valar’s protection', next: 3 },
          { text: 'Create stronger defenses alone', next: 4 },
        ],
      },
      // 3
      {
        place: 'Taniquetil',
        art: 'Taniquetil',
        text: 'You bring the Silmarils before Manwë himself. The Lord of the Breath of Arda blesses your creation, decreeing that the jewels shall bring joy to all of Valinor. For a time, peace reigns, though you never fully relinquish your claim.',
        choices: [
          { text: 'Continue your work in peace', next: 5 },
        ],
      },
      // 4
      {
        place: 'Formenos',
        art: 'Formenos',
        text: 'Your mistrust grows. You fortify your home and forge at Formenos, surrounding yourself with loyal followers. The Silmarils remain locked away, their light hidden from all but a few. Melkor’s lies poison the peace between you and your half-brothers.',
        choices: [
          { text: 'Confront Melkor about his lies', next: 5 },
        ],
      },
      // 5
      {
        place: 'Darkness Falls',
        art: 'darkening-of-valinor',
        text: 'Disaster strikes. Melkor and Ungoliant destroy the Two Trees, plunging Valinor into darkness. In the chaos, they attack Formenos. Your father, King Finwë, is slain—the first death in the Blessed Realm. The Silmarils are stolen.',
        choices: [
          { text: 'Plead with the Valar to pursue Melkor', next: 6 },
          { text: 'Swear an oath to recover the Silmarils', next: 7 },
        ],
      },
      // 6
      {
        place: 'Ring of Doom',
        art: 'Ring-of-doom',
        text: 'Before the Valar, you demand action, but they seem more concerned with salvaging the Trees. Yavanna reveals that your Silmarils could restore the light, if broken. The choice is impossible—your father’s memory or your greatest creation.',
        choices: [
          { text: 'Refuse to break the Silmarils', next: 7 },
          { text: 'Consider sacrificing them', next: 8 },
        ],
      },
      // 7
      {
        place: 'Tirion Square',
        art: 'oath-of-feanor2',
        text: 'In the darkened square of Tirion, before a great crowd, you and your seven sons swear the terrible Oath: to pursue with vengeance any being who withholds a Silmaril from your possession. The words echo with dreadful power, binding you to your fate.',
        choices: [
          { text: 'Lead the Noldor to Middle-earth', next: 9 },
        ],
      },
      // 8
      {
        place: 'Council of the Valar',
        art: 'Taniquetil',
        text: 'Your heart wavers. Perhaps the light of the Trees is worth more than your pride. But before you can decide, news arrives—Melkor has fled to Middle-earth. The Valar debate pursuing him, but their deliberation seems endless to your burning grief.',
        choices: [
          { text: 'Take matters into your own hands', next: 7 },
        ],
      },
      // 9
      {
        place: 'Shores of Alqualondë',
        art: 'kinslaying',
        text: 'You lead your people to the shores, demanding ships from the Teleri to pursue Melkor—now called Morgoth. When they refuse, rage consumes you. The first Kinslaying stains the white shores with elven blood. The ships are taken, but at terrible cost.',
        choices: [
          { text: 'Continue the journey with heavy heart', next: 10 },
          { text: 'Abandon those who question your actions', next: 11 },
        ],
      },
      // 10
      {
        place: 'Araman',
        art: 'Araman',
        text: 'The host marches through the freezing wastes of Araman. Doubt spreads among your followers. Mandos himself appears, pronouncing the Doom of the Noldor—exile and sorrow await all who continue. Many repent, but your pride will not be swayed.',
        choices: [
          { text: 'Press on despite the Doom', next: 11 },
        ],
      },
      // 11
      {
        place: 'Losgar',
        art: 'burning-ships-losghar',
        text: 'Reaching the far shore, you order the white ships burned. The flames rise high, a signal to those you’ve left behind—there is no going back. Your brother Fingolfin and his people are abandoned to cross the Helcaraxë or return in shame.',
        choices: [
          { text: 'March inland to face Morgoth', next: 12 },
        ],
      },
      // 12
      {
        place: 'Mithrim',
        art: 'noldor-mithrim',
        text: 'The shores of Middle-earth welcome you with battle. Morgoth’s forces, alerted by the burning ships, attack. Your army is victorious but caught unprepared for the full might of the enemy that soon descends upon you.',
        choices: [
          { text: 'Fight Morgoth’s forces', next: 'battle' },
        ],
      },
      // 13
      {
        place: 'Dor Daedeloth',
        art: 'battle-feanor',
        text: 'Heedless of the odds you press on ahead of the host, laughing in your wrath, and the Balrogs of Angband close about you. Long you fight alone, wrapped in fire and undismayed, until your sons come up with their strength and the enemy draws back. The field is yours, but your wounds are past healing.',
        choices: [
          { text: 'Let your sons carry you from the field', next: 'end:main' },
        ],
      },
      // 14
      {
        place: 'Dor Daedeloth',
        art: 'battle-balrog',
        text: 'You outrun your own host in your wrath, and the Balrogs of Angband ring you round. You do not yield, but Gothmog, their lord, strikes you to the ground at last. There you would have ended, had your sons not come upon them in force and borne you away.',
        choices: [
          { text: 'Let your sons carry you from the field', next: 'end:main' },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Fall of Fëanor',
        art: 'death-feanor',
        paragraphs: [
          'They try to carry him home to Mithrim, but in the foothills he tells them to stop. From there he can see the towers of Thangorodrim, and with the clear sight of the dying he understands that the Noldor will never bring them down.',
          'He makes his sons swear it all again, and curses his enemy with the last of his breath. When his spirit leaves him it goes like a furnace opening. There is nothing to bury.',
          'No one like him is ever born again. But the oath is still there in the morning.',
        ],
      },
    },
  },
  fingolfin: {
    id: 'fingolfin',
    name: 'Fingolfin',
    epithet: 'High King of the Noldor',
    battle: {
      enemy: 'Morgoth',
      player: 'Fingolfin2',
      foe: 'Morgoth',
      might: [17, 23],
      specials: ['Ringil’s Strike', 'High King’s Wrath'],
      win: 3,
      lose: 4,
    },
    chapters: [
      // 0
      {
        place: 'Barad Eithel',
        art: 'Ered-Wethrin',
        text: 'The Battle of Sudden Flame has broken the siege of Angband. From Barad Eithel, Fingolfin, High King of the Noldor, sees the ruin of his people on every side, and a great wrath and despair come over him.',
        choices: [
          { text: 'Ride alone to Angband and challenge Morgoth', next: 1 },
          { text: 'Rally the remaining Noldor and fight defensively', next: 2 },
        ],
      },
      // 1
      {
        place: 'Thangorodrim',
        art: 'Thangorodrim',
        text: 'Fingolfin rides alone to Angband and challenges Morgoth in single combat. The duel shakes the earth as Morgoth himself descends to battle.',
        choices: [
          { text: 'Fight!', next: 'battle' },
        ],
      },
      // 2
      {
        place: 'Eithel Sirion',
        art: 'Ered-Wethrin',
        text: 'Fingolfin masters his wrath and turns to the walls of Barad Eithel. Hithlum still stands, though every day brings word of another realm fallen, and of friends who will not return.',
        choices: [
          { text: 'It is more than you can bear. Ride to Angband', next: 1 },
          { text: 'Hold the walls for those who are left', next: 6 },
        ],
      },
      // 3
      {
        place: 'Thangorodrim',
        art: 'fingolfin-vs-morgoth',
        text: 'Seven wounds he deals, and at each of them the armies of Angband hear their master scream. The last is to his foot, and Morgoth will limp until the world is changed. But the King has nothing left, and the great black shield comes down on him like a falling hill.',
        choices: [
          { text: 'Look to the sky', next: 5 },
        ],
      },
      // 4
      {
        place: 'Thangorodrim',
        art: 'fingolfin-vs-morgoth2',
        text: 'Grond falls, and falls again, and each time Fingolfin is not quite there. But the ground around him is all craters now, and he is tired. One step finds nothing under it. He goes down, and Morgoth stands over him.',
        choices: [
          { text: 'Strike once more, from the ground', next: 5 },
        ],
      },
      // 5
      {
        place: 'The gates of Angband',
        art: 'fingolfin-defeat',
        text: 'And there the High King’s ride ends. Morgoth means to leave nothing for his people to bury. But a great shadow drops out of the northern sky: Thorondor the Eagle rakes the Dark Lord across the face, and lifts Fingolfin out of his reach.',
        choices: [
          { text: 'Let the tale end', next: 'end:main' },
        ],
      },
      // 6
      {
        place: 'Barad Eithel',
        art: 'Ered-Wethrin',
        text: 'The orcs come up against the springs of Sirion and are thrown back, that year and the next. It is not a deed for songs. But children grow up behind those walls who would not have lived.',
        choices: [
          { text: 'Keep the watch', next: 'end:watch' },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Fall of the High King',
        art: 'fingolfin-defeat',
        paragraphs: [
          'The Eagle carries him south to a peak above the hidden city of Gondolin, and his son Turgon climbs up alone and piles the stones over him.',
          'The servants of the enemy learn to go around that mountain. And in the depths of Angband the Dark Lord’s wounds never close.',
        ],
      },
      watch: {
        title: 'The Long Watch',
        art: 'Ered-Wethrin',
        paragraphs: [
          'This is not the tale the Elves remember. No one sings of the king who stayed.',
          'But the springs of Sirion run clear a while longer, and Morgoth never learns what it is to be afraid of one Elf with a cold sword, alone before his gates.',
        ],
      },
    },
  },
  hurin: {
    id: 'hurin',
    name: 'Húrin',
    epithet: 'The Steadfast',
    battle: {
      enemy: 'The Troll-guard',
      player: 'Hurin2',
      foe: 'Orcs',
      might: [15, 21],
      specials: ['Two-handed Axe', 'Aurë Entuluva!'],
      win: 3,
      lose: 5,
    },
    chapters: [
      // 0
      {
        place: 'Nirnaeth Arnoediad',
        art: 'hurin-turgon',
        text: 'Húrin fights alongside Turgon, holding the western flank. The battle turns into chaos as Morgoth’s forces encircle them.',
        choices: [
          { text: 'Stay and hold the line to let Turgon escape', next: 1 },
          { text: 'Try to break through with your warriors', next: 2 },
        ],
      },
      // 1
      {
        place: 'Nirnaeth Arnoediad',
        art: 'hurin-battle',
        text: 'Húrin stands his ground, buying time for Gondolin’s king to flee. One by one, his warriors fall, until he alone remains.',
        choices: [
          { text: 'Fight until the last breath', next: 'battle' },
        ],
      },
      // 2
      {
        place: 'Ered Wethrin',
        art: 'Ered-Wethrin',
        text: 'Húrin leads a desperate charge, but Morgoth’s armies crush his forces. Captured, he is taken to Thangorodrim.',
        choices: [
          { text: 'Be brought before Morgoth', next: 4 },
        ],
      },
      // 3
      {
        place: 'Nirnaeth Arnoediad',
        art: 'hurin-battle',
        text: 'Húrin casts aside his shield and wields his axe two-handed, and at each stroke he cries: ‘Aurë entuluva! Day shall come again!’ He shouts it seventy times before the light goes. They only take him alive because he can no longer move for the weight of the dead.',
        choices: [
          { text: 'Be brought before Morgoth', next: 4 },
        ],
      },
      // 4
      {
        place: 'Thangorodrim',
        art: 'hurin-defeat',
        text: 'In Angband, Morgoth offers him freedom for one thing only: where does Turgon dwell? Húrin mocks him to his face. So Morgoth sets him in a chair of stone upon Thangorodrim, and curses him, and all his kin.',
        choices: [
          { text: 'Let the tale end', next: 'end:main' },
        ],
      },
      // 5
      {
        place: 'Nirnaeth Arnoediad',
        art: 'Orcs',
        text: 'The axe is torn from Húrin’s hands long before nightfall, and they drag him down by sheer number. Yet the time he bought was enough. Behind him, Turgon has vanished into the hills.',
        choices: [
          { text: 'Be brought before Morgoth', next: 4 },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Chair of Stone',
        art: 'hurin-chained',
        paragraphs: [
          'From the chair he can see everything the Dark Lord wishes him to see, and nothing he does not: every sorrow of his children, twisted a little to make it worse.',
          'He sits there for twenty-eight years. In all that time no one hears him ask for anything.',
        ],
      },
    },
  },
  turin: {
    id: 'turin',
    name: 'Túrin',
    epithet: 'Master of Doom, by doom mastered',
    battle: {
      enemy: 'Glaurung',
      player: 'Turin-Turambar',
      foe: 'Glaurung2',
      might: [16, 22],
      specials: ['The Black Sword', 'Gurthang’s Thirst'],
      tells: {
        strike: 'Glaurung lifts a claw',
        heavy: 'Glaurung draws breath for his fire',
        open: 'Glaurung’s soft belly is bare',
      },
      win: 31,
      lose: 32,
    },
    chapters: [
      // 0
      {
        place: 'Dor-lómin',
        art: 'Ered-Wethrin',
        text: 'You are Túrin, son of Húrin and Morwen, born in the troubled land of Dor-lómin. Your father has been captured after the Nirnaeth Arnoediad, and Morgoth’s curse lies upon your family. As Easterlings invade your homeland, your mother makes a difficult decision.',
        choices: [
          { text: 'Be sent to Doriath for safety', next: 1 },
          { text: 'Stay and protect your mother and sister', next: 2 },
        ],
      },
      // 1
      {
        place: 'Journey to Doriath',
        art: 'Ered-Wethrin',
        text: 'Reluctantly, you accept your mother’s decision. With only two guides, you begin the dangerous journey through the wilderness to the elven kingdom of Doriath. The journey is harsh, and your guides fall to weather and wandering foes.',
        choices: [
          { text: 'Continue alone to Doriath', next: 3 },
        ],
      },
      // 2
      {
        place: 'Fall of Dor-lómin',
        art: 'Nirnaeth-Arnoediad',
        text: 'You refuse to leave your family and vow to protect them. Your courage is admirable, but you are still a child. When the Easterlings arrive, many who resist are slain. Your mother eventually convinces you to flee for your own safety.',
        choices: [
          { text: 'Flee toward Doriath', next: 1 },
        ],
      },
      // 3
      {
        place: 'Meeting with Beleg',
        art: 'Doriath2',
        text: 'Exhausted and nearly lost in the woods near Doriath, you are found by Beleg Cúthalion, master archer of Doriath. He leads you through Melian’s Girdle into the protected realm and presents you at the court of King Thingol.',
        choices: [
          { text: 'Accept Thingol’s protection', next: 4 },
        ],
      },
      // 4
      {
        place: 'Menegroth',
        art: 'Menegroth',
        text: 'King Thingol welcomes you as a foster-son, honoring Húrin. In Menegroth, you receive an education worthy of an elven prince. You grow swiftly, and your courage and skill in battle become legendary. But pride and a quick temper also shape your character.',
        choices: [
          { text: 'Focus on combat training with Beleg', next: 5 },
          { text: 'Learn wisdom from Melian', next: 6 },
        ],
      },
      // 5
      {
        place: 'Combat Training',
        art: 'Doriath2',
        text: 'Under Beleg’s guidance, you become a fearsome warrior. You learn archery and swordplay from the best of the elves, and your strength grows beyond most. You long to prove yourself in real battle against the forces of Morgoth.',
        choices: [
          { text: 'Request to join the border guards', next: 7 },
        ],
      },
      // 6
      {
        place: 'Melian’s Wisdom',
        art: 'Girdle-of-Melian',
        text: 'The wise Maia Melian offers you knowledge of the world’s mysteries and the history of the elves. She warns you of your own pride and hints that a dark fate follows you. You listen, but the warrior’s path calls more strongly.',
        choices: [
          { text: 'Seek adventure at the borders', next: 7 },
        ],
      },
      // 7
      {
        place: 'Borderlands',
        art: 'Neldoreth',
        text: 'You join Beleg’s company, patrolling the borders of Doriath. Here you find your calling—hunting orcs and other servants of Morgoth. Your fame spreads, and many flock to your banner. But an incident changes everything.',
        choices: [
          { text: 'Continue patrolling with Beleg', next: 8 },
        ],
      },
      // 8
      {
        place: 'Saeros’s Provocation',
        art: 'Menegroth3',
        text: 'In Menegroth, Saeros, one of the king’s counselors, insults your mother and your people. In a rage, you attack him. The next day, Saeros ambushes you, but you defeat him and chase him naked through the woods. In panic, he falls into a ravine and dies.',
        choices: [
          { text: 'Flee from Doriath before judgment is passed', next: 9 },
          { text: 'Stay and face justice', next: 10 },
        ],
      },
      // 9
      {
        place: 'Self-Chosen Exile',
        art: 'Turin-Turambar',
        text: 'Believing you will not receive fair judgment, you flee Doriath. You take to a lawless life in the wild and join a band of outlaws, soon becoming their leader. During this time, you call yourself Neithan, ‘The Wronged’.',
        choices: [
          { text: 'Lead the outlaws toward a nobler purpose', next: 11 },
        ],
      },
      // 10
      {
        place: 'Thingol’s Pardon',
        art: 'thingol-throne',
        text: 'You stand before Thingol to be judged. Mablung testifies that Saeros attacked you first and that you did not intend to kill him. Thingol pardons you, but your pride and shame lead you to reject his forgiveness. You leave Doriath, despite Beleg’s attempts to stop you.',
        choices: [
          { text: 'Venture into the wilderness', next: 9 },
        ],
      },
      // 11
      {
        place: 'Battlefield at Amon Rûdh',
        art: 'turin',
        text: 'Under your leadership, the outlaws become defenders of the innocent, striking Morgoth’s forces wherever they can. In one battle, your old friend Beleg reenters your fate. Beleg, who searched for you for months, helps you defeat an orc force.',
        choices: [
          { text: 'Welcome Beleg into your band', next: 12 },
          { text: 'Reject Beleg out of pride', next: 13 },
        ],
      },
      // 12
      {
        place: 'Bar-en-Danwedh',
        art: 'Ered-Wethrin',
        text: 'You and Beleg establish a stronghold on Amon Rûdh. Your group becomes known as the Helm and you regain some lost honor. Beleg gives you the sword Anglachel, forged by Eöl. One day, a dwarf named Mîm arrives, seeking your protection.',
        choices: [
          { text: 'Offer Mîm protection in exchange for shelter', next: 14 },
        ],
      },
      // 13
      {
        place: 'The wild',
        art: 'Turin-Turambar',
        text: 'After reuniting with you, Beleg tries to persuade you to return to Doriath. When you refuse, he leaves for his homeland. Alone with the outlaws, you continue your private war against Morgoth, but without Beleg’s wisdom, your actions grow more reckless.',
        choices: [
          { text: 'Continue the fight against Morgoth', next: 14 },
        ],
      },
      // 14
      {
        place: 'Mîm’s Betrayal',
        art: 'Orcs',
        text: 'Still bitter over the deaths of his sons, Mîm betrays your hideout to the orcs. In the ensuing siege, many of your men fall, and you are captured. Beleg, who has just returned with the elf-warrior Gwindor from Nargothrond, finds the place in ruins.',
        choices: [
          { text: 'Beleg and Gwindor follow the orc trail', next: 15 },
        ],
      },
      // 15
      {
        place: 'The Night of Tragedy',
        art: 'Tol-in-Gaurhoth',
        text: 'Beleg and Gwindor track the orcs who captured you. They find you bound and unconscious. In the darkness, as Beleg cuts your bonds with Anglachel, lightning flashes and you awake with a start. Mistaking him for an orc, you kill him with his own sword.',
        choices: [
          { text: 'Despair over your mistake', next: 16 },
        ],
      },
      // 16
      {
        place: 'Ivrin',
        art: 'Araman',
        text: 'Crushed by grief over killing your best friend, you nearly lose your mind. Gwindor leads you to the healing waters of Ivrin. Slowly, you recover your senses, though the pain remains deep. You take Anglachel—the sword that killed Beleg—and swear to avenge all injustice.',
        choices: [
          { text: 'Follow Gwindor to Nargothrond', next: 17 },
        ],
      },
      // 17
      {
        place: 'Nargothrond',
        art: 'Nargothrond',
        text: 'Gwindor brings you to his home, the hidden elven city of Nargothrond. There you assume the name Agarwaen, ‘Blood-stained’, to hide your identity. Anglachel is reforged and named Gurthang, ‘Iron of Death’. Your skill in battle earns great respect among the elves.',
        choices: [
          { text: 'Gain influence in Nargothrond', next: 18 },
        ],
      },
      // 18
      {
        place: 'Council of Orodreth',
        art: 'Nargothrond',
        text: 'King Orodreth admires your military expertise. Your influence grows until you practically lead the city’s policy. You convince them to abandon their secretive, defensive strategy in favor of open war against Morgoth. Finduilas, the king’s daughter, develops feelings for you.',
        choices: [
          { text: 'Lead the elves into open warfare', next: 19 },
          { text: 'Acknowledge Finduilas’s feelings', next: 20 },
        ],
      },
      // 19
      {
        place: 'Talath Dirnen',
        art: 'Turin-Turambar',
        text: 'Under your leadership, Nargothrond’s warriors grow aggressive and clear the region of Morgoth’s servants. For a time, the strategy works, and you are called Mormegil, ‘The Black Sword’. But this success also draws Morgoth’s attention to Nargothrond.',
        choices: [
          { text: 'Build a bridge to move the army faster', next: 21 },
        ],
      },
      // 20
      {
        place: 'Conversation with Finduilas',
        art: 'Nargothrond',
        text: 'Finduilas’s love is clear, but your heart is still heavy with grief and guilt. You see her as a friend but cannot return her feelings. When Gwindor reveals your true identity to her, your position in Nargothrond grows even more complicated.',
        choices: [
          { text: 'Gently reject Finduilas', next: 19 },
        ],
      },
      // 21
      {
        place: 'Fall of Nargothrond',
        art: 'Glaurung2',
        text: 'Your strategy leads to disaster. Morgoth sends a vast army led by the dragon Glaurung. The bridge you built now gives the enemy a direct path to the once-hidden city. In the doomed battle, you are entranced by the dragon’s gaze, frozen as the city falls.',
        choices: [
          { text: 'Confront Glaurung', next: 22 },
        ],
      },
      // 22
      {
        place: 'Glaurung’s Enchantment',
        art: 'Glaurung',
        text: 'Under the dragon’s hypnotic gaze, he paralyzes you with false guilt. He convinces you that your mother and sister suffer in Dor-lómin and that you must save them instead of chasing Finduilas, who is captured by orcs. Shamed, you obey the dragon’s cunning advice.',
        choices: [
          { text: 'Journey to Dor-lómin', next: 23 },
        ],
      },
      // 23
      {
        place: 'Return to Dor-lómin',
        art: 'Ered-Wethrin',
        text: 'You return to your childhood home only to discover that your mother and sister left long ago, seeking refuge in Doriath. Realizing that the dragon tricked you, you turn your attention back to Finduilas—but it is too late.',
        choices: [
          { text: 'Search for Finduilas', next: 24 },
        ],
      },
      // 24
      {
        place: 'Haudh-en-Elleth',
        art: 'Neldoreth',
        text: 'You track the orcs to the Crossings of Teiglin, but arrive too late. The men of Brethil tell you they tried to save the captives, but Finduilas was slain. They buried her in a mound now called Haudh-en-Elleth, ‘Mound of the Elf-maid’. Crushed, you settle among the Haleth-folk.',
        choices: [
          { text: 'Stay with the Haleth-folk in Brethil', next: 25 },
        ],
      },
      // 25
      {
        place: 'Brethil',
        art: 'Neldoreth',
        text: 'Among the Haleth-folk, you take a new name—Turambar, ‘Master of Fate’—trying to escape Morgoth’s curse. You find some peace and become a leader among these forest people. One day, you rescue a confused young woman pursued by orcs.',
        choices: [
          { text: 'Care for the confused woman', next: 26 },
        ],
      },
      // 26
      {
        place: 'House of Haldad',
        art: 'luthien-doriath2',
        text: 'The woman, who remembers nothing of her past, is called Níniel, ‘Tear-maiden’. Neither of you knows she is actually Niënor—your sister—enchanted by Glaurung when she searched for you. Over time, love grows between you, and you marry. For a while, you know happiness.',
        choices: [
          { text: 'Live in peace with Níniel', next: 27 },
        ],
      },
      // 27
      {
        place: 'Glaurung’s Return',
        art: 'Glaurung2',
        text: 'Peace is broken when the dragon Glaurung approaches Brethil. As leader, you must organize the defense. Níniel is pregnant and terrified, but you feel that you must face your old enemy one final time.',
        choices: [
          { text: 'Face Glaurung at Cabed-en-Aras', next: 28 },
        ],
      },
      // 28
      {
        place: 'Cabed-en-Aras',
        art: 'Glaurung',
        text: 'You climb down into the ravine of Cabed-en-Aras in the dark, where the Teiglin roars between its walls. Two men came with you. One lost heart, and a stone has struck down the other. Now the stars go out above you, and there is a stench of burning. Glaurung has come to the edge.',
        choices: [
          { text: 'Draw Gurthang and fight the dragon', next: 'battle' },
        ],
      },
      // 29
      {
        place: 'The Dying Dragon',
        art: 'Glaurung',
        text: 'You pull Gurthang free, and the dragon’s black blood burns your hand. Glaurung opens his eyes one last time, and under that gaze you fall as if dead. So Níniel finds you. With his last breath the dragon tells her that you are her brother, and as he dies his spell leaves her and she remembers it all. She throws herself into the raging river.',
        choices: [
          { text: 'Return to the House of Haldad', next: 30 },
        ],
      },
      // 30
      {
        place: 'Cabed-en-Aras',
        art: 'turin',
        text: 'You will not believe it, until Mablung of Doriath comes and in his grief confirms it all: that Niënor was lost in the wild, and who she was. Then you know how Morgoth’s curse has followed you under every name you took. You go back alone to Cabed-en-Aras, with only the black sword Gurthang for company.',
        choices: [
          { text: 'End your tragic tale', next: 'end:main' },
        ],
      },
      // 31
      {
        place: 'Under the Dragon',
        art: 'Glaurung',
        text: 'Glaurung has had enough of you. He flings his great bulk across the ravine to be rid of the Black Sword and come at Brethil beyond. For a moment all of him hangs above you. You climb, and drive Gurthang up into his belly to the hilt. His scream is heard in every house in the forest.',
        choices: [
          { text: 'Climb up and take back your sword', next: 29 },
        ],
      },
      // 32
      {
        place: 'Under the Dragon',
        art: 'Glaurung',
        text: 'His fire throws you down among the stones of the Teiglin, and he takes you for dead. He does not look again. He begins to drag himself across the ravine towards Brethil, and his soft belly passes right above you. You have strength left for one thrust. You give it all to Gurthang, and the dragon screams.',
        choices: [
          { text: 'Climb up and take back your sword', next: 29 },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Children of Húrin',
        art: 'turin',
        paragraphs: [
          'They find him at the edge of the ravine, and his sword is broken. The Men of Brethil and the Elves of Doriath, who had both called him friend, dig the grave together.',
          'They set a grey stone over it and cut two names there, his and his sister’s. Only one of them lies beneath. The river has never told anyone where it took the other.',
        ],
      },
    },
  },
  beren: {
    id: 'beren',
    name: 'Beren',
    epithet: 'The One-handed',
    battle: {
      enemy: 'Carcharoth',
      player: 'Beren',
      foe: 'Carcharoth',
      might: [15, 21],
      specials: ['Spear of Doriath', 'The Leap of Beren'],
      win: 24,
      lose: 25,
    },
    chapters: [
      // 0
      {
        place: 'Dorthonion',
        art: 'Beren',
        text: 'You are Beren, son of Barahir, last of your people in the highlands of Dorthonion. For years you have waged a lonely war on the servants of Morgoth to avenge your father. But the hunt draws closer, and you must flee or be taken.',
        choices: [
          { text: 'Cross the Mountains of Terror', next: 1 },
          { text: 'Make a last stand in Dorthonion', next: 2 },
        ],
      },
      // 1
      {
        place: 'Nan Dungortheb',
        art: 'Araman',
        text: 'You choose the perilous road over Ered Gorgoroth, the Mountains of Terror. The valleys below are filled with the offspring of Ungoliant, great spiders whose venom brings madness and death. Few have ever come through alive.',
        choices: [
          { text: 'Go on through the valley of death', next: 3 },
        ],
      },
      // 2
      {
        place: 'Ambush in Dorthonion',
        art: 'Orcs2',
        text: 'You will not abandon your homeland, and you lay an ambush for those who hunt you. You slay many, but the forces of Morgoth are without number. Wounded and overwhelmed, you break away at the last moment with the enemy at your heels.',
        choices: [
          { text: 'Flee over the Mountains of Terror', next: 1 },
        ],
      },
      // 3
      {
        place: 'The borders of Doriath',
        art: 'Doriath',
        text: 'Against all hope you survive the crossing. Worn out and nearly broken, you stumble to the borders of Doriath. Something unseen lies before you: the Girdle of Melian, which turns away all who come unbidden. Need drives you on.',
        choices: [
          { text: 'Walk into the enchantment', next: 4 },
          { text: 'Look for another way round', next: 5 },
        ],
      },
      // 4
      {
        place: 'The woods of Neldoreth',
        art: 'Neldoreth',
        text: 'Somehow a doom greater than the enchantment lets you through. You wander in the ancient woods of Doriath, among beauty you have never known. It is here, in a glade bathed in moonlight, that you first hear the song.',
        choices: [
          { text: 'Follow the song', next: 6 },
        ],
      },
      // 5
      {
        place: 'Esgalduin',
        art: 'Neldoreth',
        text: 'You take the longer road around the enchantment, following the river Esgalduin. After weeks of wandering you hear a song of wonder echoing through the forest, and you follow it, unable to resist.',
        choices: [
          { text: 'Seek the singer', next: 6 },
        ],
      },
      // 6
      {
        place: 'The first meeting',
        art: 'luthien-doriath',
        text: 'In the moonlit glade you see her: Lúthien, dancing among the flowers of spring. In that moment you are lost, and you call out to her, ‘Tinúviel!’ She turns, and looks at you, and doom falls upon her too.',
        choices: [
          { text: 'Declare your love', next: 7 },
          { text: 'Win her trust with time', next: 7 },
        ],
      },
      // 7
      {
        place: 'Menegroth',
        art: 'Menegroth',
        text: 'Your love brings you to Menegroth, before the throne of her father, King Thingol. Furious at your daring, he names his price: bring him a Silmaril from Morgoth’s crown, and you may marry Lúthien. It is meant to send you to your death.',
        choices: [
          { text: 'Accept the quest', next: 8 },
          { text: 'Try to reason with Thingol', next: 9 },
        ],
      },
      // 8
      {
        place: 'The road to Angband',
        art: 'Nargothrond',
        text: 'You take leave of Lúthien and set out on your hopeless journey. You seek help in Nargothrond, where King Finrod Felagund, bound by an oath to your father, gives up his crown to go with you.',
        choices: [
          { text: 'Go on towards Angband with Finrod', next: 10 },
        ],
      },
      // 9
      {
        place: 'Thingol’s wrath',
        art: 'thingol-throne',
        text: 'Your words are met with scorn. Thingol would have you slain where you stand, but for his oath, and Melian warns him of where his pride will lead. You laugh, and swear that you will come back with the jewel in your hand.',
        choices: [
          { text: 'Set out for Angband', next: 8 },
        ],
      },
      // 10
      {
        place: 'Tol-in-Gaurhoth',
        art: 'Tol-in-Gaurhoth',
        text: 'On the road you and Finrod are taken to Sauron on the Isle of Werewolves. You are disguised as orcs, but he is not deceived. Finrod strives with him in songs of power, and Finrod’s might is great; but Sauron has the mastery.',
        choices: [
          { text: 'Be cast into the pits of Sauron', next: 11 },
        ],
      },
      // 11
      {
        place: 'The pits of Sauron',
        art: 'luthien-tol-in-gauroth',
        text: 'One by one your companions are devoured by a wolf in the dark. When it comes for you, Finrod puts forth all his strength, bursts his bonds, and kills it with his hands and teeth, and so dies. You are alone, and hope has almost left you.',
        choices: [
          { text: 'Await your fate', next: 12 },
        ],
      },
      // 12
      {
        place: 'Lúthien’s coming',
        art: 'luthien-saves-beren',
        text: 'In your darkest hour you hear a song you know. Lúthien has come for you with Huan, the hound of Valinor. Together they have overcome Sauron and thrown open his tower. Now you must choose how to go on.',
        choices: [
          { text: 'Urge Lúthien to go back to safety', next: 13 },
          { text: 'Accept her help and go on together', next: 14 },
        ],
      },
      // 13
      {
        place: 'Anfauglith',
        art: 'Anfauglith',
        text: 'You try to send Lúthien home, but her love and her will are stronger than your fear. Even Huan, who may speak only three times in his life, speaks now: her road is yours. Together you turn towards the great waste of Anfauglith.',
        choices: [
          { text: 'Draw near to Thangorodrim', next: 14 },
        ],
      },
      // 14
      {
        place: 'The gates of Angband',
        art: 'beren-luthien-angband',
        text: 'Disguised in the shapes of Draugluin the wolf and Thuringwethil the bat, you come to the gates of Angband. Carcharoth, greatest of wolves, keeps guard. Lúthien casts sleep upon him, and you go down into the dark.',
        choices: [
          { text: 'Enter the hall of Morgoth', next: 15 },
        ],
      },
      // 15
      {
        place: 'Morgoth’s throne',
        art: 'luthien-sings-to-morgoth',
        text: 'Morgoth sees through her disguise, but Lúthien is not daunted. She begins to sing, and in spite of himself he listens. One by one his captains nod where they stand. The fires sink. And then, slowly, like a hillside giving way, the Dark Lord slides from his throne.',
        choices: [
          { text: 'Cut a Silmaril from the Iron Crown', next: 16 },
        ],
      },
      // 16
      {
        place: 'The taking of the Silmaril',
        art: 'beren-cuts-silmaril',
        text: 'With the knife Angrist you cut a Silmaril from the crown, and it does not burn you; the light shines red through your closed fingers. Then a thought comes to you. There are two more.',
        choices: [
          { text: 'Flee with the one Silmaril', next: 17 },
          { text: 'Try for another', next: 18 },
        ],
      },
      // 17
      {
        place: 'Flight from Angband',
        art: 'beren-luthien-huan-escape',
        text: 'You take the one jewel and no more. You run with Lúthien through the halls of Angband, and at the gate Carcharoth is only half awake. The light in your hand blinds him for a heartbeat, and a heartbeat is enough.',
        choices: [
          { text: 'Return to Doriath', next: 19 },
        ],
      },
      // 18
      {
        place: 'A fateful greed',
        art: 'greedy-beren',
        text: 'The knife snaps, and a shard strikes Morgoth’s cheek. He groans, and all the host of Angband stirs in its sleep. You flee in terror. At the gate stands Carcharoth, awake now, and you raise the Silmaril before his eyes.',
        choices: [
          { text: 'Daunt the wolf with the holy light', next: 20 },
        ],
      },
      // 19
      {
        place: 'The halls of Menegroth',
        art: 'Menegroth3',
        text: 'You come back to Menegroth and lay a Silmaril in King Thingol’s hand. He looks at the jewel, and at his daughter, and at you, and his heart is changed. There before the whole court Lúthien takes your hand.',
        choices: [
          { text: 'Live with Lúthien in peace', next: 21 },
        ],
      },
      // 20
      {
        place: 'The wolf of Angband',
        art: 'carcharoth-rage',
        text: 'Carcharoth looks on the jewel and is not daunted. He bites off your hand at the wrist, and the Silmaril with it. Then his inmost parts are filled with fire, and he runs howling into the world, and you fall into Lúthien’s arms.',
        choices: [
          { text: 'Flee with Lúthien', next: 22 },
        ],
      },
      // 21
      {
        place: 'Tol Galen',
        art: 'melian-beren-luthien',
        text: 'You dwell with Lúthien on the green isle in the river Adurant, far from the wars of the Elves. This is not how the songs have it. But there are those who say that in some telling, somewhere, you put down the knife in time.',
        choices: [
          { text: 'Stay on Tol Galen', next: 'end:peace' },
        ],
      },
      // 22
      {
        place: 'Doriath again',
        art: 'Doriath2',
        text: 'The Eagles bear you out of the ruin, and Lúthien’s love calls you back from the edge of death. You stand once more before Thingol. You tell him that the jewel is in your hand, as you swore it would be, and hold up the empty wrist. The King’s heart is softened. But the wolf has come to Doriath.',
        choices: [
          { text: 'Join the hunting of the wolf', next: 23 },
        ],
      },
      // 23
      {
        place: 'The hunting of the wolf',
        art: 'beren-luthien-huan',
        text: 'You ride out with King Thingol, Mablung, Beleg and Huan. Carcharoth, maddened by the fire within him, has broken through the Girdle itself. By the falls of Esgalduin he leaps from the thicket, straight at the King, and you step between.',
        choices: [
          { text: 'Stand against Carcharoth', next: 'battle' },
        ],
      },
      // 24
      {
        place: 'By the falls of Esgalduin',
        art: 'Carcharoth',
        text: 'You hold the wolf upon your spear until Huan springs, and hound and wolf go down together. Carcharoth is dead, and Huan beside him. Mablung cuts the jewel free and sets it in your left hand, and you give it to the King. Only then do you feel your own wound.',
        choices: [
          { text: 'Tell him the quest is done', next: 'end:main' },
        ],
      },
      // 25
      {
        place: 'By the falls of Esgalduin',
        art: 'Carcharoth',
        text: 'The wolf brushes your spear aside and his teeth meet in your breast. But Huan is upon him, and the noise of that fight brings stones down from the falls. Neither hound nor wolf gets up again. Mablung cuts the jewel free, and you raise it, dying, to the King.',
        choices: [
          { text: 'Tell him the quest is done', next: 'end:main' },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Quest of the Silmaril',
        art: 'beren-luthien-huan',
        paragraphs: [
          'They carry him home by torchlight, and Lúthien is waiting under the trees. She asks one thing of him: that he not go on without her. And in the halls of the dead, against all custom, he waits.',
          'She follows him there, and kneels before Mandos, and sings of the sorrow of both their peoples. The judge of the dead has heard every plea there is. This is the only one that has ever changed his mind.',
          'So they are given a second life, a short one, and they take it gladly. Where it ended, nobody knows.',
        ],
      },
      peace: {
        title: 'The Green Isle',
        art: 'melian-beren-luthien',
        paragraphs: [
          'The Adurant runs on either side of the island, and no war comes there. You have two hands, and she is beside you.',
          'It is a quiet tale, and the minstrels do not care for it. You find that you do not mind.',
        ],
      },
    },
  },
  luthien: {
    id: 'luthien',
    name: 'Lúthien',
    epithet: 'Tinúviel, the Nightingale',
    battle: {
      enemy: 'Sauron',
      player: 'luthien-huan',
      foe: 'sauron-werewolf',
      might: [14, 20],
      specials: ['Song of Power', 'Dance of Enchantment'],
      win: 5,
      lose: 15,
    },
    chapters: [
      // 0
      {
        place: 'Doriath',
        art: 'luthien-doriath',
        text: 'In the enchanted forests of Doriath, Lúthien dances beneath the moon. She has yet to meet Beren, but fate is already weaving their paths together.',
        choices: [
          { text: 'Continue dancing in the moonlight', next: 1 },
          { text: 'Return to Menegroth', next: 2 },
        ],
      },
      // 1
      {
        place: 'Forest Glade',
        art: 'luthien-doriath2',
        text: 'As Lúthien dances, she hears a strange voice singing in the distance. It is Beren, a mortal man who has wandered into her realm. Their eyes meet, and destiny is set in motion.',
        choices: [
          { text: 'Help Beren escape the hunters', next: 3 },
        ],
      },
      // 2
      {
        place: 'Menegroth',
        art: 'Menegroth',
        text: 'In the halls of Menegroth, King Thingol learns of Beren and Lúthien’s love. Enraged, he demands a Silmaril from Morgoth’s crown as bride-price, hoping to send Beren to his death.',
        choices: [
          { text: 'Bow to your father’s judgment, and wait', next: 14 },
          { text: 'Defy your father openly', next: 4 },
        ],
      },
      // 3
      {
        place: 'Tol-in-Gaurhoth',
        art: 'tol-in-gauroth',
        text: 'Learning that Beren has been captured by Sauron, Lúthien escapes her confinement in Doriath. She makes her way to Sauron’s isle, where dark powers hold dominion.',
        choices: [
          { text: 'Confront Sauron', next: 'battle' },
        ],
      },
      // 4
      {
        place: 'Hírilorn',
        art: 'luthien-doriath2',
        text: 'Defying her father openly brings swift consequences. Thingol orders her confined to a house high in the branches of Hírilorn, but Lúthien’s determination cannot be contained.',
        choices: [
          { text: 'Use your magic to escape', next: 3 },
        ],
      },
      // 5
      {
        place: 'Dungeon of Tol-in-Gaurhoth',
        art: 'luthien-saves-beren',
        text: 'With Sauron defeated and his tower fallen, Lúthien finds Beren in the dungeons. Together with Huan, the great wolfhound, they prepare for their next challenge.',
        choices: [
          { text: 'Journey towards Angband', next: 6 },
        ],
      },
      // 6
      {
        place: 'Anfauglith',
        art: 'Anfauglith',
        text: 'Crossing the vast plain before Angband, Lúthien, Beren, and Huan devise their plan. They must somehow bypass Morgoth’s defenses and reach the Iron Crown itself.',
        choices: [
          { text: 'Use song and enchantment to enter', next: 7 },
          { text: 'Attempt to sneak in through stealth', next: 7 },
        ],
      },
      // 7
      {
        place: 'Angband',
        art: 'luthien-beren-angband',
        text: 'Through Lúthien’s power and enchantment, they enter Morgoth’s fortress. In his great hall, the Dark Lord himself sits upon his throne, intrigued by Lúthien’s dance.',
        choices: [
          { text: 'Dance before Morgoth', next: 8 },
        ],
      },
      // 8
      {
        place: 'Morgoth’s Throne',
        art: 'luthien-sings-to-morgoth',
        text: 'Lúthien’s dance entrances Morgoth and his entire court. As her spell takes hold, the Dark Lord’s eyelids grow heavy with sleep. This is their moment.',
        choices: [
          { text: 'Complete the enchantment', next: 9 },
        ],
      },
      // 9
      {
        place: 'Victory',
        art: 'beren-cuts-silmaril',
        text: 'As Morgoth slumbers, Beren cuts a Silmaril from his crown. The jewel blazes with holy light in his hand. But greed takes him, and he attempts to take another...',
        choices: [
          { text: 'Try to stop Beren', next: 10 },
        ],
      },
      // 10
      {
        place: 'Morgoth Awakens',
        art: 'greedy-beren',
        text: 'The knife slips, cutting Morgoth’s cheek. The Dark Lord’s eyes snap open, and his roar of fury shakes the very foundations of Angband. The spell is broken. Take flight!',
        choices: [
          { text: 'Flee with Beren', next: 11 },
        ],
      },
      // 11
      {
        place: 'Gates of Angband',
        art: 'Carcharoth',
        text: 'Racing through the halls of Angband, they reach the gates. But there waits Carcharoth, the mightiest of all wolves. The Silmaril blazes in Beren’s hand.',
        choices: [
          { text: 'Try to pass the wolf', next: 12 },
        ],
      },
      // 12
      {
        place: 'Carcharoth’s Challenge',
        art: 'carcharoth-rage',
        text: 'Beren holds up the Silmaril, hoping to terrify the wolf with its holy light. But Carcharoth, maddened by Morgoth’s evil and his own rage, bites off Beren’s hand, swallowing both it and the Silmaril.',
        choices: [
          { text: 'Escape while the wolf writhes in pain', next: 13 },
        ],
      },
      // 13
      {
        place: 'The Flight',
        art: 'beren-luthien-huan-escape',
        text: 'As Carcharoth runs wild with pain from the burning Silmaril within him, Lúthien tends to Beren’s grievous wound. Behind them, Morgoth’s armies pour forth from Angband. They must flee quickly.',
        choices: [
          { text: 'Sing over the wound', next: 'end:main' },
        ],
      },
      // 14
      {
        place: 'Menegroth',
        art: 'Menegroth2',
        text: 'You wait, and the days pass, and then a weight of horror falls upon your heart. Your mother tells you what you already know: Beren lies in the pits of Sauron, without hope of rescue. You will not wait any longer.',
        choices: [
          { text: 'Follow him', next: 3 },
        ],
      },
      // 15
      {
        place: 'Tol-in-Gaurhoth',
        art: 'sauron-luthien',
        text: 'You falter before the menace in his eyes, and Sauron springs. But as he comes you cast a fold of your dark cloak across his face, and drowsiness takes him for a moment, and Huan has him by the throat. You offer him a choice: give up the tower, or crawl back to Angband and explain himself.',
        choices: [
          { text: 'Open the pits', next: 5 },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Release from Bondage',
        art: 'melian-beren-luthien',
        paragraphs: [
          'The Eagles find them before the armies do, and set them down at the edge of Doriath. For days she does not know if he will live. Then one morning he opens his eyes, and there are leaves above him, and she is singing.',
          'There is a hunt still to come, and a death, and one more song. She will give up forever for him, and never once wish it back.',
          'The Elves have many sad stories from those years. This is the one they ask for when they want to be glad.',
        ],
      },
    },
  },
  thingol: {
    id: 'thingol',
    name: 'Thingol',
    epithet: 'King of Doriath',
    chapters: [
      // 0
      {
        place: 'Menegroth',
        art: 'Menegroth',
        text: 'You are Elu Thingol, King of Doriath, ruler of the Thousand Caves in the heart of Beleriand. With your queen Melian the Maia, you have long kept your realm hidden behind the Girdle of Enchantment, untouched by the wars of the Noldor and Morgoth’s shadow. But now the world grows darker, and change comes even to Doriath.',
        choices: [
          { text: 'Hold council with Melian and your advisors', next: 1 },
          { text: 'Send scouts to learn of the outside world', next: 2 },
        ],
      },
      // 1
      {
        place: 'Throne Room of Doriath',
        art: 'thingol-throne',
        text: 'You gather your court in Menegroth. Melian speaks of visions—of coming sorrow, of the Silmarils, and the wars beyond your borders. Some urge caution, others isolation. But soon, your realm will face its own trials, for a mortal man named Beren has entered your lands—and your daughter Lúthien’s heart.',
        choices: [
          { text: 'Have Beren brought before your throne', next: 3 },
        ],
      },
      // 2
      {
        place: 'Borders of Doriath',
        art: 'Neldoreth',
        text: 'Your scouts return with troubling news. The lands beyond your borders burn. The Noldor fight desperately against Morgoth’s armies. Many realms have fallen, and your isolation may no longer be enough. You begin to consider whether Doriath should stay hidden or take a more active role.',
        choices: [
          { text: 'Maintain Doriath’s secrecy and defense', next: 1 },
        ],
      },
      // 3
      {
        place: 'Menegroth',
        art: 'thingol-throne',
        text: 'You meet Beren, a mortal man, who claims to love your daughter. Outraged, you challenge him to retrieve a Silmaril from Morgoth’s iron crown as bride-price, thinking it an impossible task. Yet Beren accepts. Melian warns you: ‘This doom you shape for others shall shape your own fate.’',
        choices: [
          { text: 'Ignore Melian’s warning', next: 4 },
          { text: 'Begin to worry about the future', next: 5 },
        ],
      },
      // 4
      {
        place: 'Doriath',
        art: 'Doriath',
        text: 'Time passes. To your amazement Beren returns, grievously wounded, and in the end a Silmaril lies in your hand. Your scorn turns to awe, but the jewel wakes a terrible desire in you. You bid the Dwarves of Nogrod set it in the Nauglamír, the Necklace of the Dwarves. This will cost you dearly.',
        choices: [
          { text: 'Demand the Dwarves return the finished work', next: 6 },
        ],
      },
      // 5
      {
        place: 'Menegroth',
        art: 'Menegroth',
        text: 'Your dreams are troubled, and Melian grows distant. You begin to suspect that the Silmaril is not a blessing, but a curse. Still, you cannot part with it. When the Dwarves complete their work and behold the necklace set with the holy gem, their greed is kindled.',
        choices: [
          { text: 'Confront the Dwarves over the ownership', next: 6 },
        ],
      },
      // 6
      {
        place: 'Menegroth',
        art: 'Menegroth3',
        text: 'You deny the Dwarves’ claim, enraging them. They attack you in your own halls, and though you slay some with your own blade, you fall beneath their axes. The halls of Menegroth echo with cries of betrayal. Melian, stricken with grief, departs from the world, and the Girdle of Doriath fades.',
        choices: [
          { text: 'Let your tale end', next: 'end:main' },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Fall of the Hidden King',
        art: 'ruins-menegroth',
        paragraphs: [
          'So the King of Doriath dies underground, far from the starlight where he first heard a voice singing in the woods. The jewel is the last thing he sees.',
          'Melian sits with him until the torches burn out. When she rises, the Girdle is gone, and there is nothing around Doriath any more but trees.',
        ],
      },
    },
  },
  melian: {
    id: 'melian',
    name: 'Melian',
    epithet: 'The Maia, Queen of Doriath',
    chapters: [
      // 0
      {
        place: 'Gardens of Lórien',
        art: 'melian-lorien',
        text: 'Among the gardens of Lórien in Valinor, you, Melian, sing in the twilight. Your voice carries the wisdom of the Ainur and the beauty of Arda’s first music. The Valar cherish your songs, but there is a yearning in your heart to see the wider world.',
        choices: [
          { text: 'Explore the shores of Middle-earth', next: 1 },
          { text: 'Remain in the service of Irmo', next: 2 },
        ],
      },
      // 1
      {
        place: 'Nan Elmoth',
        art: 'melian-nan-elmoth',
        text: 'In the starlit forests of Nan Elmoth, your song fills the night air. The nightingales gather around you, their voices joining yours. Suddenly, a figure emerges from the shadows—Elwë, lord of the Teleri, drawn by your enchanting melody. Time stands still as your eyes meet.',
        choices: [
          { text: 'Approach the elven lord', next: 3 },
        ],
      },
      // 2
      {
        place: 'Halls of Ilmarin',
        art: 'melian-halls-of-illmarin',
        text: 'You remain in Valinor, serving in the gardens of Lórien. The years pass in bliss under the light of the Two Trees, yet dreams often come to you of unwalked shores and unsung songs. Until one day, a summons arrives from Manwë himself.',
        choices: [
          { text: 'Answer the summons', next: 4 },
        ],
      },
      // 3
      {
        place: 'First Meeting',
        art: 'melian-thingol-meeting',
        text: 'You approach Elwë, your divine light softened to not overwhelm him. For days that stretch into years, you both stand transfixed, wrapped in love’s first embrace. When you finally awaken from this trance, the world has changed—his people have mostly departed West without him.',
        choices: [
          { text: 'Stay with Elwë in Middle-earth', next: 5 },
        ],
      },
      // 4
      {
        place: 'Halls of Manwë',
        art: 'Halls-of-Manwe',
        text: 'In the highest halls of Taniquetil, Manwë speaks of a purpose for you beyond Valinor. ‘The Children of Ilúvatar will need guidance,’ he says. ‘And you, Melian, might find what your heart seeks in the eastern lands.’ His words confirm what you have long felt.',
        choices: [
          { text: 'Journey to Middle-earth', next: 1 },
        ],
      },
      // 5
      {
        place: 'Founding of Doriath',
        art: 'Doriath',
        text: 'With Elwë—now called Thingol in the Sindarin tongue—you establish a realm in the great forests. Your wisdom and his leadership draw many of the Sindar to your protection. But darkness grows beyond your borders, and you foresee threats that will come.',
        choices: [
          { text: 'Raise a girdle of enchantment', next: 6 },
          { text: 'Build strength through alliances', next: 7 },
        ],
      },
      // 6
      {
        place: 'The Girdle of Melian',
        art: 'Girdle-of-Melian',
        text: 'Drawing upon your power as a Maia, you weave an enchantment around the borders of your realm—the Girdle of Melian. A maze of shadows and dreams that confounds all who would enter unbidden. Doriath becomes an island of safety in a darkening world.',
        choices: [
          { text: 'Guide the realm from Menegroth', next: 8 },
        ],
      },
      // 7
      {
        place: 'Council with the Dwarves',
        art: 'Menegroth2',
        text: 'Thingol forges an alliance with the Dwarves of Nogrod and Belegost. They bring their craft to help build the underground halls of Menegroth, the Thousand Caves. Their skill married with your vision creates a wonder of the age—carved in the likeness of forests above.',
        choices: [
          { text: 'Oversee the completion of Menegroth', next: 8 },
        ],
      },
      // 8
      {
        place: 'Menegroth',
        art: 'Menegroth3',
        text: 'From the Thousand Caves, you and Thingol rule Doriath. The years pass in relative peace behind your protective enchantment. A daughter is born to you—Lúthien, fairest of all the Children of Ilúvatar. But beyond your borders, Morgoth’s shadow lengthens.',
        choices: [
          { text: 'Counsel caution to Thingol', next: 9 },
          { text: 'Prepare Lúthien for her destiny', next: 10 },
        ],
      },
      // 9
      {
        place: 'Throne Room of Doriath',
        art: 'thingol-throne',
        text: 'You advise Thingol against involvement in the wars of the Noldor, foreseeing much sorrow to come. ‘Their pride will be their undoing,’ you warn. Your husband heeds your counsel in part, but his own pride grows with his power, and he begins to covet treasures that will lead to ruin.',
        choices: [
          { text: 'Try to temper Thingol’s pride', next: 11 },
        ],
      },
      // 10
      {
        place: 'Gardens of Menegroth',
        art: 'melian-luthien',
        text: 'You watch Lúthien grow into her power, teaching her songs and enchantments. In secret, you glimpse fragments of her fate—a mortal love, a quest beyond hope, and a choice that will echo through the ages. You keep these visions close, knowing some paths must be walked alone.',
        choices: [
          { text: 'Trust in Lúthien’s strength', next: 11 },
        ],
      },
      // 11
      {
        place: 'Chamber of Counsel',
        art: 'silmaril-melian',
        text: 'The Silmaril has come to Doriath, won by Beren and Lúthien at terrible cost. You perceive the doom it carries—the oath of Fëanor’s sons will not be denied. ‘Send it away,’ you plead with Thingol. But the jewel has captured his heart, and he will not listen.',
        choices: [
          { text: 'Accept that some fates cannot be changed', next: 12 },
        ],
      },
      // 12
      {
        place: 'Ruins of Menegroth',
        art: 'ruins-menegroth',
        text: 'Thingol is slain, betrayed by the dwarven craftsmen he hired to set the Silmaril in the Nauglamír. Grief overwhelms you, and as your concentration falters, the Girdle of Melian begins to dissolve. The protection that has kept Doriath safe for centuries fades.',
        choices: [
          { text: 'Depart Middle-earth forever', next: 13 },
          { text: 'Seek out Lúthien one last time', next: 14 },
        ],
      },
      // 13
      {
        place: 'Shores of Valinor',
        art: 'melian-valinor',
        text: 'Your time in Middle-earth is ended. You return to Valinor, bearing the wisdom and grief of centuries among the mortal lands. In the Gardens of Lórien, you sing once more, but your songs now carry the depths of love and loss that only experience could teach.',
        choices: [
          { text: 'Find peace in Valinor', next: 'end:main' },
        ],
      },
      // 14
      {
        place: 'Tol Galen',
        art: 'melian-beren-luthien',
        text: 'You find Lúthien and Beren living in mortal happiness on the green isle of Tol Galen. Though the shadow of mortality now lies upon your daughter, there is joy in her eyes. You embrace her one final time, imparting your last blessing before returning to Valinor alone.',
        choices: [
          { text: 'Return to Valinor with memories to treasure', next: 'end:main' },
        ],
      },
    ],
    endings: {
      main: {
        title: 'Melian’s Return',
        art: 'melian-valinor',
        paragraphs: [
          'No one in Doriath sees her go. She is simply not there any longer, and in the gardens of Lórien, under the trees where she first sang, the nightingales fall quiet to listen.',
          'She has loved a king, and buried him, and lost a daughter to a road that even the Maiar cannot walk.',
          'Yet through Lúthien something of her remains among Elves and Men, and it will touch the ages of the world to come.',
        ],
      },
    },
  },
  tuor: {
    id: 'tuor',
    name: 'Tuor',
    epithet: 'Messenger of Ulmo',
    battle: {
      enemy: 'The Host of Morgoth',
      player: 'Tuor',
      foe: 'Orcs2',
      might: [15, 21],
      specials: ['Dramborleg', 'Ulmo’s Grace'],
      win: 18,
      lose: 20,
    },
    chapters: [
      // 0
      {
        place: 'Androth',
        art: 'Ered-Wethrin',
        text: 'You are Tuor, son of Huor, raised by Grey-elves in the caves of Androth after your parents’ death. In a dream, Ulmo, Lord of Waters, appears to you and urges you to leave your hiding place and seek the hidden city of Gondolin.',
        choices: [
          { text: 'Follow Ulmo’s call', next: 1 },
          { text: 'First seek more knowledge from the Elves', next: 2 },
        ],
      },
      // 1
      {
        place: 'Vinyamar',
        art: 'melian-valinor',
        text: 'You follow Ulmo’s guidance to the abandoned halls of Vinyamar by the sea. There you find the armor and sword that Turgon left behind on Ulmo’s command. As you stand at the shore, Ulmo speaks to you directly from the waves.',
        choices: [
          { text: 'Receive Ulmo’s message', next: 3 },
        ],
      },
      // 2
      {
        place: 'Grey-elves’ Camp',
        art: 'Neldoreth',
        text: 'You seek advice from the Elves who raised you. They tell you the tale of Gondolin’s founding and how its location is kept secret, even from most Elves. An elder Elf mentions that Ulmo often communicates through dreams to those chosen for great fates.',
        choices: [
          { text: 'Journey to Vinyamar', next: 1 },
        ],
      },
      // 3
      {
        place: 'Ulmo’s Command',
        art: 'Tuor',
        text: 'Ulmo rises from the sea, majestic and awe-inspiring. He gives you a mission to warn Gondolin of its coming fall and to bear his message to King Turgon. A mist rises from the sea, and from it steps an Elf named Voronwë.',
        choices: [
          { text: 'Travel with Voronwë to Gondolin', next: 4 },
        ],
      },
      // 4
      {
        place: 'Journey through Beleriand',
        art: 'Araman',
        text: 'You and Voronwë travel through dangerous lands. Voronwë, a survivor of one of Turgon’s failed voyages to Valinor, knows hidden paths. Winter comes, and you must be cautious to avoid Morgoth’s spies.',
        choices: [
          { text: 'Take the northern path through the mountains', next: 5 },
          { text: 'Follow the waterways protected by Ulmo', next: 6 },
        ],
      },
      // 5
      {
        place: 'Echoriath',
        art: 'Ered-Wethrin',
        text: 'You choose the perilous northern passage through the Encircling Mountains. The cold is bitter and the trails treacherous. As you push through a snowstorm, you feel the presence of something evil following you...',
        choices: [
          { text: 'Prepare to defend yourselves', next: 7 },
          { text: 'Try to escape by taking shelter', next: 8 },
        ],
      },
      // 6
      {
        place: 'The Hidden Way',
        art: 'Neldoreth',
        text: 'You follow rivers that Ulmo has blessed with his protective power. The waters lead you to the Encircling Mountains, where you discover signs that only those who know may interpret—marks leading to the Hidden Way to Gondolin.',
        choices: [
          { text: 'Follow the signs toward the Hidden City', next: 9 },
        ],
      },
      // 7
      {
        place: 'Ambush',
        art: 'balrog',
        text: 'You and Voronwë prepare for battle as a group of orcs led by a Balrog approaches. The situation seems hopeless, but just as the attack begins, you hear trumpets sounding. Gondolin’s guards have spotted you and arrive to aid you.',
        choices: [
          { text: 'Meet the guards of Gondolin', next: 9 },
        ],
      },
      // 8
      {
        place: 'Ice Cave',
        art: 'Araman',
        text: 'You take shelter in an ice cave deep in the mountain pass. For days, you wait out the storm and the threat that stalks you. When the calm returns, you continue your journey, more cautious than before. Eventually, you reach a hidden valley leading deeper into the mountains.',
        choices: [
          { text: 'Follow the hidden valley', next: 9 },
        ],
      },
      // 9
      {
        place: 'Gates of Gondolin',
        art: 'tuor-gondolin2',
        text: 'The guards lead you through the final tunnel, and suddenly the world opens into a wide valley. In the center, on a stone hill, stands Gondolin—the Hidden City—gleaming white in the sunlight. You stand in awe of its beauty and majesty.',
        choices: [
          { text: 'Enter the Hidden City', next: 10 },
        ],
      },
      // 10
      {
        place: 'Turgon’s Hall',
        art: 'Menegroth',
        text: 'You are brought before King Turgon in his marble tower. Clad in Ulmo’s armor, you deliver the Lord of Waters’ warning—the city must be abandoned before it falls. Turgon is skeptical, his trust in the city’s secrecy strong. He allows you to stay but rejects the warning.',
        choices: [
          { text: 'Argue more strongly for Ulmo’s warning', next: 11 },
          { text: 'Accept Turgon’s decision and remain in the city', next: 12 },
        ],
      },
      // 11
      {
        place: 'Council Chamber',
        art: 'thingol-throne',
        text: 'You passionately plead your case to Turgon and his council, describing Ulmo’s vision of the city’s doom in detail. While some members begin to listen, Turgon remains unmoved. Maeglin, the king’s nephew, argues strongly against you and holds great influence.',
        choices: [
          { text: 'Stay in the city nonetheless', next: 12 },
        ],
      },
      // 12
      {
        place: 'Streets of Gondolin',
        art: 'Gondolin',
        text: 'Accepting your failure to convince Turgon, you settle in the Hidden City. You are welcomed into the House of the King’s Eagles and become a respected member of the society. It is here you first meet Idril Celebrindal, the king’s daughter, whose beauty and wisdom captivate your heart.',
        choices: [
          { text: 'Seek Idril’s friendship', next: 13 },
        ],
      },
      // 13
      {
        place: 'Fountain of the Eagles',
        art: 'tuor-gondolin',
        text: 'You and Idril often meet at the Fountain of the Eagles, sharing thoughts about the world beyond. She listens to your tales of Ulmo’s vision and also fears for Gondolin’s future. Your friendship deepens into love, to Maeglin’s silent fury, who secretly desires Idril himself.',
        choices: [
          { text: 'Propose to Idril', next: 14 },
        ],
      },
      // 14
      {
        place: 'The Wedding',
        art: 'court-of-finwe',
        text: 'Against all odds, Turgon allows your marriage. It is only the second time that one of the Edain has wed one of the Eldar. The celebrations last for days, but Maeglin refuses to attend, and his hatred for you grows in silence.',
        choices: [
          { text: 'Build a life with Idril in Gondolin', next: 15 },
        ],
      },
      // 15
      {
        place: 'Eärendil Is Born',
        art: 'Gondolin',
        text: 'Your son with Idril, Eärendil Half-elven, is born—a child of both Elven and Mortal blood. You sense that his fate will be greater than your own. During these years, Idril secretly constructs an escape tunnel, driven by her foresight and fear.',
        choices: [
          { text: 'Help Idril with the secret tunnel', next: 16 },
        ],
      },
      // 16
      {
        place: 'The Hidden Tunnel',
        art: 'Ered-Wethrin',
        text: 'You and Idril secretly work on the underground passage from your house to a hidden exit beyond the city walls. Only your most trusted friends know of the project. Meanwhile, you train the city’s defenders, preparing them for the battle you know will come.',
        choices: [
          { text: 'Prepare for the city’s defense', next: 17 },
        ],
      },
      // 17
      {
        place: 'City Defenses',
        art: 'Orcs',
        text: 'Years pass in relative peace, but you and Idril remain watchful. You help strengthen the city’s defenses and lead the House of the White Eagles. As festival fires are lit to celebrate the Summer Gate, a storm rises from the north. From the darkness come Morgoth’s armies, led by dragons and Balrogs.',
        choices: [
          { text: 'Fight your way to Idril', next: 'battle' },
        ],
      },
      // 18
      {
        place: 'The walls of Gondolin',
        art: 'Orcs2',
        text: 'You reach your own door as Maeglin has laid hands on Idril and the child. You fight him upon the walls, high above the burning city, and only one of you comes down by the stair.',
        choices: [
          { text: 'Lead them to the hidden way', next: 19 },
        ],
      },
      // 19
      {
        place: 'Cirith Thoronath',
        art: 'fingolfin-defeat',
        text: 'You bring what is left of the people of Gondolin down the hidden way and up into the high pass. There a Balrog waits in ambush. Glorfindel turns back alone to meet it, so that the rest of you may pass, and both of them go over the edge together. Behind you there is only smoke.',
        choices: [
          { text: 'Go down towards the Sea', next: 'end:main' },
        ],
      },
      // 20
      {
        place: 'The walls of Gondolin',
        art: 'Orcs2',
        text: 'The press is too great, and you are driven back street by street, bleeding. When you come to your own door at last, Idril is already on the threshold with a sword in her hand and the child behind her. She has held Maeglin off long enough. Together you cast him from the walls.',
        choices: [
          { text: 'Lead them to the hidden way', next: 19 },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Road to the Sea',
        art: 'melian-valinor',
        paragraphs: [
          'Tuor and Idril bring the remnant of Gondolin to the Mouths of Sirion, and there they dwell beside the water, and Eärendil grows up within the sound of the waves.',
          'When Tuor begins to grow old, the longing for the Sea grows too strong for him. He builds a ship, and he and Idril sail it into the west, and no one brings back word of them.',
          'But the Elves have a song in which he is counted as one of their own, the only mortal who ever was.',
        ],
      },
    },
  },
  ecthelion: {
    id: 'ecthelion',
    name: 'Ecthelion',
    epithet: 'Lord of the Fountain',
    battle: {
      enemy: 'Gothmog',
      player: 'Ecthelion',
      foe: 'battle-balrog',
      might: [17, 23],
      specials: ['Silver Blade', 'Spike of the Helm'],
      win: 16,
      lose: 18,
    },
    chapters: [
      // 0
      {
        place: 'Gondolin',
        art: 'Gondolin',
        text: 'You are Ecthelion, Lord of the House of the Fountain and one of King Turgon’s mightiest warriors. In the hidden city of Gondolin, you serve as the guard of the Seventh Gate, the Gate of Steel. Your flute music and silver helm are known throughout the city.',
        choices: [
          { text: 'Perform your duties as a guard', next: 1 },
          { text: 'Take part in the city council', next: 2 },
        ],
      },
      // 1
      {
        place: 'House of the Fountain',
        art: 'Ecthelion',
        text: 'Your house trains diligently in the arts of war, with the spear as its favored weapon. The peace of the city has lasted for hundreds of years, but you feel danger is never far off. Your warriors are among the most disciplined in Gondolin, always ready to answer the call of the drums.',
        choices: [
          { text: 'Lead your warriors in drills', next: 3 },
        ],
      },
      // 2
      {
        place: 'Hall of Turgon',
        art: 'Menegroth',
        text: 'In the king’s council, troubling reports are discussed. Maeglin, the king’s nephew, argues for increased isolation, while Tuor, the human messenger from Ulmo, warns that the city must prepare for a coming attack. Turgon’s faith in the city’s secrecy remains unshaken.',
        choices: [
          { text: 'Support Tuor’s warnings', next: 4 },
          { text: 'Trust in Gondolin’s defenses', next: 5 },
        ],
      },
      // 3
      {
        place: 'Training Grounds',
        art: 'Ecthelion',
        text: 'You and Glorfindel of the House of the Golden Flower lead your warriors in joint drills. Your friendship and rivalry are legendary in the city. Despite the long peace, you keep your warriors sharp, driven by a sense of looming danger that never leaves you.',
        choices: [
          { text: 'Prepare the city’s defenses', next: 6 },
        ],
      },
      // 4
      {
        place: 'Secret Council',
        art: 'Menegroth3',
        text: 'You, Tuor, and a few others meet in secret to discuss the city’s future. You support Tuor’s proposal to prepare for evacuation but acknowledge that the king will never abandon the city willingly. You begin planning quietly for the dark day that may come.',
        choices: [
          { text: 'Expand the guard posts outside the city', next: 5 },
        ],
      },
      // 5
      {
        place: 'City Walls',
        art: 'tuor-gondolin2',
        text: 'You inspect the city’s fortifications. Gondolin’s walls are strong and its location secret, but Morgoth’s hatred is relentless. You suspect that treachery, not force, will be the city’s undoing. Your suspicions fall on Maeglin, whose eyes often linger on Idril with unsettling intensity.',
        choices: [
          { text: 'Speak to Tuor about your suspicions', next: 7 },
        ],
      },
      // 6
      {
        place: 'Preparations',
        art: 'Ecthelion',
        text: 'You quietly prepare your house for any eventuality. Weapons are sharpened, supplies stored, and escape routes memorized. Other house leaders follow your example, while some citizens view your actions as unnecessary. Turgon notices your efforts but does not interfere.',
        choices: [
          { text: 'Continue your quiet preparations', next: 8 },
        ],
      },
      // 7
      {
        place: 'Tuor’s House',
        art: 'tuor-gondolin2',
        text: 'You and Tuor share your concerns. He agrees with your suspicions about Maeglin and reveals that he and Idril have constructed a secret escape route from the city. You make a silent pact—should the worst come, you will protect the retreat while Tuor leads the people to safety.',
        choices: [
          { text: 'Investigate the mountain passage', next: 9 },
        ],
      },
      // 8
      {
        place: 'Midsummer Festival',
        art: 'tuor-gondolin',
        text: 'During the city’s midsummer celebration, a sense of unease spreads. Maeglin has been absent for weeks and has recently returned without explanation. Your instincts tell you something is wrong. As night falls, you notice an ominous red glow from the northern mountains.',
        choices: [
          { text: 'Raise the alarm', next: 10 },
        ],
      },
      // 9
      {
        place: 'The Hidden Tunnel',
        art: 'Ered-Wethrin',
        text: 'You examine the secret path that Idril prepared. It leads through a hidden cleft in the mountain behind her house to a concealed trail that eventually reaches Cirith Thoronath, the Eagle’s Cleft. It is narrow and dangerous, but the only escape if the city falls.',
        choices: [
          { text: 'Return to the city', next: 8 },
        ],
      },
      // 10
      {
        place: 'Attack on Gondolin',
        art: 'Orcs',
        text: 'The alarm sounds through the city as Morgoth’s armies pour into the hidden valley. Led by Balrogs, dragons, and orcs, they break through the outer defenses. You swiftly rally the House of the Fountain, knowing this is the day long feared.',
        choices: [
          { text: 'Lead the defense at the Gate of Steel', next: 11 },
        ],
      },
      // 11
      {
        place: 'Defense of the Gate of Steel',
        art: 'Orcs2',
        text: 'At the Seventh Gate, you make a heroic stand. Your spear flashes in the firelight as you slay orc after orc. For a time, your position holds, but more of the enemy continue to pour in. A blast of dragon fire forces you to retreat inward.',
        choices: [
          { text: 'Retreat to the city center', next: 12 },
        ],
      },
      // 12
      {
        place: 'The Square of the King',
        art: 'Orcs',
        text: 'The battle now rages in the streets. You lead your warriors to the Square of the King, where the great fountain plays. Here you make your last stand, knowing Tuor is guiding civilians to the escape tunnel. You see Glorfindel leading a group across the square, pursued by a Balrog.',
        choices: [
          { text: 'Guard the retreat', next: 13 },
          { text: 'Help Glorfindel', next: 14 },
        ],
      },
      // 13
      {
        place: 'Idril’s Escape Route',
        art: 'tuor-gondolin',
        text: 'You choose to protect the fleeing civilians, fighting against overwhelming odds. Your warriors fall one by one, but thanks to your sacrifice, hundreds reach safety. As enemies draw nearer, you make your final stand at the entrance to the escape route.',
        choices: [
          { text: 'Confront Gothmog', next: 15 },
        ],
      },
      // 14
      {
        place: 'Glorfindel’s Duel',
        art: 'balrog',
        text: 'You rush to aid your friend Glorfindel, who is battling a mighty Balrog. Together, you drive the creature to the edge of the city. In the struggle, Glorfindel sacrifices himself to drag the Balrog off the cliff. With a heavy heart, you must leave your fallen friend to face the next threat.',
        choices: [
          { text: 'Confront Gothmog', next: 15 },
        ],
      },
      // 15
      {
        place: 'The Fountain of the King',
        art: 'battle-balrog',
        text: 'Beside the great fountain you face Gothmog, Lord of Balrogs. His fiery sword and whip make him Morgoth’s most terrifying warrior. Surrounded by fire and destruction, you ready yourself for your final battle, determined that this enemy will not pass.',
        choices: [
          { text: 'Fight Gothmog', next: 'battle' },
        ],
      },
      // 16
      {
        place: 'The Final Battle',
        art: 'balrog',
        text: 'You strike at Gothmog with your spear, but the Balrog parries your blows. His whip crushes your silver helm and you are wounded. With a final, daring move, you throw yourself at him. The spike of your helm pierces his chest deeply, but he seizes you.',
        choices: [
          { text: 'Use your last strength', next: 17 },
        ],
      },
      // 17
      {
        place: 'The King’s Fountain',
        art: 'balrog',
        text: 'In a final desperate act, you wrap your legs around Gothmog and pull him with you into the deep waters of the fountain. The Balrog, weighed down by your silver armor and pierced by your helm, cannot escape. In the cool embrace of the water, his fiery body is quenched, and you both sink into the depths.',
        choices: [
          { text: 'Let the waters close', next: 'end:main' },
        ],
      },
      // 18
      {
        place: 'The Fountain of the King',
        art: 'battle-balrog',
        text: 'Your sword-arm hangs useless, and your shield is long gone. Gothmog stands over Tuor, who has fallen, and lifts his whip for the last stroke. You have nothing left to fight with but the spike upon your helm, and the deep water behind him.',
        choices: [
          { text: 'Throw yourself upon him', next: 17 },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Fountain of the King',
        art: 'tuor-gondolin',
        paragraphs: [
          'The water of the fountain boils, and is still. Neither the Lord of Balrogs nor the Lord of the Fountain rises from it.',
          'Tuor is alive to see it, and Idril’s way lies open. When the fugitives look back from the hills, the tower of the King has already fallen.',
          'Long after, a tower in the White City of Gondor is named for a later Ecthelion. But this was the first to bear the name in glory.',
        ],
      },
    },
  },
  azaghal: {
    id: 'azaghal',
    name: 'Azaghal',
    epithet: 'Lord of Belegost',
    battle: {
      enemy: 'Glaurung',
      player: 'Azaghal',
      foe: 'Glaurung',
      might: [15, 21],
      specials: ['Dwarven Axe', 'Dragon’s Bane'],
      win: 3,
      lose: 4,
    },
    chapters: [
      // 0
      {
        place: 'Belegost',
        art: 'azaghal2',
        text: 'Azaghal, Lord of Belegost, receives word that Morgoth’s armies are marching. The Dwarves must decide their course of action.',
        choices: [
          { text: 'March to war and support the Elves', next: 1 },
          { text: 'Stay in Belegost and fortify against invasion', next: 2 },
        ],
      },
      // 1
      {
        place: 'Nirnaeth Arnoediad',
        art: 'azaghal',
        text: 'Azaghal and his dwarves arrive at the battlefield. Their iron-clad warriors charge against Morgoth’s forces, wielding axes and fire.',
        choices: [
          { text: 'Engage Glaurung, the Father of Dragons', next: 'battle' },
        ],
      },
      // 2
      {
        place: 'Belegost',
        art: 'Belegost',
        text: 'The dwarves remain in their mountain halls, avoiding destruction but forsaking their allies. Belegost is spared, but at what cost?',
        choices: [
          { text: 'Bar the doors', next: 'end:spared' },
        ],
      },
      // 3
      {
        place: 'Nirnaeth Arnoediad',
        art: 'Glaurung2',
        text: 'The dragon comes down on him with all its weight. Under it, in the dark, Azaghal finds the soft place he was looking for, and his knife goes in to the hilt. Glaurung screams and runs, and his brood runs after him.',
        choices: [
          { text: 'Let the tale end', next: 'end:main' },
        ],
      },
      // 4
      {
        place: 'Nirnaeth Arnoediad',
        art: 'Nirnaeth-Arnoediad',
        text: 'Glaurung strikes Azaghal down and crawls over him. But the masks of the Dwarves can bear the fire, and his warriors stand in a ring about their lord, hewing at the dragon until even his armour is no defence and he turns away.',
        choices: [
          { text: 'Let the tale end', next: 'end:main' },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Lord of Belegost',
        art: 'azaghal-defeat',
        paragraphs: [
          'The Dwarves put down their axes in the middle of the battle and lift up their lord. Then they walk home, slowly, singing for him as they would have done under their own mountain.',
          'They do not look to left or right. On all that field, not one enemy steps into their path.',
        ],
      },
      spared: {
        title: 'The Barred Doors',
        art: 'Belegost',
        paragraphs: [
          'The doors of Belegost are shut, and no dragon comes to them that year. Under the mountain the hammers go on.',
          'But far away on Anfauglith there is no one with a mask of iron to stand before Glaurung, and the sons of Fëanor do not come home.',
        ],
      },
    },
  },
  cirdan: {
    id: 'cirdan',
    name: 'Círdan',
    epithet: 'The Shipwright, Lord of the Falas',
    chapters: [
      // 0
      {
        place: 'The Shores of Belegaer',
        art: 'falas-shore',
        text: 'You are Círdan, of the people of Elwë. When your lord was lost in the woods of Nan Elmoth you searched for him long after others had given up. Now you have come at last to the Sea with the few who stayed beside you, and you are too late. Far out on the water the island that carried your kin to the West is sinking under the edge of the sky.',
        choices: [
          { text: 'Build a ship and follow them, alone if you must', next: 1 },
          { text: 'Stand on the shore and listen', next: 2 },
        ],
      },
      // 1
      {
        place: 'The First Ship',
        art: 'Araman',
        text: 'You have never built a ship before. You build one now, in grief, with your own hands, and push it out into the grey water. Then a voice comes over the waves, or from inside your own heart. It warns you that this small craft cannot bear you over that Sea, and that no ship of yours will be strong enough for many long years.',
        choices: [
          { text: 'Sail on, whatever the voice may say', next: 'end:alone' },
          { text: 'Turn back to the shore', next: 2 },
        ],
      },
      // 2
      {
        place: 'The Promise',
        art: 'falas-shore',
        text: 'You stand in the foam until the light in the West is gone. And it seems to you that you are answered. Wait for your time, you are told, for then your work will be of the greatest worth, and it will be remembered in song for many ages. You do not understand it. But you bow your head, and you stay.',
        choices: [
          { text: 'Build a haven beside the Sea', next: 3 },
        ],
      },
      // 3
      {
        place: 'Brithombar',
        art: 'Alqualonde',
        text: 'Ossë, who rules the waves of this coast, sits on a rock near the land and teaches your people all that he knows of the Sea. Two havens grow, Brithombar and Eglarest, with white quays and lamps in the water. You are called the Falathrim now, the people of the foaming shore, and the ships you build are the first in Middle-earth.',
        choices: [
          { text: 'Go inland, for they say that Elwë has been found', next: 4 },
          { text: 'Stay, and raise a wall about the havens', next: 5 },
        ],
      },
      // 4
      {
        place: 'Menegroth',
        art: 'Menegroth',
        text: 'It is true. Elwë lives, and is called Thingol, and the light of a Maia shines beside him. You bring him pearls from the shallows of Balar, and he gives the greatest of them to the Dwarves who carve his halls. He does not ask why you never sailed. But he holds your hand a long time, and he names you lord of all the coast.',
        choices: [
          { text: 'Return to the havens', next: 5 },
        ],
      },
      // 5
      {
        place: 'The First Siege',
        art: 'Orcs',
        text: 'Then Morgoth comes back to the North, and his Orcs pour down both sides of Doriath. You cannot reach Thingol, and he cannot reach you. They drive you to the very edge of the Sea and shut you in behind your walls. And one night, without a sound, they are gone. They have all marched north, and there is a red light in the sky over Losgar.',
        choices: [
          { text: 'Find out who has come', next: 6 },
        ],
      },
      // 6
      {
        place: 'The Burning Ships',
        art: 'burning-ships-losghar',
        text: 'The Noldor have returned over the Sea. They are mighty, and the Orcs who besieged you lie dead before them. But from the coast comes a darker tale. The ships they burned at Losgar were white, and shaped like swans. They were the ships of Olwë your kinsman, and his people did not give them up willingly.',
        choices: [
          { text: 'Send the rumour to Thingol', next: 7 },
          { text: 'Keep silent, for the Orcs are the nearer enemy', next: 8 },
        ],
      },
      // 7
      {
        place: 'The Anger of Thingol',
        art: 'thingol-throne',
        text: 'Your messengers reach Menegroth, and Thingol asks Finrod and his brothers whether it is so. When he has heard it all, he forbids the tongue of the Noldor in all his realm. You take no joy in it. The dead of Alqualondë are your kin as well, but you have seen what waits in the North, and you will not turn away any help against it.',
        choices: [
          { text: 'Open the havens to Finrod', next: 8 },
        ],
      },
      // 8
      {
        place: 'New Walls',
        art: 'Alqualonde',
        text: 'Finrod of Nargothrond comes to you himself. He asks for nothing, and his masons stay for years. The walls of Brithombar and Eglarest rise higher than before, and on the cape to the west stands a white tower, to keep a watch on the Sea. From the Sea, as it turns out, no enemy ever comes.',
        choices: [
          { text: 'Keep the long watch', next: 9 },
        ],
      },
      // 9
      {
        place: 'The Firth of Drengist',
        art: 'noldor-mithrim',
        text: 'The long peace is broken with fire. Fingolfin is dead, and his son Fingon stands in the plain of Hithlum against an army that is too great for him. A rider reaches you with his horse half dead. The wind is from the south. If you sail tonight, you could be in the Firth of Drengist before the end.',
        choices: [
          { text: 'Sail to the aid of Fingon', next: 10 },
          { text: 'Keep your ships at home, to guard your own', next: 11 },
        ],
      },
      // 10
      {
        place: 'Sails in the North',
        art: 'Ered-Wethrin',
        text: 'You come up the long firth in the grey of the morning with every ship you have. The Elves of the Falas leap ashore in the hour of need and fall on the enemy from the west, and the Orcs break. Fingon’s riders hunt them as far as the Iron Mountains. Fingon finds you afterwards on the beach, seeing to a cracked mast.',
        choices: [
          { text: 'Sail home as his friend', next: 12 },
        ],
      },
      // 11
      {
        place: 'The Smoke in the North',
        art: 'Ered-Wethrin',
        text: 'You keep your ships in harbour and watch the smoke. Fingon holds in the end, without you, and many die who might have lived. He sends no word of reproach. The next time he calls, you have made up your mind before his messenger has finished speaking.',
        choices: [
          { text: 'Send him your people', next: 12 },
        ],
      },
      // 12
      {
        place: 'Unnumbered Tears',
        art: 'Nirnaeth-Arnoediad',
        text: 'You send a great company to the last battle, under the banner of Fingon. Few of them come home. Fingon is dead, and Hithlum is lost. But before the end he had sent his young son to you, to be safe beside the Sea. The boy is called Ereinion. He stands on the quay and asks you when his father is coming.',
        choices: [
          { text: 'Take him into your house', next: 13 },
        ],
      },
      // 13
      {
        place: 'The Fall of the Havens',
        art: 'Orcs2',
        text: 'They come the year after, down through Nevrast and along the rivers. This time they have smiths with them, and makers of fire, and engines that throw stones as large as boats. Your walls were the best that Finrod could build. You stand on them and count the days, and there are not many.',
        choices: [
          { text: 'Bring the people down to the ships', next: 14 },
          { text: 'Hold the walls to the last', next: 15 },
        ],
      },
      // 14
      {
        place: 'Out of the Fire',
        art: 'burning-ships-losghar',
        text: 'There is not room for all. You know that before the first ship is full. You take children first, and then those who can handle a rope, and Ereinion with his father’s eyes. Behind you the towers come down into the harbour. You stand at the helm and do not look ahead until there is nothing left to see behind.',
        choices: [
          { text: 'Steer for the Isle of Balar', next: 16 },
        ],
      },
      // 15
      {
        place: 'The Breach',
        art: 'kinslaying',
        text: 'The gate of Brithombar breaks at sunset. You fight in the streets, from one house to the next, with the harbour burning at your back. The last ships are holding for you. Around you are the wounded, and the old, and many others who will never reach the quay.',
        choices: [
          { text: 'Cut your way through to the ships', next: 14 },
          { text: 'Stay with those who cannot leave', next: 'end:walls' },
        ],
      },
      // 16
      {
        place: 'The Isle of Balar',
        art: 'Araman',
        text: 'Balar is sand and wind and the crying of gulls. You build huts first, and then boats. Others find their way to you, by night, in ones and twos. And then there come messengers from Turgon the Hidden King. He asks the Shipwright for ships, to sail into the West and beg the Valar for their pardon and their help.',
        choices: [
          { text: 'Build him seven ships', next: 17 },
        ],
      },
      // 17
      {
        place: 'Seven Ships',
        art: 'Alqualonde',
        text: 'They are swift and white, and the best you have made, and you know they are not good enough. You send them out one after another. None of them comes back. Then Ulmo himself speaks to you out of the deep water. The evil of the North has fouled the springs of Sirion, he says. Let Nargothrond shut its doors, and throw down its bridge.',
        choices: [
          { text: 'Send the warning to Nargothrond', next: 18 },
        ],
      },
      // 18
      {
        place: 'The Warning',
        art: 'Nargothrond',
        text: 'Gelmir and Arminas go north from you with the words of Ulmo. They come home ashamed. The King had listened, they say, but at his side there was a tall Man with a black sword, and he would not hear of hiding. The bridge still stands. Before the year is out, a dragon has walked across it.',
        choices: [
          { text: 'Make ready for those who will flee', next: 19 },
        ],
      },
      // 19
      {
        place: 'The Mouths of Sirion',
        art: 'Tuor',
        text: 'Years later a small, ragged people comes down the river to the Sea. They are all that is left of Gondolin. Tuor leads them, whom Ulmo sent, and Idril the King’s daughter. Their son is seven years old. He lets go of his mother’s hand, and walks past you without a word, straight down to the boats.',
        choices: [
          { text: 'Show him how a keel is laid', next: 20 },
        ],
      },
      // 20
      {
        place: 'Vingilot',
        art: 'Alqualonde',
        text: 'His name is Eärendil, and he learns as if he were remembering. When he is grown, you build a ship together, with timber from the birchwoods of Nimbrethil. Her oars are golden and her sails are like the moon. You run your hand along her side, and then you know. This is the one. This is what you were told to wait for.',
        choices: [
          { text: 'Ask if you may sail with him', next: 21 },
          { text: 'Cast off the rope, and stay on the quay', next: 22 },
        ],
      },
      // 21
      {
        place: 'The Old Longing',
        art: 'falas-shore',
        text: 'You have your foot on the plank. All your life you have built ships for others, and the light in the West has never left you. Eärendil would take you gladly. But there are children asleep in the huts behind you, and a young king who still asks for your counsel. You step back on to the stones, and untie the rope yourself.',
        choices: [
          { text: 'Watch her go', next: 22 },
        ],
      },
      // 22
      {
        place: 'Too Late',
        art: 'kinslaying',
        text: 'While Eärendil is at sea, the sons of Fëanor come to the Mouths of Sirion for the Silmaril that Elwing wears. You and Gil-galad sail from Balar with every ship. You see the smoke from far out, and you row until your hands bleed. When you land, it is over. Elves have killed Elves again, and Elwing has thrown herself into the Sea.',
        choices: [
          { text: 'Gather those who still live', next: 23 },
        ],
      },
      // 23
      {
        place: 'The New Star',
        art: 'Taniquetil',
        text: 'Then one evening a light rises in the West, where no star has been before. Everyone on Balar comes out to look. They ask each other what it is. But you know the line of that hull, for you drew it in the sand for a boy of seven. She came through. And now she is sailing over the rim of the world with the Silmaril on her prow.',
        choices: [
          { text: 'Stay, and see what comes', next: 'end:main' },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The Last Ship',
        art: 'Alqualonde',
        paragraphs: [
          'The host of the West comes, and Morgoth is thrown down, and Beleriand goes under the waves with both your havens in it. You build a third one, far to the east, where the new coast is. They call it the Grey Havens.',
          'One by one the others sail. You build their ships, and stand on the quay, and go back to your work. Kings come to you for counsel, and once an old man in a grey cloak, to whom you give a ring.',
          'You were the first of the Elves of Middle-earth to build a ship. They say that you will be aboard the last.',
        ],
      },
      alone: {
        title: 'The Grey Water',
        art: 'Araman',
        paragraphs: [
          'For three days the wind is kind. On the fourth the Sea rises. You built with love, but you did not yet know how, and the planks open one after another.',
          'No one sees where you go down. On the coast of Beleriand, the few who followed you wait until the winter, and then they go back into the woods.',
          'No havens are raised there. And when a boy comes down to the shore one day, long after, with a longing for the West, there is no one to teach him how to build.',
        ],
      },
      walls: {
        title: 'The Lord of Brithombar',
        art: 'ruins-menegroth',
        paragraphs: [
          'You send the last ships away with a wave of your hand. Then you go back up the street, to where the others are, and you sit down among them and talk about the Sea until the doors give way.',
          'It is a good death, and it is sung of on Balar. But there is a young king there now with no one to guide him, and the shipyards are quiet.',
          'Far out in the West, the Valar are waiting for a ship. It is a long time before they give up looking for it.',
        ],
      },
    },
  },
  eonwe: {
    id: 'eonwe',
    name: 'Eönwë',
    epithet: 'Herald of Manwë',
    battle: {
      enemy: 'Morgoth',
      player: 'eonwe',
      foe: 'Morgoth2',
      might: [16, 22],
      specials: ['Banner of Manwë', 'Light of the West'],
      win: 18,
      lose: 28,
    },
    chapters: [
      // 0
      {
        place: 'Valinor',
        art: 'melian-halls-of-illmarin',
        text: 'You are Eönwë, herald of Manwë, King of the Valar. For ages, you have served in the shining halls upon Taniquetil, bearing the words of the Lord of Winds to all realms. One day, you are summoned to the Ring of Doom, where the Valar are gathered for a great council.',
        choices: [
          { text: 'Enter the Ring of Council', next: 1 },
          { text: 'Observe from a distance first', next: 2 },
        ],
      },
      // 1
      {
        place: 'Mahanaxar',
        art: 'Ring-of-doom',
        text: 'In the Ring of Doom, the Valar gather in all their majesty. Manwë speaks of the rising darkness in Middle-earth, of Morgoth’s ongoing tyranny, and of Eärendil’s brave voyage across the sea to plead for aid. ‘The time has come,’ says Manwë, ‘for the Valar to act directly in the fate of Middle-earth.’',
        choices: [
          { text: 'Hear your mission', next: 3 },
        ],
      },
      // 2
      {
        place: 'Peaks of Taniquetil',
        art: 'Taniquetil',
        text: 'From a high peak of Taniquetil, you observe the council. You see Eärendil, son of mortals, step forth with the Silmaril shining upon his brow. His courage to cross the sea and speak for both Elves and Men touches even the hearts of the Valar. A decision begins to form.',
        choices: [
          { text: 'Approach the council', next: 1 },
        ],
      },
      // 3
      {
        place: 'Manwë’s Command',
        art: 'Halls-of-Manwe',
        text: 'Manwë gives you the highest task: to lead the Host of the Valar to Beleriand, to finally free Middle-earth from Morgoth’s tyranny. This is the War of Wrath, the greatest force assembled since the shaping of the world—and you are its commander.',
        choices: [
          { text: 'Accept the mission', next: 4 },
          { text: 'Ask about the mission’s conditions', next: 5 },
        ],
      },
      // 4
      {
        place: 'The Host of the Valar',
        art: 'eonwe',
        text: 'You accept the task with humility and resolve. The army you will lead includes mighty Maiar spirits, led by Valinor’s chief warriors. The Vanyar, the noblest of Elves, march under golden banners, and even many Noldor who remained in Valinor have pledged their swords to your cause.',
        choices: [
          { text: 'Prepare to depart', next: 6 },
        ],
      },
      // 5
      {
        place: 'Manwë’s counsel',
        art: 'Feanors-forge',
        text: 'You ask Manwë about the limits of your authority and the nature of your task. The directive is clear: defeat Morgoth, but show mercy where possible. No harm must come to the Three Houses of Men, and Elves must be honored as the Firstborn, no matter their past deeds.',
        choices: [
          { text: 'Begin to form your strategy', next: 6 },
        ],
      },
      // 6
      {
        place: 'Tol Eressëa',
        art: 'Tirion',
        text: 'The preparations of the host are grand. On the shores of the Teleri, a fleet like none before is built. Weapons and armor forged by Aulë and his people glitter in the sunlight. At last, after thousands of years, the power of the Valar turns once more toward Middle-earth.',
        choices: [
          { text: 'Lead the fleet eastward', next: 7 },
        ],
      },
      // 7
      {
        place: 'Waves of Belegaer',
        art: 'Alqualonde',
        text: 'The fleet sails east across the great sea. Trumpets sound, and the light of Valinor gleams from a thousand spears. On the seventh morning, the shores of Middle-earth come into view. Your strategy is to strike Morgoth’s armies with swift and overwhelming power.',
        choices: [
          { text: 'Land in Beleriand', next: 8 },
        ],
      },
      // 8
      {
        place: 'Ruins of Falas',
        art: 'ruins-menegroth',
        text: 'Your forces land where once the harbors of Falas stood. The area is now in ruins, ravaged by Morgoth’s war. Surviving Elves, mostly Sindar, emerge from hiding and meet the Host of Valinor with awe and hope—a hope they thought long lost.',
        choices: [
          { text: 'Meet with the Elven leaders', next: 9 },
          { text: 'Immediately march on Angband', next: 10 },
        ],
      },
      // 9
      {
        place: 'Council of the Elves',
        art: 'Doriath2',
        text: 'You meet Gil-galad, Círdan, and other Elven leaders who have survived Morgoth’s long war. They speak of the fallen kingdoms, the unbearable losses, and Morgoth’s growing might. From them, you gain vital knowledge of the enemy’s strengths and weaknesses.',
        choices: [
          { text: 'Plan the final assault on Angband', next: 10 },
        ],
      },
      // 10
      {
        place: 'Anfauglith',
        art: 'Anfauglith',
        text: 'Your host marches across the blackened plains of Anfauglith toward Thangorodrim, Morgoth’s stronghold. As word of your coming spreads, Morgoth’s forces gather for a last desperate battle. Orcs, trolls, werewolves, Balrogs, and dragons form under the banner of darkness.',
        choices: [
          { text: 'Issue your battle orders', next: 11 },
        ],
      },
      // 11
      {
        place: 'Battlefield of Anfauglith',
        art: 'eonwe',
        text: 'The greatest battle in history begins. Valinor’s horns sound across the plain, answered by Morgoth’s deep drums. Your armies move in perfect formation, shining in the sunlight as they meet the dark horde. You lead the charge, your sword blazing like white fire.',
        choices: [
          { text: 'Lead the main assault', next: 12 },
          { text: 'Focus on defeating the dragons', next: 13 },
        ],
      },
      // 12
      {
        place: 'Heart of the Battle',
        art: 'Eonwe',
        text: 'You lead the charge against Morgoth’s core forces, where the Balrogs spearhead his offense. Your blade and leadership inspire your soldiers to unmatched heroism. The ground shakes with the clash of Light and Darkness.',
        choices: [
          { text: 'Face the dragons now unleashed', next: 14 },
        ],
      },
      // 13
      {
        place: 'Sky Battle',
        art: 'fingolfin-defeat',
        text: 'With the dragons posing the greatest threat, you direct your forces to face them. Thorondor and the Eagles of Crissaegrim join the fight, attacking in the skies. Ancalagon the Black, the greatest of Morgoth’s winged terrors, leads the assault.',
        choices: [
          { text: 'Call for Eärendil’s aid', next: 14 },
        ],
      },
      // 14
      {
        place: 'Ancalagon’s Assault',
        art: 'Glaurung',
        text: 'As the battle rages, Morgoth unleashes his deadliest weapon—Ancalagon the Black and his legion of dragons. Their fury threatens to turn the tide. But then, from the sky comes Eärendil in his ship Vingilot, the Silmaril blazing on his brow.',
        choices: [
          { text: 'Continue the battle while Eärendil faces Ancalagon', next: 15 },
        ],
      },
      // 15
      {
        place: 'Fall of Thangorodrim',
        art: 'Thangorodrim',
        text: 'After a titanic battle, Eärendil slays Ancalagon, whose vast body crashes down and shatters the peaks of Thangorodrim. The turning point is clear—Morgoth’s doom draws near. With his mightiest weapon fallen, his armies begin to collapse in disarray.',
        choices: [
          { text: 'Lead the assault on Angband', next: 16 },
        ],
      },
      // 16
      {
        place: 'Gates of Angband',
        art: 'Angband',
        text: 'You lead the Host of Valinor to the black gates of Angband. They fall before your might, and your warriors push deep into Morgoth’s fortress. His remaining servants flee or surrender. In the deepest halls, you find Morgoth—once the greatest of the Valar—now reduced and afraid.',
        choices: [
          { text: 'Confront Morgoth', next: 17 },
        ],
      },
      // 17
      {
        place: 'Throne Room of Morgoth',
        art: 'Morgoth',
        text: 'You find Morgoth in his throne room. Once mighty, he is now weakened, having poured his power into the world itself. He tries to flee into the depths of the earth, but your forces cut off all paths of escape.',
        choices: [
          { text: 'Battle Morgoth', next: 'battle' },
        ],
      },
      // 18
      {
        place: 'The Battle with Morgoth',
        art: 'Morgoth2',
        text: 'Though weakened, Morgoth is still a terrible foe. His hammer, Grond, shakes the earth with every blow. But your speed and skill overcome his brute strength. At last, you defeat him, forcing him to his knees and hewing the feet from under him.',
        choices: [
          { text: 'Bind him with the chain Angainor', next: 20 },
        ],
      },
      // 19
      {
        place: 'Eönwë’s Judgment',
        art: 'oath-of-feanor2',
        text: 'With Morgoth defeated, a new challenge arises. Two Silmarils have been reclaimed from Morgoth’s iron crown. Fëanor’s sons, Maedhros and Maglor, demand them, invoking their oath and right. But you know their claim is tainted by blood.',
        choices: [
          { text: 'Deny their claim', next: 21 },
          { text: 'Answer their claim with mercy', next: 22 },
        ],
      },
      // 20
      {
        place: 'Exile of Darkness',
        art: 'Ring-of-doom',
        text: 'Morgoth, bound with the chain Angainor, will be thrust from the world through the Door of Night into the Timeless Void. There he shall remain until the Dagor Dagorath, the Last Battle. His iron crown is beaten into a collar for his neck, and the two Silmarils that were left in it are in your keeping.',
        choices: [
          { text: 'Take charge of the Silmarils', next: 19 },
        ],
      },
      // 21
      {
        place: 'Theft of the Fëanorions',
        art: 'oath-of-feanor',
        text: 'You deny the brothers’ claim, reminding them of the blood spilled in pursuit of the Silmarils. Enraged and desperate, they resort to theft. In the dead of night, they steal the jewels from your camp, killing several of your guards in the process.',
        choices: [
          { text: 'Let them go', next: 24 },
        ],
      },
      // 22
      {
        place: 'Offer of Forgiveness',
        art: 'oath-of-feanor',
        text: 'You grant that their father made the jewels, but tell them that they have spilled too much blood to claim them now. Let them come home to Valinor, and be judged there. Maglor would yield. Maedhros will not. That night they come to your camp in disguise, slay the guards, and take the jewels.',
        choices: [
          { text: 'Let them go', next: 24 },
        ],
      },
      // 23
      {
        place: 'Fate of the Silmarils',
        art: 'silmaril-melian',
        text: 'So the Silmarils pass beyond everyone’s reach: one to the sky, one to the fire under the earth, one to the bottom of the Sea. Your errand nears its end, but one question remains. What shall be done with the Elves and Men who came through the darkness?',
        choices: [
          { text: 'Offer the Elves a way home', next: 25 },
        ],
      },
      // 24
      {
        place: 'The Pursuit',
        art: 'burning-ships-losghar',
        text: 'The whole camp is roused against the brothers, but you forbid their slaying, and they depart. But the jewels burn them. After everything, they are no longer worthy to hold what their father made. Maedhros goes into the fire with his. Maglor flings his out over the waves, and is heard for years afterwards, singing somewhere along the shore.',
        choices: [
          { text: 'Return to your duties', next: 23 },
        ],
      },
      // 25
      {
        place: 'Choice of the Elves',
        art: 'Doriath2',
        text: 'At war’s end, you offer, by Manwë’s command, forgiveness to the Elves of Middle-earth and the right to return west to Valinor. Many accept, weary of sorrow. Others, like Gil-galad and Galadriel, choose to remain. For Men, a new gift is prepared.',
        choices: [
          { text: 'Bring the gift to the faithful Men', next: 26 },
        ],
      },
      // 26
      {
        place: 'Rise of Númenor',
        art: 'Tirion',
        text: 'To the Edain, the Men who fought against Morgoth, the Valar offer a great gift—a new island raised from the sea, closer to Valinor than to Middle-earth. This is Númenor, where Elros, son of Eärendil, will become the first king of a great human realm, blessed with long life and wisdom.',
        choices: [
          { text: 'Conclude your mission', next: 27 },
        ],
      },
      // 27
      {
        place: 'The Return',
        art: 'Taniquetil',
        text: 'With your task complete, you lead the Host of Valinor back west. Beleriand, weakened by the war, sinks beneath the waves in cataclysmic upheaval. As the Valar withdraw from the world, the Second Age begins. You return to Manwë’s side, ready for future tasks.',
        choices: [
          { text: 'Let the tale end', next: 'end:main' },
        ],
      },
      // 28
      {
        place: 'Throne Room of Morgoth',
        art: 'fingolfin-vs-morgoth2',
        text: 'Even now there is power in him, and Grond throws you back across the broken hall. But he is alone, and you are not. The host of the West pours in behind you, and the Dark Lord flees into the deepest of his mines, and there, at the bottom of everything, he begs.',
        choices: [
          { text: 'Bind him with the chain Angainor', next: 20 },
        ],
      },
    ],
    endings: {
      main: {
        title: 'The End of the Elder Days',
        art: 'Taniquetil',
        paragraphs: [
          'Beleriand is gone beneath the Sea, and the First Age of the world is ended. You stand once more beside the throne of Manwë, and give account.',
          'You do not hide that one of Morgoth’s servants came to you and seemed to repent, and that it was not in your power to pardon him. You bade him come to Valinor for judgment. He did not come.',
          'His name was Sauron.',
        ],
      },
    },
  },
};

export const HERO_IDS = Object.keys(TALES) as HeroId[];

export function isHeroId(id: unknown): id is HeroId {
  return typeof id === 'string' && Object.hasOwn(TALES, id);
}
