/**
 * What there is to see while the peoples awake: seven embers under the mountains, new
 * stars, lights by a far water and their long road to the sea, and the first sunrise.
 * Fills the chart; everything follows from the moment, `at`.
 */
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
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

import { AULE, AWAKENINGS, BEOR, DWARVES, EAST, ELVES, FERRY, MARCH, MEN, RIDER, RIVER, SIEGE } from '@/data/awakening';

const GLOW = require('../../assets/glow.png') as number;
const PIT = require('../../assets/awakening/utumno.webp') as number;
const ISLE = require('../../assets/awakening/isle.webp') as number;
export const AWAKENING_ART = [PIT, ISLE];

/** Where things are in the painting, in its pixels. */
const PIT_AT = { x: 581, y: 89, w: 290, h: 174 };
const PIT_HEART = { x: 725, y: 190 };
const ISLE_AT = { x: 110, y: 545, w: 92, h: 81 };

/** A road over the map: the turns in it, in the painting's pixels. */
interface Road {
  part: number[];
  x: number[];
  y: number[];
}
const roadOf = (turns: [number, number][]): Road => {
  const far = [0];
  for (let i = 1; i < turns.length; i++) far.push(far[i - 1] + Math.hypot(turns[i][0] - turns[i - 1][0], turns[i][1] - turns[i - 1][1]));
  return { part: far.map((f) => f / far[far.length - 1]), x: turns.map((p) => p[0]), y: turns.map((p) => p[1]) };
};
/** From Cuiviénen round the north of Helcar, over the river and both ranges, to the sea. */
const MARCH_ROAD = roadOf([
  [1446, 412], [1428, 340], [1350, 285], [1215, 272], [1095, 300], [1010, 400], [935, 470], [840, 475], [730, 470], [630, 500], [520, 545], [390, 570], [272, 588],
]);
const RIVER_ROAD = roadOf([[935, 470], [935, 600], [955, 700], [945, 780], [962, 850]]);
const MEN_ROAD = roadOf([[1560, 752], [1400, 690], [1200, 680], [1060, 730], [940, 735], [800, 735], [690, 730], [600, 700], [505, 665]]);

/** How far along its road each host has come, moment by moment. */
const AHEAD = [0, 0, 0, 0, 0.4, 0.57, 1, 1, 1, 1];
const BEHIND = [0, 0, 0, 0, 0.24, 0.46, 0.95, 0.95, 0.95, 0.95];
const WANDERERS = Array.from({ length: 9 }, (_, i) => i);

const FATHERS = [
  [850, 250], [585, 420], [612, 640], [1370, 125], [1470, 185], [1535, 300], [1550, 410],
];
const STARS = Array.from({ length: 64 }, (_, i) => ({ x: (i * 0.6180339) % 1, y: 0.03 + 0.94 * ((i * 0.7548776) % 1), size: 2 + ((i * 7) % 4) * 0.5, from: (i * 0.37) % 1 }));

