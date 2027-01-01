/**
 * The runes of Thrór's map, as strokes. Tolkien wrote that map in the old English
 * runes, letter for letter, with one sign for "th" and one for "ng"; k, c and q
 * share one, and so do u and v, and i and j. Each rune is ten high.
 */
interface Rune {
  w: number;
  d: string;
}

const RUNES: Record<string, Rune> = {
  a: { w: 4.5, d: 'M0 0V10M0 0L2.4 2.2L4.5 .6M0 3.4L3.6 6.4' },
  b: { w: 4, d: 'M0 0V10M0 0L4 2.5L0 5L4 7.5L0 10' },
  c: { w: 4, d: 'M0 0V10M0 4L4 6.4V10' },
  d: { w: 5.5, d: 'M0 0V10L5.5 0V10L0 0' },
  e: { w: 5.5, d: 'M0 10V0L2.75 2.8L5.5 0V10' },
  f: { w: 4.5, d: 'M0 0V10M0 3.4L4.2 0M0 6.6L4.5 3' },
  g: { w: 5.4, d: 'M0 0L5.4 10M5.4 0L0 10' },
  h: { w: 5, d: 'M0 0V10M5 0V10M0 2.8L5 4.8M0 5.4L5 7.4' },
  i: { w: 0, d: 'M0 0V10' },
  l: { w: 3.8, d: 'M0 0V10M0 0L3.8 3.2' },
  m: { w: 5.5, d: 'M0 10V0L5.5 4.6M5.5 10V0L0 4.6' },
  n: { w: 4, d: 'M2 0V10M0 3.4L4 6.4' },
  o: { w: 4.5, d: 'M0 0V10M0 0L2.4 2.2L4.5 .6M0 3.6L2.4 5.8L4.5 4.2' },
  p: { w: 5, d: 'M0 0V10M0 0L2.5 2.6L5 0M0 10L2.5 7.4L5 10' },
  r: { w: 4.2, d: 'M0 0V10M0 0L4 2.5L0 5L4.2 10' },
  s: { w: 3.8, d: 'M0 0V6.2L3.8 3.8V10' },
  t: { w: 5, d: 'M2.5 0V10M0 2.8L2.5 0L5 2.8' },
  u: { w: 4.6, d: 'M0 10V0L4.6 3.6V10' },
  w: { w: 4, d: 'M0 0V10M0 0L4 2.6L0 5.2' },
  x: { w: 5, d: 'M2.5 0V10M2.5 4.8L0 .6M2.5 4.8L5 .6' },
  y: { w: 4.8, d: 'M0 10V0L4.8 3.6V10M2.4 5.4V10' },
  z: { w: 5, d: 'M2.5 0V10M2.5 5.2L0 9.4M2.5 5.2L5 9.4' },
  th: { w: 3.8, d: 'M0 0V10M0 2.4L3.8 5L0 7.6' },
  ng: { w: 5, d: 'M0 0L5 5L0 10M5 0L0 5L5 10' },
  ä: { w: 4, d: 'M0 0V10M0 0L4 2.8M0 3.4L4 6.2' },
  ö: { w: 5, d: 'M0 10L4.7 3.7L2.5 0L.3 3.7L5 10' },
};

const SAME: Record<string, string> = { k: 'c', j: 'i', v: 'u', å: 'a', æ: 'ä', ø: 'ö' };

/** The signs as they are taught on the stone, each with what it stands for. */
export const ALPHABET: [sign: string, letters: string][] = [
  ['a', 'a'], ['b', 'b'], ['c', 'c k'], ['d', 'd'], ['e', 'e'], ['f', 'f'], ['g', 'g'], ['h', 'h'], ['i', 'i j'],
  ['l', 'l'], ['m', 'm'], ['n', 'n'], ['o', 'o'], ['p', 'p'], ['r', 'r'], ['s', 's'], ['t', 't'], ['u', 'u v'],
  ['w', 'w'], ['x', 'x'], ['y', 'y'], ['z', 'z'], ['th', 'th'], ['ng', 'ng'], ['ä', 'æ ä'], ['ö', 'ö'],
];

