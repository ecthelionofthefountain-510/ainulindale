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
export const MIRIEL = 1;
export const INDIS = 2;
export const UNCHAINED = 3;
export const SILMARILS = 4;
export const STRIFE = 5;
export const DARKENING = 6;
export const FLIGHT = 7;
export const SUNRISE = 8;
export const HIDING = 9;
export const BEYOND = 10;

/** `shadow` is how dark it is, 0..1. */
export const AMAN_MOMENTS: (Moment & { shadow: number })[] = [
  {
    when: 'Years of the Trees',
    title: 'The Noontide',
    text: 'There is no Sun and no Moon. Silver Telperion and golden Laurelin wax and wane in turn, and twice each day their lights mingle.',
    shadow: 0.34,
  },
  {
    when: 'Y.T. 1170',
    title: 'Míriel',
    text: 'Finwë, king of the Noldor, has a son: Fëanor. But the birth has taken all the strength his mother had. Míriel lies down in Lórien, and her spirit leaves her.',
    shadow: 0.42,
  },
  {
    when: 'Y.T. 1185',
    title: 'The second queen',
    text: 'Míriel will not come back, and the Valar let Finwë marry again. Indis gives him Fingolfin and Finarfin. Fëanor has no love for her, nor for her sons.',
    shadow: 0.34,
  },
  {
    when: 'Y.T. 1400',
    title: 'Melkor is set free',
    text: 'Three ages he has sat in chains in Mandos. Now he kneels to Manwë and begs for pardon. Manwë has no evil in him, and cannot see it in his brother.',
    shadow: 0.42,
  },
  {
    when: 'Y.T. 1450',
    title: 'The Silmarils',
    text: 'Fëanor has caught the light of the Trees in three jewels. Melkor walks free in Valinor, smiling, and he has seen them.',
    shadow: 0.42,
  },
  {
    when: 'Y.T. 1490',
    title: 'The drawn sword',
    text: 'Melkor’s lies have set brother against brother. Before the king’s door Fëanor puts his sword to Fingolfin’s breast. He is banished, and his father goes with him.',
    shadow: 0.52,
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
    text: 'Fëanor takes the ships of the Teleri with bloodshed, sails, and burns them on the far shore. Fingolfin sees the fire, and leads his people over the ice on foot.',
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
    since: STRIFE,
    art: TALE_ART['Formenos'],
    lore: [
      'Up in the northern hills Fëanor built a fortress when he was banished from Tirion for twelve years, for drawing his sword on his brother Fingolfin.',
      'His father Finwë went with him, and in a chamber of iron the Silmarils were locked away.',
    ],
    later: [
      { from: STRIFE, text: 'Melkor came here too, and offered to help Fëanor escape. But he let it show that it was the jewels he wanted. Fëanor shut the door in the face of the mightiest being in the world.' },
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
    later: [
      { from: INDIS, text: 'Indis lived up here among the Vanyar, and sang as she walked. Finwë heard her one day when he was alone with his grief.' },
      { from: UNCHAINED, text: 'Manwë believes that Melkor is healed. Ulmo does not, nor Tulkas, who clenches his fists each time he sees him go by. But they obey.' },
      { from: DARKENING, text: 'The Elves were gathered here for the feast when the light went out. Fëanor and Fingolfin had just been reconciled before Manwë’s throne.' },
    ],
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
    later: [
      { from: MIRIEL, text: 'Nothing like this has happened in Aman before. No one knew that an Elf could die of weariness here.' },
      { from: INDIS, text: 'Here the Valar debated for a long time if an Elf may marry twice. They said yes, but then the first wife may never return to life. Mandos foresaw that much would come of it, both good and evil.' },
      { from: UNCHAINED, text: 'Melkor may live in the city, where they can watch him. He gives good advice and helps anyone who asks, and after a time they let him go where he likes.' },
      { from: STRIFE, text: 'Fëanor had to answer for himself in the Ring of Doom. Then it came out whose lies were behind it all, and Tulkas went to fetch Melkor. He was gone.' },
      { from: DARKENING, text: 'In the Ring of Doom the Valar sit in darkness, and only the stars of Varda shine above them.' },
    ],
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
      { from: MIRIEL, text: 'Míriel was called Þerindë, the needlewoman, for no one had finer hands. She named her son Fëanor, spirit of fire. Now Finwë brings him up alone.' },
      { from: INDIS, text: 'Finwë loves all his children, but Fëanor the most. His eldest son lives apart from the others, and is always making something.' },
      { from: UNCHAINED, text: 'The Vanyar want nothing to do with Melkor, and the Teleri seem to him not worth the trouble. But the Noldor want to know everything, and he knows a great deal.' },
      { from: SILMARILS, text: 'It is whispered that the Valar keep the Elves here out of envy, while Men will inherit Middle-earth. No one remembers who said it first. In secret the Noldor begin to forge swords.' },
      { from: STRIFE, text: 'Fingolfin rules the Noldor while his father is away. He has said that he forgives his brother, but Fëanor gave him no answer.' },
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
      { from: NOON, text: 'Deep inside sits Melkor, bound with the chain Angainor. The Valar took him after a war in the north of Middle-earth, for the sake of the Elves who had just awoken.' },
      { from: MIRIEL, text: 'Míriel’s spirit has come here. Others may return to life when they have rested. She is asked, and says no.' },
      { from: INDIS, text: 'Míriel has answered for the last time. She will stay with Mandos for as long as the world lasts, or so it is decreed.' },
      { from: UNCHAINED, text: 'The cell where Melkor sat is empty. No one has ever broken out of Mandos, and he did not need to. They opened the door for him.' },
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
    later: [
      { from: MIRIEL, text: 'Míriel lies under the silver trees as if she were asleep, and Estë’s maidens watch over her. Finwë sits beside her and calls her by her names. Fëanor comes too, while he is small.' },
      { from: INDIS, text: 'Finwë no longer comes here. But Míriel’s body does not wither.' },
      { from: DARKENING, text: 'When Finwë came to Mandos, he gave up his own return for hers. Míriel woke here in the garden. She went to Vairë, and now weaves the story of the Noldor.' },
    ],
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
