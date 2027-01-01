/**
 * Aman, the Blessed Realm, from the light of the Two Trees until it was taken out
 * of the world. Coords are fractions of assets/aman/aman.webp.
 */
import { TALE_ART } from '@/data/tale-art';
import type { MapPlace, Moment } from '@/data/timed-map';

/** Width / height of the chart. */
export const AMAN_RATIO = 1086 / 1448;

/** The moments by name, for what is to be seen on the map. */
export const NOON = 0;
export const SILMARILS = 1;
export const DARKENING = 2;
export const FLIGHT = 3;
export const SUNRISE = 4;
export const HIDING = 5;
export const BEYOND = 6;

/** `shadow` is how dark it is, 0..1. */
export const AMAN_MOMENTS: (Moment & { shadow: number })[] = [
  {
    when: 'Years of the Trees',
    title: 'The Noontide',
    text: 'There is no Sun and no Moon. Silver Telperion and golden Laurelin wax and wane in turn, and twice each day their lights mingle.',
    shadow: 0.34,
  },
  {
    when: 'Y.T. 1450',
    title: 'The Silmarils',
    text: 'Fëanor has caught the light of the Trees in three jewels. Melkor walks free in Valinor, smiling, and he has seen them.',
    shadow: 0.42,
  },
  {
    when: 'Y.T. 1495',
    title: 'The Darkening',
    text: 'During a feast Melkor strikes the Trees with his spear, and Ungoliant drinks them dry. A darkness falls that seems a living thing.',
    shadow: 0.74,
  },
  {
    when: 'Y.T. 1495',
    title: 'The Flight of the Noldor',
    text: 'By torchlight Fëanor leads his people north along the coast, to win back the jewels. Behind them lies blood on the quays of Alqualondë.',
    shadow: 0.68,
  },
  {
    when: 'F.A. 1',
    title: 'The Moon and the Sun',
    text: 'From Telperion’s last flower and Laurelin’s last fruit the Valar make two new lights. The Moon rises first, and then, in the west, the Sun.',
    shadow: 0.04,
  },
  {
    when: 'F.A. 1',
    title: 'The Hiding of Valinor',
    text: 'The Valar raise their mountains higher, and fill the sea with shadows and enchanted isles. Of all who seek the way, only Eärendil will find it.',
    shadow: 0.12,
  },
  {
    when: 'after S.A. 3319',
    title: 'Beyond the world',
    text: 'When Númenor fell, Aman was taken out of the world and the seas were bent. Only the Elves still find the Straight Road, and a few they take with them.',
    shadow: 0.1,
  },
];

