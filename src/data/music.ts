/**
 * The Ainulindalë in ten verses: what is told, and for how long, in seconds. What is
 * to be seen in each is drawn by components/music-sky, and what is to be heard is
 * struck when the verse begins.
 */
import type { CUES } from '@/data/soundscapes';

export interface Verse {
  text: string;
  lasts: number;
  cue?: keyof typeof CUES;
  /** A single word, said aloud. */
  loud?: boolean;
}

/** The verses by name. */
export const ERU = 0;
export const AINUR = 1;
export const THEME = 2;
export const DISCORD = 3;
export const SECOND = 4;
export const THIRD = 5;
export const CHORD = 6;
export const VISION = 7;
export const EA = 8;
export const DESCENT = 9;

export const VERSES: Verse[] = [
  { text: 'Before there was a world there was Eru, the One. The Elves call him Ilúvatar, Father of All.', lasts: 8 },
  { text: 'Out of his thought he made the Ainur, the Holy Ones. They were with him before anything else was.', lasts: 9 },
  { text: 'He gave them a theme, and they sang. First one by one, and then all together, until the Void was no longer empty.', lasts: 10, cue: 'firstTheme' },
  { text: 'But Melkor, the mightiest, wanted a music of his own. Around him the song faltered, and some began to sing with him.', lasts: 10, cue: 'discord' },
  { text: 'Ilúvatar smiled and raised his hand, and a second theme began, new and yet like the first. Melkor’s noise rose against it.', lasts: 10, cue: 'secondTheme' },
  { text: 'The third theme was soft at first, slow and full of sorrow, and its beauty came from the sorrow. In it were Elves and Men.', lasts: 11, cue: 'thirdTheme' },
  { text: 'Then Ilúvatar rose, and his face was terrible. In one single chord the Music ended.', lasts: 9, cue: 'chord' },
  { text: 'He showed them what they had been singing: a world, held up in the Void. Even Melkor’s storms had made it fairer.', lasts: 11, cue: 'vision' },
  { text: 'Eä! Let it be!', lasts: 8, cue: 'ea', loud: true },
  { text: 'Those who loved the world most went down into it, to make what they had sung. They are its Powers, the Valar.', lasts: 11, cue: 'descent' },
];

/** When each verse begins, and last of all when it is over. */
export const BEGINS = VERSES.reduce<number[]>((all, v) => [...all, all[all.length - 1] + v.lasts], [0]);
export const MUSIC_ENDS = BEGINS[VERSES.length];
/** When there is something to look at in a verse, for anyone who would rather have things still. */
export const stillOf = (verse: number) => BEGINS[verse] + VERSES[verse].lasts * (verse === CHORD ? 0.3 : 0.72);
