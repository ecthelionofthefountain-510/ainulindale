/**
 * What moves on the map during the Quest: each company's trail, dotted out as they
 * walk it, and a mark where they are; the beacons of Gondor; the fires of Moria,
 * the Pelennor, the north, Mount Doom and the Shire; and the light over the city at the wedding. Fills the chart; everything follows from the moment, `at`.
 */
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { BEACON_HILLS, BEACONS, BYWATER, DOOM, MORIA, PELENNOR, QUEST, Trail, trailOf, Traveller, TRAVELLERS, WEDDING } from '@/data/quest';

const GLOW = require('../../assets/glow.png') as number;

/** How long they take from one moment to another, in ms. */
export const WALK = 2400;

const pct = (n: number): `${number}%` => `${n * 100}%`;

const GAP = 0.019;
/** The dots of a trail, evenly set, and which leg each belongs to. */
function dotsOf(trail: Trail) {
  const dots: { s: number; x: number; y: number; leg: number }[] = [];
  let next = GAP;
  for (let i = 1; i < trail.s.length; i++) {
    while (next <= trail.s[i]) {
      const u = (next - trail.s[i - 1]) / (trail.s[i] - trail.s[i - 1]);
      dots.push({
        s: next,
        x: trail.x[i - 1] + (trail.x[i] - trail.x[i - 1]) * u,
        y: trail.y[i - 1] + (trail.y[i] - trail.y[i - 1]) * u,
        leg: trail.stops.findIndex((stop) => next <= stop + 1e-6),
      });
      next += GAP;
    }
  }
  return dots;
}

/** How many of their legs they have walked. */
const legAt = (who: Traveller, trail: Trail, at: number) => Math.max(0, Math.min(trail.stops.length - 1, at - who.from));

const COMPANIES = TRAVELLERS.map((who) => {
  const trail = trailOf(who);
  return { who, trail, dots: dotsOf(trail) };
});

export function QuestTrails({ at, width, height }: { at: number; width: number; height: number }) {
  const dark = useSharedValue(0);
  useEffect(() => {
    dark.value = withDelay(at === DOOM + 1 ? 0 : 300, withTiming(QUEST[at].shadow, { duration: 1800 }));
  }, [at, dark]);
  const darkStyle = useAnimatedStyle(() => ({ opacity: dark.value }));

  return (
    <View style={[StyleSheet.absoluteFill, styles.quiet]}>
      <Animated.View style={[styles.dark, darkStyle]} />
      {BEACON_HILLS.map(([x, y], i) => (
        <Fire key={x} lit={at === BEACONS} delay={700 + i * 420} x={x * width} y={y * height} size={width * 0.11} />
      ))}
      <Fire lit={at === MORIA} delay={WALK - 400} x={0.475 * width} y={0.549 * height} size={width * 0.3} />
      <Fire lit={at === PELENNOR} delay={WALK - 400} x={0.5 * width} y={0.742 * height} size={width * 0.2} />
      <Fire lit={at === PELENNOR} delay={WALK + 500} x={0.54 * width} y={0.573 * height} size={width * 0.13} />
      <Fire lit={at === PELENNOR} delay={WALK + 1100} x={0.905 * width} y={0.385 * height} size={width * 0.16} />
      <Fire lit={at === BYWATER} delay={WALK - 400} x={0.262 * width} y={0.414 * height} size={width * 0.17} />
      <Fire lit={at === WEDDING} delay={WALK - 400} x={0.518 * width} y={0.706 * height} size={width * 0.42} color="#dfe9ff" />
      <Eruption lit={at === DOOM} x={0.767 * width} y={0.67 * height} size={width} />
      {COMPANIES.map((c) => (
        <Company key={c.who.id} {...c} at={at} />
      ))}
    </View>
  );
}

function Company({
  who,
  trail,
  dots,
  at,
}: {
  who: Traveller;
  trail: Trail;
  dots: ReturnType<typeof dotsOf>;
  at: number;
}) {
  const leg = legAt(who, trail, at);
  const goal = trail.stops[leg];

  // Where they were at the last moment, so that the dots come as they walk.
  const [walk, setWalk] = useState({ left: goal, goal });
  if (walk.goal !== goal) setWalk({ left: walk.goal, goal });
  const { left } = walk;

  return (
    <>
      {dots.map((d) => {
        const walked = at >= who.from && d.s <= goal + 1e-6;
        const span = Math.abs(goal - left);
        const passed = span > 0 && d.s >= Math.min(goal, left) && d.s <= Math.max(goal, left);
        return (
          <Animated.View
            key={d.s}
            style={[
              styles.dot,
              { left: pct(d.x), top: pct(d.y), backgroundColor: who.color },
              {
                opacity: !walked ? 0 : d.leg === leg ? 1 : 0.5,
                transitionProperty: 'opacity',
                transitionDuration: 220,
                transitionDelay: passed ? (WALK * Math.abs(d.s - left)) / span : 0,
              },
            ]}
          />
        );
      })}
    </>
  );
}

