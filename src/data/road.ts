/**
 * The road from Bag End to Mount Doom, walked a page to the mile. The miles are
 * the usual rough reckoning of the Ring-bearer's journey; the places are
 * fractions of assets/middle-earth.webp.
 */
export interface Stage {
  name: string;
  mile: number;
  x: number;
  y: number;
  /** Which side of the road its name stands on, where there is room for one. */
  label?: 'above' | 'below' | 'left' | 'right';
}

export const STAGES: Stage[] = [
  { name: 'Bag End', mile: 0, x: 0.1, y: 0.2, label: 'above' },
  { name: 'Bree', mile: 135, x: 0.205, y: 0.228 },
  { name: 'Weathertop', mile: 240, x: 0.29, y: 0.232 },
  { name: 'Rivendell', mile: 458, x: 0.435, y: 0.29, label: 'left' },
  { name: 'Moria', mile: 800, x: 0.47, y: 0.395 },
  { name: 'Lothlórien', mile: 920, x: 0.535, y: 0.465, label: 'left' },
  { name: 'Rauros', mile: 1309, x: 0.715, y: 0.53, label: 'right' },
  { name: 'the Dead Marshes', mile: 1400, x: 0.765, y: 0.6 },
  { name: 'Cirith Ungol', mile: 1650, x: 0.75, y: 0.68 },
  { name: 'Mount Doom', mile: 1779, x: 0.86, y: 0.695, label: 'below' },
];

export const ROAD_LENGTH = STAGES[STAGES.length - 1].mile;
export const RIVENDELL_MILE = 458;

/** The point `mile` along the road, on a smooth curve through the stages. */
export function roadPoint(mile: number): { x: number; y: number } {
  const m = Math.max(0, Math.min(ROAD_LENGTH, mile));
  const i = Math.min(
    STAGES.length - 2,
    STAGES.findIndex((s, k) => k === STAGES.length - 1 || m < STAGES[k + 1].mile),
  );
  const [a, b, c, d] = [STAGES[Math.max(0, i - 1)], STAGES[i], STAGES[i + 1], STAGES[Math.min(STAGES.length - 1, i + 2)]];
  const u = (m - b.mile) / (c.mile - b.mile);
  const curve = (p: number, q: number, r: number, s: number) =>
    0.5 * (2 * q + (r - p) * u + (2 * p - 5 * q + 4 * r - s) * u * u + (3 * q - p - 3 * r + s) * u * u * u);
  return { x: curve(a.x, b.x, c.x, d.x), y: curve(a.y, b.y, c.y, d.y) };
}

/** Where so many pages have brought you. Past Mount Doom the road begins again. */
export function whereabouts(pages: number) {
  const arrived = pages > 0 && pages % ROAD_LENGTH === 0;
  const mile = arrived ? ROAD_LENGTH : pages % ROAD_LENGTH;
  const journey = arrived ? pages / ROAD_LENGTH : Math.floor(pages / ROAD_LENGTH) + 1;
  const last = [...STAGES].reverse().find((s) => s.mile <= mile) ?? STAGES[0];
  const next = STAGES.find((s) => s.mile > mile) ?? null;
  return { mile, journey, last, next };
}