export function AwakeningSky({ at, width, height }: { at: number; width: number; height: number }) {
  const still = useReducedMotion();
  const beat = useSharedValue(0.2);
  const dark = useSharedValue(AWAKENINGS[at].shadow);
  const stars = useSharedValue(at >= ELVES && at < MEN ? 1 : 0.3);
  const elves = useSharedValue(0);
  const ahead = useSharedValue(AHEAD[at]);
  const behind = useSharedValue(BEHIND[at]);
  const south = useSharedValue(at >= RIVER && at < MEN ? 1 : 0);
  const sail = useSharedValue(at > FERRY ? 1 : 0);
  const rider = useSharedValue(0);
  const pit = useSharedValue(at < SIEGE ? 1 : 0);
  const war = useSharedValue(0);
  const forge = useSharedValue(0);
  const sun = useSharedValue(at >= MEN ? 1 : 0);
  const men = useSharedValue(0);
  const west = useSharedValue(0);

  useEffect(() => {
    if (!still) beat.value = withRepeat(withTiming(1.2, { duration: 9000, easing: Easing.linear }), -1, false);
  }, [beat, still]);

  useEffect(() => {
    const ease = Easing.inOut(Easing.quad);
    const to = (value: number, duration: number) => withTiming(value, { duration: still ? 300 : duration, easing: ease });
    dark.value = to(AWAKENINGS[at].shadow, at === MEN ? 5000 : 1400);
    stars.value = to(at >= MEN ? 0 : at >= ELVES ? 1 : 0.3, at === ELVES ? 3000 : 1600);
    elves.value = withDelay(at === ELVES ? 1400 : 0, to(at < ELVES || at >= MEN ? 0 : 1, at === ELVES ? 3200 : 900));
    ahead.value = to(AHEAD[at], at >= MARCH && at <= FERRY ? 6000 : 900);
    behind.value = to(BEHIND[at], at >= MARCH && at <= FERRY ? 7000 : 900);
    south.value = withDelay(at === RIVER ? 3800 : 0, to(at >= RIVER && at < MEN ? 1 : 0, at === RIVER ? 5000 : 600));
    sail.value = withDelay(at === FERRY ? 5600 : 0, to(at >= FERRY ? 1 : 0, at === FERRY ? 8000 : 600));
    rider.value = to(at === RIDER ? 1 : 0, at === RIDER ? 5000 : 800);
    war.value = to(at === SIEGE ? 1 : 0, 900);
    pit.value = withDelay(at === SIEGE ? 3600 : 0, to(at < SIEGE ? 1 : 0, 2600));
    forge.value = to(at === AULE || at === DWARVES ? 1 : at > DWARVES ? 0 : 0.28, 2200);
    sun.value = to(at >= MEN ? 1 : 0, at === MEN ? 6500 : 900);
    men.value = withDelay(at === MEN ? 3600 : 0, to(at >= MEN ? 1 : 0, 2400));
    west.value = to(at >= BEOR ? 1 : 0, at === BEOR ? 7500 : 800);
  }, [at, still, dark, stars, elves, ahead, behind, south, sail, rider, war, pit, forge, sun, men, west]);

  const scale = width / EAST.w;
  const darkStyle = useAnimatedStyle(() => ({ opacity: dark.value }));
  const starStyle = useAnimatedStyle(() => ({ opacity: stars.value }));
  const pitStyle = useAnimatedStyle(() => ({ opacity: pit.value }));
  const warStyle = useAnimatedStyle(() => {
    const turn = beat.value * Math.PI * 2;
    return { opacity: war.value * (0.5 + 0.3 * Math.sin(turn * 7) + 0.2 * Math.sin(turn * 17)) };
  });
  const isleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(sail.value, [0, 0.01, 0.8, 1], [at === FERRY ? 1 : 0, 1, 1, 0]),
    transform: [{ translateX: -190 * scale * sail.value }],
  }));
  const riderStyle = useAnimatedStyle(() => ({
    opacity: interpolate(rider.value, [0, 0.1, 1], [0, 1, 1]),
    transform: [
      { translateX: interpolate(rider.value, [0, 0.55, 1], [960, 1230, 1405]) * scale },
      { translateY: interpolate(rider.value, [0, 0.55, 1], [660, 670, 480]) * scale },
    ],
  }));
  const dawnStyle = useAnimatedStyle(() => ({ opacity: sun.value, transform: [{ translateX: (sun.value - 1) * width }] }));
  const sunStyle = useAnimatedStyle(() => ({ opacity: sun.value, transform: [{ translateY: (1 - sun.value) * height * 0.4 }] }));

  const big = 300 * scale;
  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', pointerEvents: 'none' }]}>
      <Animated.View
        style={[{ position: 'absolute', left: PIT_AT.x * scale, top: PIT_AT.y * scale, width: PIT_AT.w * scale, height: PIT_AT.h * scale }, pitStyle]}>
        <Image source={PIT} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
      <Animated.View
        style={[{ position: 'absolute', left: ISLE_AT.x * scale, top: ISLE_AT.y * scale, width: ISLE_AT.w * scale, height: ISLE_AT.h * scale }, isleStyle]}>
        <Image source={ISLE} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
      <Animated.View style={[styles.dark, darkStyle]} />

      <Animated.View style={[StyleSheet.absoluteFill, starStyle]}>
        {STARS.map((s) => (
          <Star key={s.x} {...s} beat={beat} />
        ))}
      </Animated.View>
      <Animated.View
        style={[{ position: 'absolute', left: PIT_HEART.x * scale - big, top: PIT_HEART.y * scale - big, width: big * 2, height: big * 2 }, warStyle]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff8a40" />
      </Animated.View>

      {FATHERS.map(([x, y], i) => (
        <Ember key={y} x={x * scale} y={y * scale} size={170 * scale} forge={forge} beat={beat} order={i / 7} />
      ))}

      {/* Those who stayed by the water, and those who went. */}
      {WANDERERS.map((i) => (
        <Walker key={`avari${i}`} i={i} road={MARCH_ROAD} front={null} here={elves} beat={beat} scale={scale} color="#d9e6ff" />
      ))}
      {WANDERERS.map((i) => (
        <Walker key={`vanyar${i}`} i={i} road={MARCH_ROAD} front={ahead} here={elves} leave={sail} beat={beat} scale={scale} color="#ffdf8a" />
      ))}
      {WANDERERS.map((i) => (
        <Walker key={`noldor${i}`} i={i + 9} road={MARCH_ROAD} front={ahead} here={elves} leave={sail} beat={beat} scale={scale} color="#9cc0ff" />
      ))}
      {WANDERERS.map((i) => (
        <Walker key={`teleri${i}`} i={i} road={MARCH_ROAD} front={behind} here={elves} beat={beat} scale={scale} color="#9ff0dc" />
      ))}
      {WANDERERS.slice(0, 6).map((i) => (
        <Walker key={`nandor${i}`} i={i} road={RIVER_ROAD} front={south} here={south} beat={beat} scale={scale} color="#a8e88a" />
      ))}
      <Animated.View style={[styles.point, riderStyle]}>
        <Image source={GLOW} style={styles.riderLight} contentFit="fill" tintColor="#ffffff" />
      </Animated.View>

      <Animated.View style={[StyleSheet.absoluteFill, dawnStyle]}>
        <LinearGradient
          colors={['rgba(255,206,110,0.55)', 'rgba(255,220,150,0.25)', 'rgba(255,230,180,0.12)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <Animated.View style={[{ position: 'absolute', left: 0.07 * width, top: 0.3 * height }, sunStyle]}>
        <Image source={GLOW} style={styles.sunlight} contentFit="fill" tintColor="#ffcf5a" />
        <View style={styles.sunDisc} />
      </Animated.View>
      {WANDERERS.map((i) => (
        <Walker key={`men${i}`} i={i} road={MEN_ROAD} front={west} here={men} beat={beat} scale={scale} color="#e2560f" />
      ))}
    </View>
  );
}

function Star({ x, y, size, from, beat }: { x: number; y: number; size: number; from: number; beat: SharedValue<number> }) {
  const style = useAnimatedStyle(() => ({ opacity: 0.55 + 0.45 * Math.sin((beat.value * 5 + from) * Math.PI * 2) }));
  return <Animated.View style={[styles.star, { left: `${x * 100}%`, top: `${y * 100}%`, width: size, height: size }, style]} />;
}

/** One of the Fathers, asleep or awake. */
function Ember({ x, y, size, forge, beat, order }: { x: number; y: number; size: number; forge: SharedValue<number>; beat: SharedValue<number>; order: number }) {
  const style = useAnimatedStyle(() => ({ opacity: forge.value * (0.8 + 0.2 * Math.sin((beat.value * 5 + order) * Math.PI * 2)) }));
  return (
    <Animated.View style={[{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size }, style]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff8a2a" />
      <Image source={GLOW} style={styles.heart} contentFit="fill" tintColor="#fff0c0" />
    </Animated.View>
  );
}

/** One light in a host: near its fellows at rest, and strung out behind them on the road. */
function Walker({
  i,
  road,
  front,
  here,
  leave,
  beat,
  scale,
  color,
}: {
  i: number;
  road: Road;
  /** How far the first of them has come; null for those who never set out. */
  front: SharedValue<number> | null;
  here: SharedValue<number>;
  /** Carried away over the sea. */
  leave?: SharedValue<number>;
  beat: SharedValue<number>;
  scale: number;
  color: string;
}) {
  const { part, x, y } = road;
  // Around the middle of the host, each in a place of its own.
  const turn = i * 2.4;
  const out = 9 + 11 * Math.sqrt(i);
  const dx = Math.cos(turn) * out;
  const dy = Math.sin(turn) * out * 0.6;
  const style = useAnimatedStyle(() => {
    const p = front ? Math.max(0, Math.min(1, front.value - i * 0.011 * Math.min(1, (1 - front.value) * 8))) : 0;
    const gone = leave ? leave.value : 0;
    // They go aboard first, and then the island goes.
    const aboard = Math.min(1, gone * 12);
    return {
      opacity: here.value * (leave ? interpolate(gone, [0, 0.8, 1], [1, 1, 0]) : 1) * (0.85 + 0.15 * Math.sin((beat.value * 5 + i * 0.23) * Math.PI * 2)),
      transform: [
        { translateX: (interpolate(p, part, x) + dx * (1 - 0.35 * aboard) - 116 * aboard - 190 * gone) * scale },
        { translateY: (interpolate(p, part, y) + dy * (1 - 0.35 * aboard)) * scale },
      ],
    };
  });
  return (
    <Animated.View style={[styles.point, style]}>
      <Image source={GLOW} style={styles.light} contentFit="fill" tintColor={color} />
      <View style={[styles.spark, { backgroundColor: color }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dark: { ...StyleSheet.absoluteFill, backgroundColor: '#050a1c' },
  star: { position: 'absolute', borderRadius: 2, backgroundColor: '#eef4ff' },
  point: { position: 'absolute', left: 0, top: 0, width: 0, height: 0 },
  light: { position: 'absolute', left: -11, top: -11, width: 22, height: 22 },
  spark: { position: 'absolute', left: -1.5, top: -1.5, width: 3, height: 3, borderRadius: 2 },
  riderLight: { position: 'absolute', left: -26, top: -26, width: 52, height: 52 },
  heart: { position: 'absolute', left: '36%', top: '36%', width: '28%', height: '28%' },
  sunDisc: { position: 'absolute', left: -17, top: -17, width: 34, height: 34, borderRadius: 17, backgroundColor: '#ffeeb0' },
  sunlight: { position: 'absolute', left: -120, top: -120, width: 240, height: 240 },
});