/** A word in signs. What has no rune is left out. */
function signs(word: string): string[] {
  const out: string[] = [];
  // Accents go, but å, ä and ö are letters of their own.
  const plain = word
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^a-zåäöæø]/g, (c) => c.normalize('NFD').replace(/[^a-z]/g, ''));
  for (let i = 0; i < plain.length; i++) {
    const two = plain.slice(i, i + 2);
    if (two === 'th' || two === 'ng') {
      out.push(two);
      i++;
    } else if (plain[i] === 'q') {
      out.push('c');
      // "Qu" is written cw.
      if (plain[i + 1] === 'u') {
        out.push('w');
        i++;
      }
    } else out.push(SAME[plain[i]] ?? plain[i]);
  }
  return out;
}

const GAP = 2.6;
const ROW = 14;

interface Row {
  d: string;
  width: number;
}

const shift = (d: string, dx: number) =>
  d.replace(/([ML])(-?[\d.]+) /g, (_, c: string, x: string) => `${c}${+(Number(x) + dx).toFixed(2)} `);

function row(words: string[][]): Row {
  let x = 0;
  let d = '';
  words.forEach((word, i) => {
    if (i > 0) {
      // Two points between the words, as the Dwarves did.
      d += `M${(x + 0.4).toFixed(2)} 3.4v.02M${(x + 0.4).toFixed(2)} 6.6v.02`;
      x += 0.8 + GAP;
    }
    for (const sign of word) {
      d += shift(RUNES[sign].d, x);
      x += RUNES[sign].w + GAP;
    }
  });
  return { d, width: Math.max(0, x - GAP) };
}

/** Every way to break the words into this many rows, the widest row as narrow as can be. */
function rows(words: string[][], count: number): Row[] {
  if (count <= 1) return [row(words)];
  let best: Row[] | null = null;
  for (let first = 1; first <= words.length - count + 1; first++) {
    const made = [row(words.slice(0, first)), ...rows(words.slice(first), count - 1)];
    if (!best || Math.max(...made.map((r) => r.width)) < Math.max(...best.map((r) => r.width))) best = made;
  }
  return best ?? [row(words)];
}

export const hasRunes = (text: string) => text.split(/\s+/).some((w) => signs(w).length > 0);

/**
 * The text cut into stone, as an SVG of the given shape (width / height). It is
 * broken into as many rows as make the runes largest.
 */
export function carve(text: string, ratio: number, look: { cut: string; lit: string } = { cut: '#05080d', lit: 'rgba(205,224,255,0.42)' }): string {
  const words = text.split(/\s+/).map(signs).filter((w) => w.length > 0);
  if (words.length === 0) return '';
  let best = { scale: 0, rows: [] as Row[], w: 0, h: 0 };
  for (let n = 1; n <= Math.min(3, words.length); n++) {
    const made = rows(words, n);
    const w = Math.max(18, ...made.map((r) => r.width)) + 4;
    const h = (n - 1) * ROW + 14;
    const scale = Math.min(ratio / w, 1 / h);
    if (scale > best.scale) best = { scale, rows: made, w, h };
  }
  // The box takes the shape that was asked for, with the rows in its middle.
  const W = Math.max(best.w, best.h * ratio);
  const H = W / ratio;
  const top = (H - (best.rows.length - 1) * ROW - 10) / 2;
  const strokes = (dx: number, dy: number) =>
    best.rows.map((r, i) => `<path transform="translate(${((W - r.width) / 2 + dx).toFixed(2)} ${(top + i * ROW + dy).toFixed(2)})" d="${r.d}"/>`).join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(2)} ${H.toFixed(2)}" width="${Math.round(W * 20)}" height="${Math.round(H * 20)}" fill="none" stroke-linecap="square" stroke-linejoin="miter">` +
    `<g stroke="${look.lit}" stroke-width="1.15">${strokes(0.28, 0.34)}</g><g stroke="${look.cut}" stroke-width="1.05">${strokes(0, 0)}</g></svg>`
  );
}

/** One sign by itself, for the alphabet. */
export function signPicture(sign: string, colour: string): string {
  const { w, d } = RUNES[sign];
  return asPicture(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(w - 8) / 2} -1 8 12" width="160" height="240" fill="none" stroke="${colour}" stroke-width="1" stroke-linecap="square"><path d="${d}"/></svg>`,
  );
}

export const asPicture = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
