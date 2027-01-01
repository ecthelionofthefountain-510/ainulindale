/**
 * What there is to see in Middle-earth in the Second Age: cities that rise and fall,
 * the rings and where they went, the hosts on the march, and the darkness out of
 * Mordor. Fills the chart; everything follows from the moment, `at`.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { ALLIANCE, CUT, FLEET, FORGING, GIFTS, NINE, ONE, PEACE, REALMS, RINGS, RINGS_MOMENTS, SACK, SMITHS, TAKEN, TOWER } from '@/data/rings';

const GLOW = require('../../assets/glow.png') as number;
const EREGION = require('../../assets/rings/eregion.webp') as number;
const GATE = require('../../assets/rings/gate.webp') as number;
const VALLEY = require('../../assets/rings/rivendell.webp') as number;
const DARK_TOWER = require('../../assets/rings/tower.webp') as number;
const GONDOR = require('../../assets/rings/gondor.webp') as number;
const ARNOR = require('../../assets/rings/arnor.webp') as number;
export const RINGS_ART = [EREGION, GATE, VALLEY, DARK_TOWER, GONDOR, ARNOR];

/** What is built and torn down: where it lies in the painting, and its first and last moment. */
const BUILT = [
  { art: EREGION, x: 724, y: 514, w: 104, h: 67, since: SMITHS, until: ONE },
  { art: GATE, x: 868, y: 464, w: 51, h: 56, since: PEACE, until: CUT },
  { art: VALLEY, x: 806, y: 311, w: 104, h: 97, since: SACK, until: CUT },
  { art: DARK_TOWER, x: 1505, y: 710, w: 115, h: 137, since: ONE, until: ALLIANCE },
  { art: GONDOR, x: 1189, y: 750, w: 215, h: 83, since: REALMS, until: CUT },
  { art: ARNOR, x: 481, y: 282, w: 75, h: 68, since: REALMS, until: CUT },
];

type Spot = [number, number];
const LINDON: Spot = [318, 440];
const SMITHY: Spot = [775, 545];
const MOUNTAIN: Spot = [1540, 762];
const BARAD_DUR: Spot = [1562, 800];
const PLAIN: Spot = [1385, 700];
const VALE: Spot = [862, 380];

/** Where a light is from a certain moment on, and the bend in the road that it took there. */
interface Stage {
  from: number;
  to: Spot;
  via?: Spot;
  /** Gone from sight when it has come there. */
  out?: boolean;
  /** Ms before it sets out. */
  wait?: number;
}
interface Host {
  id: string;
  color: string;
  count: number;
  size: number;
  /** How far apart they go, in the painting's pixels. */
  wide: number;
  /** Drawn as a ring, and not as a spark. */
  ring?: boolean;
  stages: Stage[];
}
const AWAY = (from: number, to: Spot, via?: Spot, wait?: number): Stage => ({ from, to, via, wait, out: true });

