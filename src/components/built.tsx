/** Something that is built on a map, and that stands there until it falls. */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

/** Where it lies in the painting, in the painting's pixels, and its first and last moment. */
export interface Building {
  art: number;
  x: number;
  y: number;
  w: number;
  h: number;
  since: number;
  until: number;
}

export function Built({ of: b, at, scale }: { of: Building; at: number; scale: number }) {
  const here = at >= b.since && at <= b.until;
  const slow = at === b.until + 1;
  const up = useSharedValue(here ? 1 : 0);
  useEffect(() => {
    // What falls in war stands until the enemy has come.
    up.value = withDelay(slow ? 2800 : 0, withTiming(here ? 1 : 0, { duration: 1800 }));
  }, [here, slow, up]);
  const style = useAnimatedStyle(() => ({ opacity: up.value }));
  return (
    <Animated.View style={[{ position: 'absolute', left: b.x * scale, top: b.y * scale, width: b.w * scale, height: b.h * scale }, style]}>
      <Image source={b.art} style={StyleSheet.absoluteFill} contentFit="fill" />
    </Animated.View>
  );
}
