/**
 * What there is to see over the lands of the Lamps: the fires of the first war, the
 * two Lamps raised and lit, the spring, and the day they are thrown down and the
 * world breaks. Fills the chart; everything follows from the moment, `at`.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { FALL, LAMPS_MOMENTS, LIT, SPRING, UTUMNO, WAR, WEST } from '@/data/lamps';

const GLOW = require('../../assets/glow.png') as number;
const GREEN = require('../../assets/lamps/spring.webp') as number;
const BROKEN = require('../../assets/lamps/broken.webp') as number;
const PIT = require('../../assets/lamps/utumno.webp') as number;
const PILLAR = require('../../assets/lamps/pillar.webp') as number;
const STUMP = require('../../assets/lamps/stump.webp') as number;
export const LAMPS_ART = [GREEN, BROKEN, PIT, PILLAR, STUMP];

/** Where things are in the painting, in its pixels. */
const PAINTING = { w: 1086, h: 1448 };
const PIT_AT = { x: 199, y: 191, w: 349, h: 205 };
/** A pillar, standing on `foot`; its light is `LIGHT` above that. */
const PILLAR_SIZE = { w: 108, h: 270 };
const STUMP_SIZE = { w: 108, h: 99 };
const LIGHT = 234;
const ILLUIN = { x: 543, y: 470 };
const ORMAL = { x: 543, y: 1180 };

/** The fall, in ms, and the part of it when the pillars strike the ground. */
const RUIN = 7000;
const STRIKE = 0.3;

/** Where the first war burns: fractions, and size as a part of the width. */
const FIRES = [
  { x: 0.24, y: 0.3, size: 0.42, beat: 0 },
  { x: 0.75, y: 0.36, size: 0.36, beat: 0.35 },
  { x: 0.3, y: 0.72, size: 0.38, beat: 0.6 },
  { x: 0.7, y: 0.76, size: 0.44, beat: 0.15 },
];
/** The Valar on their way from Almaren into the West. */
const HOST = Array.from({ length: 14 }, (_, i) => i / 14);

const CLAMP = Extrapolation.CLAMP;

