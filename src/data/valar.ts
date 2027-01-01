/**
 * The Valaquenta: who came down into the world. Three skies, the Valar, the Maiar
 * and the Enemies, and in each a star for every one of them. Coords are fractions
 * of the sky they stand in.
 */
import { TALE_ART } from '@/data/tale-art';

export type Order = 'valar' | 'maiar' | 'enemies';

export interface Power {
  id: string;
  name: string;
  tagline: string;
  x: number;
  y: number;
  glow: string;
  /** How bright it burns; 1 is as most do. */
  size?: number;
  art?: number;
  lore: string[];
}

export interface Sky {
  id: Order;
  name: string;
  /** What the order is, in a line or two. */
  note: string;
  powers: Power[];
  /** Who belong together: husband and wife, or master and servant. */
  bonds: [string, string][];
}

export const SKIES: Sky[] = [
  {
    id: 'valar',
    name: 'The Valar',
    note: 'The fourteen Powers of the world, seven lords and seven queens. A line joins those who are wed.',
    bonds: [
      ['manwe', 'varda'],
      ['aule', 'yavanna'],
      ['mandos', 'vaire'],
      ['lorien', 'este'],
      ['orome', 'vana'],
      ['tulkas', 'nessa'],
    ],
    powers: [
      {
        id: 'manwe',
        name: 'Manwë',
        tagline: 'lord of the winds, king of Arda',
        x: 0.36,
        y: 0.09,
        glow: '#8fc4ff',
        size: 1.35,
        art: TALE_ART['Halls-of-Manwe'],
        lore: [
          'The one who best understands what Ilúvatar wants. He was Melkor’s brother in the thought of the One, and is king of all who live in Arda.',
          'He sits on Taniquetil, the highest mountain of the world, robed in blue. The eagles are his eyes and the winds are his servants.',
          'He is free of evil, and so he cannot really understand it. That is why he once let Melkor go.',
        ],
      },
      {
        id: 'varda',
        name: 'Varda',
        tagline: 'lady of the stars',
        x: 0.64,
        y: 0.09,
        glow: '#f4f7ff',
        size: 1.35,
        art: TALE_ART['Taniquetil'],
        lore: [
          'She made the stars, and the Elves love her above all the others. They call her Elbereth, and it is her name Frodo and Sam cry out in the dark.',
          'Melkor feared her more than anyone else, for she had seen through him before the world was made.',
          'When she sits beside Manwë he sees farther than all other eyes, and when he is beside her she hears farther than all other ears.',
        ],
      },
      {
        id: 'ulmo',
        name: 'Ulmo',
        tagline: 'lord of waters',
        x: 0.5,
        y: 0.235,
        glow: '#3fb6c8',
        size: 1.2,
        art: TALE_ART['falas-shore'],
        lore: [
          'Every sea, river and spring is his, and he lives alone in the outer ocean. He seldom comes to the councils of the others.',
          'When he rises out of the water he is terrible to see, like a wave with a helm of foam. His horns, the Ulumúri, are made of white shell, and no one who has heard them forgets the sea.',
          'He never gave up Elves and Men. It was he who sent Tuor to Gondolin.',
        ],
      },
      {
        id: 'aule',
        name: 'Aulë',
        tagline: 'the smith',
        x: 0.14,
        y: 0.265,
        glow: '#ff9d4a',
        size: 1.1,
        lore: [
          'Rock, metal and all skill of hand are his. He made the lands, and the vessels of the two Lamps.',
          'He longed so much for someone to teach that he made the Dwarves in secret, before the Elves had woken. Ilúvatar forgave him, and gave them life.',
          'Both Sauron and Saruman were once among his people.',
        ],
      },
      {
        id: 'yavanna',
        name: 'Yavanna',
        tagline: 'giver of fruits',
        x: 0.3,
        y: 0.355,
        glow: '#8fdc6a',
        size: 1.1,
        art: TALE_ART['darkening-of-valinor'],
        lore: [
          'All that grows is hers, from moss to the tallest trees. She is sometimes seen standing like a tree herself, with her crown in the sky.',
          'She sang the Two Trees of Valinor into life, and never again could she make anything like them.',
          'For fear of the axes of Aulë’s Dwarves she asked for guardians for her trees. That is how the Ents came to be.',
        ],
      },
      {
        id: 'orome',
        name: 'Oromë',
        tagline: 'the great rider',
        x: 0.86,
        y: 0.265,
        glow: '#d7b56a',
        lore: [
          'A hunter of monsters, who rode through the dark of Middle-earth while the other Valar stayed at home. His horse Nahar is white in the sun and silver at night.',
          'It was he who found the Elves by the water of Cuiviénen, and led them on the long road west.',
          'The Rohirrim call him Béma, and believe he brought the first of their great horses over the sea.',
        ],
      },
      {
        id: 'vana',
        name: 'Vána',
        tagline: 'the ever-young',
        x: 0.7,
        y: 0.355,
        glow: '#ffb7d0',
        lore: [
          'Yavanna’s younger sister. Flowers open when she looks at them, and the birds sing when she comes.',
          'She lives in gardens full of golden flowers, and is married to Oromë.',
        ],
      },
      {
        id: 'mandos',
        name: 'Mandos',
        tagline: 'keeper of the dead',
        x: 0.14,
        y: 0.535,
        glow: '#9a8fd0',
        size: 1.1,
        art: TALE_ART['Ring-of-doom'],
        lore: [
          'His real name is Námo, but he is called after his halls in the far west of Valinor. There the spirits of the slain are gathered.',
          'He forgets nothing, and knows everything that is to be except what Ilúvatar has kept to himself. He speaks his dooms only when Manwë asks him to.',
          'Only once has he been moved to pity, and that was when Lúthien sang before him.',
        ],
      },
      {
        id: 'vaire',
        name: 'Vairë',
        tagline: 'the weaver',
        x: 0.32,
        y: 0.615,
        glow: '#c9b8ff',
        lore: [
          'She weaves everything that has ever happened into her webs, and the halls of Mandos are hung with them.',
          'The halls grow wider as the ages pass, and there is always more to weave.',
        ],
      },
      {
        id: 'lorien',
        name: 'Lórien',
        tagline: 'master of dreams',
        x: 0.86,
        y: 0.535,
        glow: '#a8c8f0',
        art: TALE_ART['melian-lorien'],
        lore: [
          'His name is Irmo, and he is the younger brother of Mandos. Visions and dreams are his.',
          'His gardens are the fairest place in the world, full of silver trees and quiet water. Galadriel’s land in Middle-earth has its name from them.',
        ],
      },
      {
        id: 'este',
        name: 'Estë',
        tagline: 'the healer',
        x: 0.68,
        y: 0.615,
        glow: '#dfe6ee',
        lore: [
          'She heals wounds and weariness, and rest is her gift. Her dress is grey.',
          'By day she sleeps on an island in the lake of Lórellin, in the gardens of Lórien. Even the Valar go there to be made whole.',
        ],
      },
      {
        id: 'nienna',
        name: 'Nienna',
        tagline: 'she who weeps',
        x: 0.5,
        y: 0.5,
        glow: '#7f9fc8',
        size: 1.15,
        lore: [
          'The sister of Mandos and Lórien. She lives alone, at the very edge of the world, and mourns for every hurt Arda has suffered.',
          'But she does not weep for herself. Those who listen to her learn pity, and how to hold on to hope.',
          'One who listened was Olórin. Much later, as Gandalf, he told Frodo that pity may rule the fate of many.',
        ],
      },
      {
        id: 'tulkas',
        name: 'Tulkas',
        tagline: 'the strong',
        x: 0.34,
        y: 0.8,
        glow: '#ffcf4a',
        size: 1.1,
        lore: [
          'The last to come, and he came because there was a war. He fights with his bare hands, and laughs while he does it.',
          'His hair and beard are golden. He cares little for the past or the future and gives poor advice, but he is a good friend.',
          'It was he who wrestled Melkor down, and bound him with the chain Angainor.',
        ],
      },
      {
        id: 'nessa',
        name: 'Nessa',
        tagline: 'the dancer',
        x: 0.66,
        y: 0.8,
        glow: '#b6f0b0',
        lore: [
          'The sister of Oromë, and quick as an arrow. Deer follow her in the wild, and she outruns them.',
          'She loves to dance on the lawns of Valimar that never fade. Her wedding with Tulkas was held on Almaren, just before the Lamps fell.',
        ],
      },
    ],
  },
  {
    id: 'maiar',
    name: 'The Maiar',
    note: 'Spirits of the same kind as the Valar, but of less power. They are many, and only a few have names among Elves and Men.',
    bonds: [['osse', 'uinen']],
    powers: [
      {
        id: 'eonwe',
        name: 'Eönwë',
        tagline: 'herald of Manwë',
        x: 0.32,
        y: 0.13,
        glow: '#ffdf8a',
        size: 1.25,
        art: TALE_ART['Eonwe'],
        lore: [
          'He carries Manwë’s banner, and no one in Arda is mightier in arms.',
          'At the end of the First Age he led the Host of the West against Morgoth. His own tale is told in Beleriand.',
        ],
      },
      {
        id: 'ilmare',
        name: 'Ilmarë',
        tagline: 'handmaid of Varda',
        x: 0.7,
        y: 0.2,
        glow: '#e6ecff',
        size: 1.1,
        lore: [
          'With Eönwë she is foremost among the Maiar of Valinor. Her name has to do with starlight.',
          'Nothing else is told of her. Tolkien left her shining, and wrote no more.',
        ],
      },
      {
        id: 'osse',
        name: 'Ossë',
        tagline: 'master of the coasts',
        x: 0.2,
        y: 0.41,
        glow: '#4fc0d0',
        size: 1.1,
        art: TALE_ART['falas-shore'],
        lore: [
          'He serves Ulmo, and loves shores, islands and storms. Seafarers never quite trust him.',
          'Melkor once nearly won him over, but his wife Uinen brought him back. He taught the Teleri to build ships.',
        ],
      },
      {
        id: 'uinen',
        name: 'Uinen',
        tagline: 'lady of the seas',
        x: 0.45,
        y: 0.47,
        glow: '#8fe0d4',
        lore: [
          'Her hair lies spread through all the waters under the sky. She can calm the waves when Ossë is wild, and sailors call on her.',
          'She wept for the mariners killed at Alqualondë, and the sea rose against the ships of the Noldor. The Númenóreans honoured her as highly as the Valar.',
        ],
      },
      {
        id: 'melian',
        name: 'Melian',
        tagline: 'who became a queen',
        x: 0.78,
        y: 0.56,
        glow: '#c8a8ff',
        size: 1.15,
        art: TALE_ART['melian-nan-elmoth'],
        lore: [
          'She tended the trees in Lórien’s gardens, and nightingales went with her wherever she walked.',
          'In Middle-earth she met the Elf Thingol, and became queen of Doriath. Their daughter was Lúthien, and through her the blood of the Maiar lives on in Elrond and Aragorn.',
        ],
      },
      {
        id: 'olorin',
        name: 'Olórin',
        tagline: 'the wisest of them',
        x: 0.34,
        y: 0.74,
        glow: '#dfe3ea',
        size: 1.15,
        lore: [
          'He lived in Lórien, but often went to Nienna, and learned pity and patience from her.',
          'He walked among the Elves unseen, or looking like one of them, and they did not know where the good thoughts came from.',
          'In the Third Age he was sent over the sea in the shape of an old man. Most people know him as Gandalf.',
        ],
      },
    ],
  },
  {
    id: 'enemies',
    name: 'The Enemies',
    note: 'Not all who came down came to build. One wanted the world for himself, and he did not come alone.',
    bonds: [
      ['melkor', 'sauron'],
      ['melkor', 'balrogs'],
    ],
    powers: [
      {
        id: 'melkor',
        name: 'Melkor',
        tagline: 'he who arises in might',
        x: 0.5,
        y: 0.22,
        glow: '#ff4a1e',
        size: 1.7,
        art: TALE_ART['Morgoth2'],
        lore: [
          'He was given more power and knowledge than any other of the Ainur, and had a share in the gifts of them all. He is no longer counted among the Valar.',
          'He wanted light, and when he could not have it for himself alone he turned to fire and darkness. He could no longer make, only spoil what others had made.',
          'After he stole the Silmarils, Fëanor gave him another name: Morgoth, the Black Enemy of the World.',
        ],
      },
      {
        id: 'sauron',
        name: 'Sauron',
        tagline: 'the greatest of his servants',
        x: 0.26,
        y: 0.56,
        glow: '#ffae3a',
        size: 1.25,
        art: TALE_ART['sauron-werewolf'],
        lore: [
          'A Maia of Aulë’s people, who loved order and hated waste. Melkor’s strength drew him, for with it things got done quickly.',
          'For a long time he was less evil than his master only in this, that he served someone other than himself. Then he rose again, and made the One Ring.',
        ],
      },
      {
        id: 'balrogs',
        name: 'The Balrogs',
        tagline: 'the Valaraukar, demons of might',
        x: 0.74,
        y: 0.62,
        glow: '#ff6a2a',
        size: 1.25,
        art: TALE_ART['balrog'],
        lore: [
          'Spirits of fire whom Melkor won over when he was still splendid. They carry whips of flame, and terror goes before them.',
          'Their lord was Gothmog, who met his end in a fountain in Gondolin. One of them fled, and hid deep down under Moria.',
        ],
      },
    ],
  },
];