const HOSTS: Host[] = [
  {
    id: 'lindon',
    color: '#bcd6ff',
    count: 9,
    size: 24,
    wide: 10,
    stages: [
      { from: PEACE, to: LINDON },
      { from: FLEET, to: [600, 520], via: [470, 400], wait: 2200 },
      { from: NINE, to: LINDON },
      { from: ALLIANCE, to: PLAIN, via: [880, 380], wait: 400 },
      { from: CUT, to: [1490, 800] },
    ],
  },
  {
    id: 'smiths',
    color: '#ffbe3a',
    count: 8,
    size: 24,
    wide: 11,
    stages: [
      AWAY(PEACE, LINDON),
      { from: SMITHS, to: SMITHY, via: [560, 400] },
      { from: SACK, to: VALE, via: [760, 440], wait: 2800 },
      AWAY(NINE, VALE),
    ],
  },
  {
    id: 'orcs',
    color: '#ff4a24',
    count: 16,
    size: 30,
    wide: 15,
    stages: [
      AWAY(PEACE, BARAD_DUR),
      { from: SACK, to: [765, 535], via: [1010, 800] },
      AWAY(FLEET, BARAD_DUR, [950, 760], 3200),
      { from: ALLIANCE, to: [1478, 745] },
      AWAY(CUT, BARAD_DUR),
    ],
  },
  {
    id: 'fleet',
    color: '#ffffff',
    count: 12,
    size: 24,
    wide: 12,
    stages: [
      AWAY(PEACE, [130, 860]),
      { from: FLEET, to: [650, 590], via: [330, 700] },
      AWAY(NINE, [200, 800]),
      { from: TAKEN, to: [1085, 962], via: [600, 1030] },
      AWAY(REALMS, [200, 960], [600, 1030]),
    ],
  },
  {
    id: 'elendil',
    color: '#dfe8ff',
    count: 4,
    size: 26,
    wide: 9,
    stages: [
      AWAY(PEACE, [140, 700]),
      { from: REALMS, to: [535, 330], via: [330, 400] },
      { from: ALLIANCE, to: [1355, 712], via: [880, 380], wait: 400 },
      { from: CUT, to: [1500, 830] },
    ],
  },
  {
    id: 'isildur',
    color: '#ffe9a8',
    count: 5,
    size: 26,
    wide: 9,
    stages: [
      AWAY(PEACE, [180, 940]),
      { from: REALMS, to: [1300, 800], via: [880, 1080] },
      { from: ALLIANCE, to: [1340, 730] },
      { from: CUT, to: [1520, 790] },
    ],
  },
  {
    id: 'nine',
    color: '#c9a8ff',
    count: 9,
    size: 30,
    wide: 44,
    stages: [
      AWAY(PEACE, BARAD_DUR),
      { from: NINE, to: [1425, 740] },
      AWAY(TAKEN, BARAD_DUR),
      { from: ALLIANCE, to: [1560, 790] },
      AWAY(CUT, BARAD_DUR),
    ],
  },
  // He himself: a fire at first, then a fair light, and a fire again.
  { id: 'annatar', color: '#ffd24a', count: 1, size: 110, wide: 0, stages: [AWAY(PEACE, [1100, 700]), { from: GIFTS, to: SMITHY, via: [-250, 220] }, AWAY(ONE, MOUNTAIN, [1100, 760])] },
  {
    id: 'sauron',
    color: '#ff5a1a',
    count: 1,
    size: 130,
    wide: 0,
    stages: [
      AWAY(PEACE, BARAD_DUR),
      { from: TOWER, to: BARAD_DUR },
      AWAY(GIFTS, BARAD_DUR),
      { from: ONE, to: MOUNTAIN },
      { from: SACK, to: [800, 560], via: [1010, 800] },
      { from: FLEET, to: BARAD_DUR, via: [950, 760], wait: 3200 },
      { from: TAKEN, to: [150, 980], via: [1100, 1040], out: true, wait: 1800 },
      { from: REALMS, to: BARAD_DUR, via: [800, 900], wait: 2500 },
      AWAY(CUT, BARAD_DUR, undefined, 2600),
    ],
  },
  // The Three: to Lindon, and to the wood in the east.
  { id: 'vilya', color: '#4f9cff', count: 1, size: 40, wide: 0, ring: true, stages: [AWAY(PEACE, SMITHY), { from: FORGING, to: [752, 500], wait: 3200 }, { from: ONE, to: [300, 400], wait: 2500 }, { from: NINE, to: [840, 330] }] },
  { id: 'narya', color: '#ff5470', count: 1, size: 40, wide: 0, ring: true, stages: [AWAY(PEACE, SMITHY), { from: FORGING, to: [798, 500], wait: 3200 }, { from: ONE, to: [335, 410], wait: 2500 }] },
  { id: 'nenya', color: '#f2fbff', count: 1, size: 40, wide: 0, ring: true, stages: [AWAY(PEACE, SMITHY), { from: FORGING, to: [775, 482], wait: 3200 }, { from: ONE, to: [990, 540], wait: 2500 }] },
];

/** The sixteen, in a ring around the smithy; and then to Dwarves and Men. */
const SIXTEEN: Host[] = Array.from({ length: 16 }, (_, i) => {
  const turn = (i / 16) * Math.PI * 2;
  const dwarf = i < 7;
  return {
    id: `ring${i}`,
    color: '#ffb31a',
    count: 1,
    size: 30,
    wide: 0,
    ring: true,
    stages: [
      AWAY(PEACE, SMITHY),
      { from: FORGING, to: [775 + Math.cos(turn) * 92, 540 + Math.sin(turn) * 62], wait: i * 130 },
      // Taken when the city falls.
      AWAY(SACK, [1000, 700], undefined, 3000),
      AWAY(FLEET, BARAD_DUR),
      // The Seven shine out where Dwarves live; the Nine are on the hands of the riders.
      dwarf ? { from: NINE, to: [880 + ((i * 37) % 50), 190 + i * 52] as Spot } : AWAY(NINE, BARAD_DUR),
      AWAY(TAKEN, dwarf ? [880 + ((i * 37) % 50), 190 + i * 52] : BARAD_DUR),
    ],
  };
});

/** Where there is fighting, and when. */
const BATTLES: { spot: Spot; when: number; size: number; wait: number }[] = [
  { spot: SMITHY, when: SACK, size: 250, wait: 2600 },
  { spot: [655, 560], when: FLEET, size: 230, wait: 3000 },
  { spot: [1410, 705], when: ALLIANCE, size: 250, wait: 3600 },
  { spot: BARAD_DUR, when: CUT, size: 260, wait: 300 },
];