export const AMAN_PLACES: MapPlace[] = [
  {
    id: 'helcaraxe',
    name: 'Helcaraxë',
    tagline: 'the Grinding Ice',
    x: 0.665,
    y: 0.1,
    glow: '#e6f4ff',
    lore: [
      'Far in the north Aman and Middle-earth almost meet. Between them lies a strait of mist and deadly cold, where hills of ice grind against each other and break.',
    ],
    later: [
      {
        from: FLIGHT,
        text: 'Fëanor took the ships and burned them on the other side. Fingolfin and his people, Galadriel among them, crossed the ice on foot. Many were lost, among them Elenwë, Turgon’s wife.',
      },
    ],
  },
  {
    id: 'alqualonde',
    name: 'Alqualondë',
    tagline: 'the Haven of the Swans',
    x: 0.603,
    y: 0.262,
    glow: '#dff0f4',
    nameAbove: true,
    art: TALE_ART['Alqualonde'],
    lore: [
      'The city of the Teleri, who loved the sea above all else. Their king is Olwë, brother of Thingol, and their white ships are shaped like swans.',
      'The way into the harbour goes through an arch of living rock, carved by the sea. The halls are adorned with pearls.',
    ],
    later: [
      {
        from: FLIGHT,
        text: 'Olwë would not give up his ships. The Noldor took them by force, and for the first time Elves killed Elves. That is why the Noldor were banished.',
      },
      { from: SUNRISE, text: 'The Teleri are building new ships. But they do not forget, and none of them will go to war beside the Noldor.' },
    ],
  },
  {
    id: 'formenos',
    name: 'Formenos',
    tagline: 'the stronghold of Fëanor',
    x: 0.398,
    y: 0.262,
    glow: '#e59a7a',
    nameAbove: true,
    art: TALE_ART['Formenos'],
    lore: [
      'Up in the northern hills Fëanor built a fortress when he was banished from Tirion for twelve years, for drawing his sword on his brother Fingolfin.',
      'His father Finwë went with him, and in a chamber of iron the Silmarils were locked away.',
    ],
    later: [
      {
        from: DARKENING,
        text: 'Under cover of the darkness Melkor came here. He killed Finwë before the doors and took the Silmarils. When Fëanor heard of it, he named him Morgoth, the Black Foe.',
      },
    ],
  },
  {
    id: 'taniquetil',
    name: 'Taniquetil',
    tagline: 'the highest mountain in the world',
    x: 0.505,
    y: 0.336,
    glow: '#ffffff',
    nameAbove: true,
    art: TALE_ART['Taniquetil'],
    lore: [
      'On the summit sits Manwë, lord of the winds, with Varda, who made the stars. When he is there, he sees further than all other eyes, and when she is beside him, she hears every voice that calls.',
      'The Vanyar, the fairest of the Elves, live on the slopes of the mountain.',
    ],
    later: [{ from: DARKENING, text: 'The Elves were gathered here for the feast when the light went out. Fëanor and Fingolfin had just been reconciled before Manwë’s throne.' }],
  },
  {
    id: 'trees',
    name: 'The Two Trees',
    tagline: 'Telperion and Laurelin',
    x: 0.274,
    y: 0.354,
    glow: '#ffe58a',
    nameAbove: true,
    art: TALE_ART['darkening-of-valinor'],
    lore: [
      'On the green mound of Ezellohar Yavanna sang the Trees out of the earth, while Nienna watered it with her tears.',
      'Telperion has leaves of dark green and silver, and a dew of silver light falls from his flowers. Laurelin’s leaves are edged with gold, and her flowers are like horns that pour out golden rain.',
    ],
    later: [
      { from: SILMARILS, text: 'The light of both Trees now lives in the three Silmarils too. No one knows yet that it will soon be the only place.' },
      { from: DARKENING, text: 'Yavanna can wake the Trees again, but only with the light in the Silmarils. Fëanor refuses to give them up. By then they have already been stolen.' },
      { from: SUNRISE, text: 'The Trees stand dead. But a single flower and a single fruit were left, and they cross the sky every day and every night.' },
    ],
  },
  {
    id: 'valimar',
    name: 'Valimar',
    tagline: 'the city of the Valar',
    x: 0.362,
    y: 0.415,
    glow: '#ffd070',
    art: TALE_ART['Ring-of-doom'],
    lore: [
      'The city of many bells lies on the plain behind the mountains, with golden gates.',
      'Outside the gates is the Ring of Doom, where the Valar sit on their thrones and give judgement. It was there that Beren and Lúthien, and Eärendil, had their fates decided.',
    ],
    later: [{ from: DARKENING, text: 'In the Ring of Doom the Valar sit in darkness, and only the stars of Varda shine above them.' }],
  },
  {
    id: 'tirion',
    name: 'Tirion',
    tagline: 'the city on the green hill',
    x: 0.532,
    y: 0.452,
    glow: '#f4f0d8',
    art: TALE_ART['Tirion'],
    lore: [
      'The city of the Noldor stands on the hill Túna, in the Calacirya, the only pass through the mountains. The light of the Trees falls through it, out over the sea.',
      'The tallest tower is the Mindon, whose silver lamp is seen far out in the mist. Beneath it grows Galathilion, a white tree, and from it the White Tree of Gondor descends.',
    ],
    later: [
      { from: FLIGHT, text: 'In the great square Fëanor and his seven sons swore the oath that no one would keep a Silmaril from them. Then most of the Noldor went with him.' },
      { from: SUNRISE, text: 'Finarfin turned back, and is king over the few who stayed. Many houses are empty.' },
      { from: HIDING, text: 'All the other passes are closed, but the Calacirya is left open, so that the Elves may still feel the wind from the sea. It is watched day and night.' },
    ],
  },
  {
    id: 'tol-eressea',
    name: 'Tol Eressëa',
    tagline: 'the Lonely Isle',
    x: 0.647,
    y: 0.443,
    glow: '#a8dcd8',
    nameAbove: true,
    lore: [
      'Once this island lay in the middle of the sea. Ulmo used it as a ferry, and drew first the Vanyar and the Noldor over to Aman, and then the Teleri.',
      'The Teleri asked to stop in the bay, in sight of the light from the Trees. So the island was anchored there, and has not moved since.',
    ],
    later: [
      {
        from: BEYOND,
        text: 'The Elves who came back from Middle-earth live here, around the haven of Avallónë. It is the first thing the ships see at the end of the Straight Road. Bilbo and Frodo came this way too.',
      },
    ],
  },
  {
    id: 'enchanted-isles',
    name: 'The Enchanted Isles',
    tagline: 'the net across the sea',
    x: 0.733,
    y: 0.635,
    glow: '#c3b4ee',
    since: HIDING,
    lore: [
      'When the Valar hid their land, they strung these islands from north to south across the Shadowy Seas, so that every ship from the east must pass between them before it can come to Tol Eressëa.',
      'In the twilight and the mist the waves sigh against dark rocks, and sailors grow weary and sick of the sea. Anyone who sets foot on one of the islands falls asleep, and sleeps until the world is changed.',
    ],
    later: [
      { from: HIDING, text: 'Turgon of Gondolin sends ship after ship to ask the Valar for help. None of them gets through. Eärendil will, with Elwing beside him and a Silmaril on his brow.' },
    ],
  },
  {
    id: 'mandos',
    name: 'Halls of Mandos',
    tagline: 'where the dead wait',
    x: 0.222,
    y: 0.522,
    glow: '#b9a4e6',
    lore: [
      'On the western shore, facing the outermost sea, lie the halls where the spirits of the Elves gather when they die. Men come here too, but only for a while, and then they go where no one knows.',
      'Vairë, the wife of Mandos, weaves all that has ever happened into her webs. They cover the walls, and the halls grow as the years go by.',
    ],
    later: [
      { from: DARKENING, text: 'Finwë came here, the first in Aman to be killed. He remained, so that his wife Míriel could live again.' },
      { from: FLIGHT, text: 'Mandos himself spoke the doom of the Noldor: tears unnumbered they shall shed. From now on, many will come here.' },
      { from: HIDING, text: 'One day Lúthien will stand here and sing for Beren, and for the only time Mandos will be moved to pity.' },
    ],
  },
  {
    id: 'lorien',
    name: 'Lórien',
    tagline: 'the gardens of dreams',
    x: 0.372,
    y: 0.624,
    glow: '#8fe0a8',
    art: TALE_ART['melian-lorien'],
    lore: [
      'The fairest gardens in the world belong to Irmo, the lord of dreams. Even the Valar come here to rest.',
      'His wife Estë, who heals all hurts, sleeps by day on an island in the lake Lórellin. Melian tended the trees here, and so did Olórin, whom Middle-earth would call Gandalf.',
    ],
    later: [],
  },
  {
    id: 'avathar',
    name: 'Avathar',
    tagline: 'the shadows in the south',
    x: 0.612,
    y: 0.716,
    glow: '#9a86a8',
    lore: [
      'Between the southern mountains and the sea lies a narrow, forgotten land, where the shadows are the deepest in the world.',
      'In a ravine here lives Ungoliant, in the shape of a monstrous spider. She hungers for light and hates it.',
    ],
    later: [
      { from: DARKENING, text: 'It was from here that Melkor and Ungoliant came, climbing over the mountains hidden in a darkness she had woven. The guards were all looking north.' },
    ],
  },
];