/** Where each company is. Lies over the names of the places, and so is a layer of its own. */
export function QuestMarks({ at, width, height }: { at: number; width: number; height: number }) {
  return (
    <View style={[StyleSheet.absoluteFill, styles.quiet]}>
      {COMPANIES.map((c) => (
        <Mark key={c.who.id} who={c.who} trail={c.trail} at={at} width={width} height={height} />
      ))}
    </View>
  );
}

function Mark({ who, trail, at, width, height }: { who: Traveller; trail: Trail; at: number; width: number; height: number }) {
  const here = at >= who.from && at <= who.to;
  const goal = trail.stops[legAt(who, trail, at)];
  const way = useSharedValue(goal);
  const seen = useSharedValue(here ? 1 : 0);
  useEffect(() => {
    way.value = withTiming(goal, { duration: WALK, easing: Easing.linear });
    seen.value = withTiming(here ? 1 : 0, { duration: 500 });
  }, [goal, here, way, seen]);

  const { s, x, y } = trail;
  const style = useAnimatedStyle(() => ({
    opacity: seen.value,
    transform: [{ translateX: interpolate(way.value, s, x) * width }, { translateY: interpolate(way.value, s, y) * height }],
  }));
  return (
    <Animated.View style={[styles.mark, style]}>
      <View style={[styles.disc, { backgroundColor: who.color }]} />
    </Animated.View>
  );
}

/** A fire seen from afar, that flickers for as long as it is lit. */
function Fire({ lit, delay, x, y, size, color = '#ff7a1c' }: { lit: boolean; delay: number; x: number; y: number; size: number; color?: string }) {
  const still = useReducedMotion();
  const light = useSharedValue(0);
  const flicker = useSharedValue(1);
  useEffect(() => {
    light.value = lit ? withDelay(delay, withTiming(1, { duration: 450 })) : withTiming(0, { duration: 500 });
    if (!lit || still) return;
    flicker.value = withRepeat(
      withSequence(withTiming(0.78, { duration: 260 }), withTiming(1, { duration: 190 }), withTiming(0.88, { duration: 330 }), withTiming(1, { duration: 240 })),
      -1,
    );
    return () => cancelAnimation(flicker);
  }, [lit, delay, still, light, flicker]);
  const style = useAnimatedStyle(() => ({ opacity: light.value * flicker.value, transform: [{ scale: 0.6 + 0.4 * light.value }] }));
  return (
    <Animated.View style={[{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size }, style]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor={color} />
      <Image source={GLOW} style={styles.heart} contentFit="fill" tintColor="#fff0b0" />
    </Animated.View>
  );
}

/** The end of the Ring: Mount Doom bursts, and the light goes out over the land. */
function Eruption({ lit, x, y, size }: { lit: boolean; x: number; y: number; size: number }) {
  const burst = useSharedValue(0);
  useEffect(() => {
    burst.value = lit ? withDelay(WALK, withTiming(1, { duration: 4200, easing: Easing.out(Easing.quad) })) : withTiming(0, { duration: 500 });
  }, [lit, burst]);
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(burst.value, [0, 0.12, 0.5, 1], [0, 1, 0.9, 0.6]),
    transform: [{ scale: interpolate(burst.value, [0, 0.3, 1], [0.1, 0.9, 1.15]) }],
  }));
  return (
    <Animated.View style={[{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size }, style]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff5a14" />
      <Image source={GLOW} style={styles.heart} contentFit="fill" tintColor="#ffe08a" />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  quiet: { pointerEvents: 'none' },
  dark: { ...StyleSheet.absoluteFill, backgroundColor: '#1a0d10' },
  dot: {
    position: 'absolute',
    width: 4.5,
    height: 4.5,
    marginLeft: -2.25,
    marginTop: -2.25,
    borderRadius: 3,
    boxShadow: '0 0 0 1px rgba(46,24,8,0.6)',
  },
  mark: { position: 'absolute', left: 0, top: 0, width: 0, height: 0 },
  disc: {
    position: 'absolute',
    left: -7,
    top: -7,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#fff3d0',
    boxShadow: '0 0 0 1.5px rgba(46,24,8,0.9), 0 2px 6px rgba(20,8,0,0.6)',
  },
  heart: { position: 'absolute', left: '30%', top: '30%', width: '40%', height: '40%' },
});