export function LampsSky({ at, width, height }: { at: number; width: number; height: number }) {
  const still = useReducedMotion();
  const beat = useSharedValue(0);
  const walk = useSharedValue(0.3);
  const war = useSharedValue(at === WAR ? 1 : 0);
  const dark = useSharedValue(LAMPS_MOMENTS[at].shadow);
  const raised = useSharedValue(at >= LIT ? 1 : 0);
  const lit = useSharedValue(at >= LIT ? 1 : 0);
  const green = useSharedValue(at >= SPRING ? 1 : 0);
  const pit = useSharedValue(at >= UTUMNO ? 1 : 0);
  const ruin = useSharedValue(at >= FALL ? 1 : 0);
  const west = useSharedValue(at === WEST ? 1 : 0);

  useEffect(() => {
    if (still) return;
    beat.value = withRepeat(withTiming(1, { duration: 5200, easing: Easing.linear }), -1, false);
    walk.value = withRepeat(withTiming(1.3, { duration: 15000, easing: Easing.linear }), -1, false);
  }, [beat, walk, still]);

  useEffect(() => {
    const ease = Easing.inOut(Easing.quad);
    const falls = at === FALL;
    war.value = withTiming(at === WAR ? 1 : 0, { duration: 1400 });
    dark.value = withDelay(falls ? RUIN * STRIKE : 0, withTiming(LAMPS_MOMENTS[at].shadow, { duration: 1800 }));
    raised.value = withTiming(at >= LIT ? 1 : 0, { duration: at === LIT ? 2200 : 700, easing: Easing.out(Easing.cubic) });
    lit.value = withDelay(at === LIT ? 1900 : 0, withTiming(at >= LIT ? 1 : 0, { duration: at === LIT ? 2400 : 700, easing: ease }));
    green.value = withTiming(at >= SPRING ? 1 : 0, { duration: at === SPRING ? 4200 : 1000, easing: ease });
    pit.value = withTiming(at >= UTUMNO ? 1 : 0, { duration: 2400, easing: ease });
    if (at < FALL) ruin.value = withTiming(0, { duration: 900 });
    else ruin.value = withTiming(1, { duration: falls && !still ? RUIN : 900, easing: Easing.linear });
    west.value = withTiming(at === WEST ? 1 : 0, { duration: 2600 });
  }, [at, still, war, dark, raised, lit, green, pit, ruin, west]);

  const scale = width / PAINTING.w;
  const disc = (x: number, y: number, size: number): ViewStyle => ({
    position: 'absolute',
    left: x - size / 2,
    top: y - size / 2,
    width: size,
    height: size,
  });

  const darkStyle = useAnimatedStyle(() => ({ opacity: dark.value }));
  const greenStyle = useAnimatedStyle(() => ({ opacity: green.value }));
  const pitStyle = useAnimatedStyle(() => ({ opacity: pit.value }));
  const brokenStyle = useAnimatedStyle(() => ({ opacity: interpolate(ruin.value, [STRIKE + 0.06, 0.72], [0, 1], CLAMP) }));
  const flashStyle = useAnimatedStyle(() => ({
    opacity: interpolate(ruin.value, [STRIKE - 0.01, STRIKE + 0.015, STRIKE + 0.16, 1], [0, 0.85, 0, 0], CLAMP),
  }));
  const westStyle = useAnimatedStyle(() => ({ opacity: west.value }));

  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', pointerEvents: 'none' }]}>
      <Animated.View style={[StyleSheet.absoluteFill, greenStyle]}>
        <Image source={GREEN} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, brokenStyle]}>
        <Image source={BROKEN} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
      <Animated.View
        style={[{ position: 'absolute', left: PIT_AT.x * scale, top: PIT_AT.y * scale, width: PIT_AT.w * scale, height: PIT_AT.h * scale }, pitStyle]}>
        <Image source={PIT} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>

      <Pillar foot={ILLUIN} falls={1} raised={raised} ruin={ruin} scale={scale} />
      <Pillar foot={ORMAL} falls={-1} raised={raised} ruin={ruin} scale={scale} />

      <Animated.View style={[styles.dark, darkStyle]} />

      {FIRES.map((f) => (
        <Fire key={f.beat} war={war} beat={beat} from={f.beat} style={disc(f.x * width, f.y * height, f.size * width)} />
      ))}
      <Flood ruin={ruin} style={disc(ILLUIN.x * scale, ILLUIN.y * scale, width * 1.5)} />
      <Flood ruin={ruin} style={disc(ORMAL.x * scale, ORMAL.y * scale, width * 1.5)} />

      <Light color="#9fd4ff" wash="#cfe8ff" lit={lit} beat={beat} ruin={ruin} x={ILLUIN.x * scale} y={(ILLUIN.y - LIGHT) * scale} size={width} />
      <Light color="#ffc23a" wash="#ffd877" lit={lit} beat={beat} ruin={ruin} x={ORMAL.x * scale} y={(ORMAL.y - LIGHT) * scale} size={width} />

      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#fff4d8' }, flashStyle]} />

      <Animated.View style={[StyleSheet.absoluteFill, westStyle]}>
        <View style={disc(0, 0.5 * height, width * 0.9)}>
          <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ffe9b0" />
        </View>
        {HOST.map((from, i) => (
          <Traveller key={from} from={from} side={((i * 5) % 7) - 3} walk={walk} width={width} height={height} />
        ))}
      </Animated.View>
    </View>
  );
}

/** One of the two pillars: it rises from the ground, and in the end breaks and falls. */
function Pillar({
  foot,
  falls,
  raised,
  ruin,
  scale,
}: {
  foot: { x: number; y: number };
  /** To the east (1) or the west (-1). */
  falls: 1 | -1;
  raised: SharedValue<number>;
  ruin: SharedValue<number>;
  scale: number;
}) {
  const style = useAnimatedStyle(() => {
    const tip = interpolate(ruin.value, [0, STRIKE], [0, 1], CLAMP);
    return {
      opacity: Math.min(1, raised.value * 3) * interpolate(ruin.value, [STRIKE, STRIKE + 0.08], [1, 0], CLAMP),
      transform: [{ rotate: `${falls * 84 * tip * tip * tip}deg` }, { scaleY: Math.max(0.01, raised.value) }],
    };
  });
  const stump = useAnimatedStyle(() => ({ opacity: interpolate(ruin.value, [STRIKE, STRIKE + 0.06], [0, 1], CLAMP) }));
  const box = (size: { w: number; h: number }): ViewStyle => ({
    position: 'absolute',
    left: (foot.x - size.w / 2) * scale,
    top: (foot.y - size.h) * scale,
    width: size.w * scale,
    height: size.h * scale,
  });
  return (
    <>
      <Animated.View style={[box(STUMP_SIZE), stump]}>
        <Image source={STUMP} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
      <Animated.View style={[box(PILLAR_SIZE), styles.pillar, style]}>
        <Image source={PILLAR} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
    </>
  );
}

