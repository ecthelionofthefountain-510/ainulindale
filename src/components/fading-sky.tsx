/**
 * What there is to see in Middle-earth while the Third Age wears away: the wizards
 * coming, the North falling, Dwarves and riders on the move, and one small ring that
 * hardly moves at all. Fills the chart; everything follows from the moment, `at`.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';

import { Building, Built } from '@/components/built';
import { AWAY, Battle, Host, Hosts, Spot } from '@/components/hosts';
import {
  ANGMAR,
  BALROG,
  BURGLAR,
  EORL,
  FADING_MOMENTS,
  FOUND,
  LOST,
  MORGUL,
  NORTH,
  PARTY,
  RETURN,
  SHIRE,
  SMAUG,
  SPLIT,
  WIZARDS,
} from '@/data/fading';
import { RINGS } from '@/data/rings';

const GLOW = require('../../assets/glow.png') as number;
const GATE = require('../../assets/rings/gate.webp') as number;
const VALLEY = require('../../assets/rings/rivendell.webp') as number;
const TOWER = require('../../assets/rings/tower.webp') as number;
const GONDOR = require('../../assets/rings/gondor.webp') as number;
const ARNOR = require('../../assets/rings/arnor.webp') as number;
export const FADING_ART = [GATE, VALLEY, TOWER, GONDOR, ARNOR];

const BUILT: Building[] = [
  { art: GATE, x: 868, y: 464, w: 51, h: 56, since: LOST, until: PARTY },
  { art: VALLEY, x: 806, y: 311, w: 104, h: 97, since: LOST, until: PARTY },
  { art: GONDOR, x: 1189, y: 750, w: 215, h: 83, since: LOST, until: PARTY },
  // Elendil's city by the lake, left empty; and the one in the downs.
  { art: ARNOR, x: 481, y: 282, w: 75, h: 68, since: LOST, until: LOST },
  { art: ARNOR, x: 588, y: 274, w: 75, h: 68, since: LOST, until: SHIRE },
  // Orthanc, which Gondor built, and left.
  { art: TOWER, x: 842, y: 586, w: 40, h: 48, since: LOST, until: PARTY },
  { art: TOWER, x: 879, y: 128, w: 52, h: 62, since: ANGMAR, until: SHIRE },
  { art: TOWER, x: 1121, y: 452, w: 48, h: 57, since: WIZARDS, until: PARTY },
  { art: TOWER, x: 1505, y: 710, w: 115, h: 137, since: RETURN, until: PARTY },
];

const GLADDEN: Spot = [1003, 425];
const FORNOST: Spot = [640, 345];
const CARN_DUM: Spot = [905, 185];
const DEEP: Spot = [893, 488];
const MOUNTAIN: Spot = [1386, 262];
const HILL: Spot = [1145, 500];
const MORGUL_VALE: Spot = [1395, 800];
const BARAD_DUR: Spot = [1562, 800];
const HAVENS: Spot = [350, 410];
const HOBBITON: Spot = [495, 470];

const HOSTS: Host[] = [
  // Isildur's men, and then what became of his kingdom.
  { id: 'isildur', color: '#dfe8ff', count: 5, size: 26, wide: 12, stages: [{ from: LOST, to: [1030, 450] }, AWAY(SPLIT, [1030, 450])] },
  {
    id: 'arthedain',
    color: '#dfe8ff',
    count: 8,
    size: 26,
    wide: 11,
    stages: [
      { from: LOST, to: FORNOST },
      // North into the ice; and those who come back are only rangers.
      AWAY(NORTH, [560, 130], [520, 260], 1800),
      { from: BALROG, to: [610, 420] },
    ],
  },
  { id: 'cardolan', color: '#9fc4ff', count: 6, size: 26, wide: 11, stages: [AWAY(LOST, FORNOST), { from: SPLIT, to: [650, 590] }, AWAY(ANGMAR, [650, 590], undefined, 3200)] },
  { id: 'rhudaur', color: '#ffd0a0', count: 6, size: 26, wide: 11, stages: [AWAY(LOST, FORNOST), { from: SPLIT, to: [790, 345] }, { from: ANGMAR, to: [745, 400] }, AWAY(SHIRE, [790, 345])] },
  {
    id: 'angmar',
    color: '#ff4a24',
    count: 14,
    size: 30,
    wide: 13,
    stages: [
      AWAY(LOST, CARN_DUM),
      { from: ANGMAR, to: [720, 405], via: [800, 220], wait: 900 },
      { from: SHIRE, to: [860, 235] },
      { from: NORTH, to: [660, 330], via: [780, 200] },
      AWAY(BALROG, CARN_DUM),
    ],
  },
  {
    id: 'fleet',
    color: '#ffe9a8',
    count: 11,
    size: 26,
    wide: 12,
    stages: [AWAY(LOST, [1200, 1010]), { from: NORTH, to: [590, 375], via: [-60, 860], wait: 2400 }, AWAY(BALROG, [300, 480])],
  },
  { id: 'glorfindel', color: '#8ff0d0', count: 5, size: 26, wide: 10, stages: [AWAY(LOST, [858, 370]), { from: NORTH, to: [700, 375], wait: 3600 }, AWAY(BALROG, [858, 370])] },
  { id: 'hobbits', color: '#a8f07a', count: 9, size: 24, wide: 11, stages: [AWAY(LOST, [770, 420]), { from: SHIRE, to: HOBBITON, via: [620, 380] }] },

  // The five who came over the sea. Two of them went east, and no one knows more.
  { id: 'saruman', color: '#ffffff', count: 1, size: 54, wide: 0, stages: [AWAY(LOST, [120, 540]), { from: WIZARDS, to: [760, 600], via: [420, 420] }, { from: FOUND, to: [960, 550] }, { from: SMAUG, to: [862, 612] }, { from: BURGLAR, to: [1105, 545], wait: 1800 }, { from: RETURN, to: [862, 612] }] },
  {
    id: 'gandalf',
    color: '#a9c4ff',
    count: 1,
    size: 54,
    wide: 0,
    stages: [
      AWAY(LOST, [110, 560]),
      { from: WIZARDS, to: [600, 480], via: [400, 430], wait: 700 },
      { from: NORTH, to: [800, 420] },
      { from: FOUND, to: [1015, 545] },
      { from: SMAUG, to: [1080, 480] },
      { from: BURGLAR, to: [1100, 500], via: [800, 360], wait: 1400 },
      { from: RETURN, to: [740, 430] },
      { from: PARTY, to: [545, 440], wait: 800 },
    ],
  },
  { id: 'radagast', color: '#e0a860', count: 1, size: 54, wide: 0, stages: [AWAY(LOST, [100, 580]), { from: WIZARDS, to: [1035, 360], via: [420, 440], wait: 1400 }] },
  { id: 'blue', color: '#4f8cff', count: 2, size: 50, wide: 30, stages: [AWAY(LOST, [90, 600]), AWAY(WIZARDS, [1650, 590], [900, 640], 2000)] },

  // Durin's folk, from one lost home to the next.
  {
    id: 'dwarves',
    color: '#ffa640',
    count: 10,
    size: 26,
    wide: 11,
    stages: [
      { from: LOST, to: DEEP },
      { from: BALROG, to: MOUNTAIN, via: [1080, 190], wait: 2600 },
      { from: SMAUG, to: [405, 470], via: [900, 260], wait: 3000 },
      { from: BURGLAR, to: MOUNTAIN, via: [850, 330] },
    ],
  },
  { id: 'balrog', color: '#ff5a1a', count: 1, size: 120, wide: 0, stages: [AWAY(LOST, [893, 520]), { from: BALROG, to: [893, 485] }] },
  {
    id: 'riders',
    color: '#b8f08a',
    count: 12,
    size: 26,
    wide: 12,
    stages: [AWAY(LOST, [1040, 220]), { from: EORL, to: [1095, 690], via: [1050, 480], wait: 1400 }, { from: SMAUG, to: [955, 735] }],
  },
  { id: 'easterlings', color: '#ff4a24', count: 12, size: 28, wide: 13, stages: [AWAY(LOST, [1400, 540]), { from: EORL, to: [1130, 715] }, AWAY(SMAUG, [1400, 540])] },
  { id: 'smaug', color: '#ff3a14', count: 1, size: 130, wide: 0, stages: [AWAY(LOST, [1180, 110]), { from: SMAUG, to: MOUNTAIN, via: [1330, 60] }, AWAY(BURGLAR, [1420, 330], [1470, 240], 2200)] },
  { id: 'orcs', color: '#ff4a24', count: 12, size: 28, wide: 12, stages: [AWAY(LOST, [960, 200]), { from: BURGLAR, to: [1345, 300], via: [1150, 130], wait: 3600 }, AWAY(RETURN, [960, 200])] },

  // The lord of the Nine, in the North and in Mordor; and the others.
  {
    id: 'witch-king',
    color: '#c9a8ff',
    count: 1,
    size: 90,
    wide: 0,
    stages: [AWAY(LOST, BARAD_DUR), { from: ANGMAR, to: CARN_DUM }, { from: NORTH, to: [690, 300], via: [800, 200] }, { from: BALROG, to: [1520, 790], via: [1250, 420], wait: 600 }, { from: MORGUL, to: MORGUL_VALE }, { from: PARTY, to: [770, 690], via: [1180, 640], wait: 2200 }],
  },
  { id: 'nine', color: '#c9a8ff', count: 8, size: 30, wide: 20, stages: [AWAY(LOST, BARAD_DUR), { from: BALROG, to: [1520, 790] }, { from: MORGUL, to: MORGUL_VALE }, { from: PARTY, to: [770, 690], via: [1180, 640], wait: 2200 }] },
  { id: 'corpse-light', color: '#7affb8', count: 1, size: 88, wide: 0, stages: [AWAY(LOST, [1380, 795]), { from: MORGUL, to: [1380, 795], wait: 2600 }] },
  {
    id: 'sauron',
    color: '#ff5a1a',
    count: 1,
    size: 100,
    wide: 0,
    stages: [AWAY(LOST, [1640, 560]), { from: WIZARDS, to: HILL, via: [1400, 560], wait: 1800 }, { from: BURGLAR, to: BARAD_DUR, via: [1380, 600], wait: 3200 }, { from: RETURN, to: [1562, 722], wait: 1800 }],
  },

  { id: 'bilbo', color: '#fff0a0', count: 1, size: 44, wide: 0, stages: [AWAY(LOST, HOBBITON), { from: PARTY, to: [850, 375], via: [660, 400], wait: 1500 }] },
  // And the one thing that they all look for.
  {
    id: 'ring',
    color: '#ffc21a',
    count: 1,
    size: 56,
    wide: 0,
    ring: true,
    stages: [
      { from: LOST, to: GLADDEN },
      { from: FOUND, to: [925, 405], via: [1010, 370], wait: 1800 },
      { from: BURGLAR, to: [480, 440], via: [1750, 40], wait: 1200 },
    ],
  },
];

/** Where there is fighting, and when. */
const BATTLES: { spot: Spot; when: number; size: number; wait: number }[] = [
  { spot: [1020, 440], when: LOST, size: 190, wait: 600 },
  { spot: [715, 420], when: ANGMAR, size: 220, wait: 3600 },
  { spot: FORNOST, when: NORTH, size: 230, wait: 2600 },
  { spot: DEEP, when: BALROG, size: 220, wait: 400 },
  { spot: MORGUL_VALE, when: MORGUL, size: 180, wait: 900 },
  { spot: [1115, 700], when: EORL, size: 220, wait: 3400 },
  { spot: MOUNTAIN, when: SMAUG, size: 260, wait: 2600 },
  { spot: [1380, 285], when: BURGLAR, size: 220, wait: 4600 },
];

