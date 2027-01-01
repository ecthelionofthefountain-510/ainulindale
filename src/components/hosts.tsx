/**
 * Peoples on the move over a map: each host is a handful of lights, and at every moment
 * of the map's line of years it has a place to be. They walk there when the moment comes.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, SharedValue, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

const GLOW = require('../../assets/glow.png') as number;

/** In the painting's own pixels. */
export type Spot = [number, number];

/** Where a light is from a certain moment on, and the bend in the road that it took there. */
export interface Stage {
  from: number;
  to: Spot;
  via?: Spot;
  /** Gone from sight when it has come there. */
  out?: boolean;
  /** Ms before it sets out. */
  wait?: number;
}
export interface Host {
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
/** There, and then gone from sight. */
export const AWAY = (from: number, to: Spot, via?: Spot, wait?: number): Stage => ({ from, to, via, wait, out: true });

/** How long a road takes, in ms. */
const ROAD = 4600;

export function Hosts({ hosts, ...rest }: { hosts: Host[]; at: number; beat: SharedValue<number>; scale: number; still: boolean }) {
  return hosts.map((h) => Array.from({ length: h.count }, (_, i) => <Light key={`${h.id}${i}`} host={h} i={i} {...rest} />));
}

/** Fire where there is fighting. */
export function Battle({ on, wait, beat, x, y, size }: { on: boolean; wait: number; beat: SharedValue<number>; x: number; y: number; size: number }) {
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
  point: { position: 'absolute', left: 0, top: 0, width: 0, height: 0 },
  spark: { position: 'absolute', left: -2, top: -2, width: 4, height: 4, borderRadius: 2 },
  ring: { position: 'absolute', left: -5, top: -5, width: 10, height: 10, borderRadius: 5, borderWidth: 2 },
});