/** A Lamp's light: a wide wash over the land and a halo close around it. */
function Light({
  color,
  wash,
  lit,
  beat,
  ruin,
  x,
  y,
  size,
}: {
  color: string;
  wash: string;
  lit: SharedValue<number>;
  beat: SharedValue<number>;
  ruin: SharedValue<number>;
  x: number;
  y: number;
  size: number;
}) {
  const style = useAnimatedStyle(() => ({
    // It gutters while the pillar leans, and is out before it lands.
    opacity: lit.value * (0.9 + 0.1 * Math.sin(beat.value * Math.PI * 2)) * interpolate(ruin.value, [0, 0.12, 0.17, 0.27], [1, 0.9, 0.5, 0], CLAMP),
    transform: [{ scale: 0.3 + 0.7 * lit.value }],
  }));
  const at = (d: number) => ({ position: 'absolute' as const, left: -d / 2, top: -d / 2, width: d, height: d });
  return (
    <Animated.View style={[{ position: 'absolute', left: x, top: y, width: 0, height: 0 }, style]}>
      <Image source={GLOW} style={[at(size * 1.15), { opacity: 0.38 }]} contentFit="fill" tintColor={wash} />
      <Image source={GLOW} style={[at(size * 0.42), { opacity: 0.9 }]} contentFit="fill" tintColor={color} />
      <Image source={GLOW} style={at(size * 0.13)} contentFit="fill" tintColor="#ffffff" />
    </Animated.View>
  );
}

function Fire({ war, beat, from, style }: { war: SharedValue<number>; beat: SharedValue<number>; from: number; style: ViewStyle }) {
  const flicker = useAnimatedStyle(() => {
    const turn = (beat.value + from) * Math.PI * 2;
    return { opacity: war.value * (0.6 + 0.28 * Math.sin(turn) + 0.12 * Math.sin(turn * 5)) };
  });
  return (
    <Animated.View style={[style, flicker]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff5a1e" />
    </Animated.View>
  );
}

/** The fire that was in the Lamp, running out over the land. */
function Flood({ ruin, style }: { ruin: SharedValue<number>; style: ViewStyle }) {
  const spread = useAnimatedStyle(() => ({
    opacity: interpolate(ruin.value, [STRIKE, STRIKE + 0.05, 0.65, 1], [0, 1, 0.8, 0.14], CLAMP),
    transform: [{ scale: interpolate(ruin.value, [STRIKE, 0.7], [0.1, 1], CLAMP) }],
  }));
  return (
    <Animated.View style={[style, spread]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff6a1c" />
    </Animated.View>
  );
}

function Traveller({ from, side, walk, width, height }: { from: number; side: number; walk: SharedValue<number>; width: number; height: number }) {
  const style = useAnimatedStyle(() => {
    const p = (walk.value + from) % 1;
    return {
      opacity: interpolate(p, [0, 0.12, 0.85, 1], [0, 1, 1, 0]),
      transform: [{ translateX: interpolate(p, [0, 1], [0.5, 0.03]) * width }, { translateY: (0.5 + 0.02 * side * Math.sin(p * Math.PI)) * height }],
    };
  });
  return (
    <Animated.View style={[styles.traveller, style]}>
      <Image source={GLOW} style={styles.halo} contentFit="fill" tintColor="#fff0c0" />
      <View style={styles.spark} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dark: { ...StyleSheet.absoluteFill, backgroundColor: '#070a18' },
  pillar: { transformOrigin: 'bottom' },
  traveller: { position: 'absolute', left: -2, top: -2, width: 4, height: 4 },
  halo: { position: 'absolute', left: -13, top: -13, width: 30, height: 30 },
  spark: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#fffbe6' },
});