/** How long a road takes, in ms. */
const ROAD = 4600;

export function RingsSky({ at, width, height }: { at: number; width: number; height: number }) {
  const still = useReducedMotion();
  const beat = useSharedValue(0.2);
  const shadow = useSharedValue(RINGS_MOMENTS[at].shadow);
  const one = useSharedValue(0);
  const wave = useSharedValue(1);

  useEffect(() => {
    if (!still) beat.value = withRepeat(withTiming(1.2, { duration: 9000, easing: Easing.linear }), -1, false);
  }, [beat, still]);

  useEffect(() => {
    shadow.value = withDelay(at === CUT ? 2600 : 0, withTiming(RINGS_MOMENTS[at].shadow, { duration: still ? 300 : at === SACK || at === CUT ? 4200 : 1800 }));
    one.value = withDelay(at === ONE ? 1200 : 0, withTiming(at === ONE || at === CUT ? 1 : 0, { duration: 900 }));
    // It is felt all over Middle-earth when he puts it on, and again when he loses it.
    wave.value = at === ONE || at === CUT ? 0 : 1;
    if (!still && wave.value === 0) wave.value = withDelay(2400, withTiming(1, { duration: 4200, easing: Easing.out(Easing.quad) }));
  }, [at, still, shadow, one, wave]);

  const scale = width / RINGS.w;
  const reach = 2600 * scale;
  const shadowStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, shadow.value * 1.25),
    transform: [{ scale: 0.3 + 0.7 * shadow.value }],
  }));
  // Always a little dusk, or the lights would be lost on the bright parchment.
  const dimStyle = useAnimatedStyle(() => ({ opacity: 0.17 + shadow.value * 0.2 }));
  const oneStyle = useAnimatedStyle(() => ({ opacity: one.value, transform: [{ scale: 1 + 0.06 * Math.sin(beat.value * Math.PI * 10) }] }));
  const waveStyle = useAnimatedStyle(() => ({
    opacity: interpolate(wave.value, [0, 0.03, 1], [0, 0.9, 0]),
    transform: [{ scale: 0.02 + 0.98 * wave.value }],
  }));

  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', pointerEvents: 'none' }]}>
      {BUILT.map((b) => (
        <Built key={b.art} art={b.art} here={at >= b.since && at <= b.until} slow={at === b.until + 1}
          box={{ left: b.x * scale, top: b.y * scale, width: b.w * scale, height: b.h * scale }} />
      ))}

      <Animated.View style={[styles.dim, dimStyle]} />
      <Animated.View
        style={[{ position: 'absolute', left: BARAD_DUR[0] * scale - reach / 2, top: BARAD_DUR[1] * scale - reach / 2, width: reach, height: reach }, shadowStyle]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#14060a" />
      </Animated.View>

      {BATTLES.map((b) => (
        <Battle key={b.when} on={at === b.when} wait={b.wait} beat={beat} x={b.spot[0] * scale} y={b.spot[1] * scale} size={b.size * scale} />
      ))}

      {HOSTS.concat(SIXTEEN).map((h) =>
        Array.from({ length: h.count }, (_, i) => <Light key={`${h.id}${i}`} host={h} i={i} at={at} beat={beat} scale={scale} still={still} />),
      )}

      <Animated.View style={[styles.point, { left: MOUNTAIN[0] * scale, top: MOUNTAIN[1] * scale }, waveStyle]}>
        <View style={[styles.wave, { left: -width, top: -width, width: width * 2, height: width * 2, borderRadius: width }]} />
      </Animated.View>
      <Animated.View style={[styles.point, { left: MOUNTAIN[0] * scale, top: (MOUNTAIN[1] - 62) * scale }, oneStyle]}>
        <Image source={GLOW} style={styles.oneLight} contentFit="fill" tintColor="#ffb030" />
        <View style={styles.one} />
      </Animated.View>
    </View>
  );
}

function Built({ art, here, slow, box }: { art: number; here: boolean; slow: boolean; box: { left: number; top: number; width: number; height: number } }) {
  const up = useSharedValue(here ? 1 : 0);
  useEffect(() => {
    // What falls in war stands until the enemy has come.
    up.value = withDelay(slow ? 2800 : 0, withTiming(here ? 1 : 0, { duration: 1800 }));
  }, [here, slow, up]);
  const style = useAnimatedStyle(() => ({ opacity: up.value }));
  return (
    <Animated.View style={[{ position: 'absolute', ...box }, style]}>
      <Image source={art} style={StyleSheet.absoluteFill} contentFit="fill" />
    </Animated.View>
  );
}

