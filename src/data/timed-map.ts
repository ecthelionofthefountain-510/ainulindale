/** What a map with a line of years beneath it is made of; see components/timed-map. */

export interface Moment {
  when: string;
  title: string;
  /** Three or four lines on a phone; the panel does not grow. */
  text: string;
}

export interface MapPlace {
  id: string;
  name: string;
  tagline: string;
  /** Fractions of the chart. */
  x: number;
  y: number;
  glow: string;
  /** Put the name over the glow, when a neighbour is in the way below. */
  nameAbove?: boolean;
  /** A painting from the tales, if there is one. */
  art?: number;
  /** The moment from which the place is there at all. */
  since?: number;
  lore: string[];
  /** What the place has come to, from a certain moment on; the latest one counts. */
  later: { from: number; text: string }[];
}