export function FadingSky({ at, width, height }: { at: number; width: number; height: number }) {
  const still = useReducedMotion();
  const beat = useSharedValue(0.2);
  useEffect(() => {
    if (!still) beat.value = withRepeat(withTiming(1.2, { duration: 9000, easing: Easing.linear }), -1, false);
  }, [beat, still]);

  const scale = width / RINGS.w;
  const { mordor, wood, north } = FADING_MOMENTS[at];
  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', pointerEvents: 'none', height }]}>
      {BUILT.map((b, i) => (
        <Built key={i} of={b} at={at} scale={scale} />
      ))}
      {/* Always a little dusk, or the lights would be lost on the bright parchment. */}
      <View style={styles.dim} />
      <Shade from={BARAD_DUR} deep={mordor} reach={1900} scale={scale} />
      <Shade from={[1110, 430]} deep={wood} reach={760} scale={scale} wait={at === BURGLAR ? 3400 : 0} />
      <Shade from={CARN_DUM} deep={north} reach={1250} scale={scale} />

      {BATTLES.map((b) => (
        <Battle key={b.when} on={at === b.when} wait={b.wait} beat={beat} x={b.spot[0] * scale} y={b.spot[1] * scale} size={b.size * scale} />
      ))}
      <Hosts hosts={HOSTS} at={at} beat={beat} scale={scale} still={still} />
    </View>
  );
}

/** A darkness that spreads from one place. */
function Shade({ from, deep, reach, scale, wait = 0 }: { from: Spot; deep: number; reach: number; scale: number; wait?: number }) {
  const shadow = useSharedValue(deep);
  useEffect(() => {
    shadow.value = withDelay(wait, withTiming(deep, { duration: 2400 }));
  }, [deep, wait, shadow]);
  const style = useAnimatedStyle(() => ({ opacity: Math.min(1, shadow.value * 1.1), transform: [{ scale: 0.4 + 0.6 * shadow.value }] }));
  const size = reach * scale;
  return (
    <Animated.View style={[{ position: 'absolute', left: from[0] * scale - size / 2, top: from[1] * scale - size / 2, width: size, height: size }, style]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#14060a" />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(18,6,12,0.2)' },
});