function Battle({ on, wait, beat, x, y, size }: { on: boolean; wait: number; beat: SharedValue<number>; x: number; y: number; size: number }) {
  const fire = useSharedValue(0);
  useEffect(() => {
    fire.value = withDelay(on ? wait : 0, withTiming(on ? 1 : 0, { duration: 900 }));
  }, [on, wait, fire]);
  const style = useAnimatedStyle(() => {
    const turn = beat.value * Math.PI * 2;
    return { opacity: fire.value * (0.55 + 0.2 * Math.sin(turn * 9) + 0.15 * Math.sin(turn * 19)) };
  });
  return (
    <Animated.View style={[{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size }, style]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff7a30" />
    </Animated.View>
  );
}

/** One light in a host. It goes from where it was to where its host is at this moment. */
function Light({ host, i, at, beat, scale, still }: { host: Host; i: number; at: number; beat: SharedValue<number>; scale: number; still: boolean }) {
  const index = host.stages.findLastIndex((s) => s.from <= at);
  const { to, via, out, wait, from } = host.stages[index];
  // Each has a place of its own in the host.
  const turn = i * 2.4;
  const apart = host.wide * Math.sqrt(i);
  const endX = to[0] + Math.cos(turn) * apart;
  const endY = to[1] + Math.sin(turn) * apart * 0.62;

  const startX = useSharedValue(endX);
  const startY = useSharedValue(endY);
  const bendX = useSharedValue(endX);
  const bendY = useSharedValue(endY);
  const x = useSharedValue(endX);
  const y = useSharedValue(endY);
  const gone = useSharedValue(1);
  const seen = useSharedValue(out ? 0 : 1);
  // The road is only walked when its own moment comes; otherwise they are soon there.
  const march = at === from;

  useEffect(() => {
    // From where it is at this very moment, even in the middle of a road.
    const p = gone.value;
    const q = 1 - p;
    const nowX = q * q * startX.value + 2 * q * p * bendX.value + p * p * x.value;
    const nowY = q * q * startY.value + 2 * q * p * bendY.value + p * p * y.value;
    startX.value = nowX;
    startY.value = nowY;
    bendX.value = march && via ? via[0] : (nowX + endX) / 2;
    bendY.value = march && via ? via[1] : (nowY + endY) / 2;
    x.value = endX;
    y.value = endY;
    gone.value = 0;
    const before = march ? (wait ?? 0) + i * 90 : 0;
    const road = still ? 0 : march ? ROAD : 700;
    gone.value = withDelay(still ? 0 : before, withTiming(1, { duration: road, easing: Easing.inOut(Easing.quad) }));
    seen.value = out
      ? withDelay(still || !march ? 0 : before + (via ? road * 0.75 : 0), withTiming(0, { duration: 900 }))
      : withDelay(still ? 0 : before, withTiming(1, { duration: 900 }));
  }, [endX, endY, via, out, wait, march, i, still, startX, startY, bendX, bendY, x, y, gone, seen]);

  const style = useAnimatedStyle(() => {
    const p = gone.value;
    const q = 1 - p;
    return {
      opacity: seen.value * (0.86 + 0.14 * Math.sin((beat.value * 5 + i * 0.23) * Math.PI * 2)),
      transform: [
        { translateX: (q * q * startX.value + 2 * q * p * bendX.value + p * p * x.value) * scale },
        { translateY: (q * q * startY.value + 2 * q * p * bendY.value + p * p * y.value) * scale },
      ],
    };
  });
  const half = host.size / 2;
  return (
    <Animated.View style={[styles.point, style]}>
      <Image source={GLOW} style={{ position: 'absolute', left: -half, top: -half, width: host.size, height: host.size }} contentFit="fill" tintColor={host.color} />
      <View style={host.ring ? [styles.ring, { borderColor: host.color }] : [styles.spark, { backgroundColor: host.color }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dim: { ...StyleSheet.absoluteFill, backgroundColor: '#12060c' },
  point: { position: 'absolute', left: 0, top: 0, width: 0, height: 0 },
  spark: { position: 'absolute', left: -2, top: -2, width: 4, height: 4, borderRadius: 2 },
  ring: { position: 'absolute', left: -5, top: -5, width: 10, height: 10, borderRadius: 5, borderWidth: 2 },
  wave: { position: 'absolute', borderWidth: 5, borderColor: '#ffb84a' },
  oneLight: { position: 'absolute', left: -60, top: -60, width: 120, height: 120 },
  one: { position: 'absolute', left: -15, top: -15, width: 30, height: 30, borderRadius: 15, borderWidth: 4, borderColor: '#ffe28a' },
});
