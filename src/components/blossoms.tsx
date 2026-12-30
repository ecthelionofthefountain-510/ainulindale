/**
 * The flowers on the White Tree, one spray for each day of the streak. Fills a
 * box that has exactly the shape of the whole Minas Tirith painting.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { BLOSSOMS } from '@/data/white-tree';

const BLOSSOM = require('../../assets/blossom.png');

/** Width over height of assets/scenes/minas-tirith.webp. */
export const MINAS_TIRITH_RATIO = 768 / 1376;

export function Blossoms({ count }: { count: number }) {
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      {BLOSSOMS.slice(0, count).map(([x, y], i) => (
        <Blossom key={i} x={x} y={y} index={i} />
      ))}
    </View>
  );
}

function Blossom({ x, y, index }: { x: number; y: number; index: number }) {
  // Opens from a bud. It is visible from the start, even if no frame is drawn.
  const open = useSharedValue(0.3);
  useEffect(() => {
    open.value = withDelay(120, withTiming(1, { duration: 1100, easing: Easing.out(Easing.back(1.6)) }));
  }, [open]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${index * 47}deg` }, { scale: open.value }] }));

  const size = (30 + ((index * 7) % 11)) / 768; // of the painting's width
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: `${(x - size / 2) * 100}%`,
          top: `${(y - (size * MINAS_TIRITH_RATIO) / 2) * 100}%`,
          width: `${size * 100}%`,
          aspectRatio: 1,
        },
        style,
      ]}>
      <Image source={BLOSSOM} style={StyleSheet.absoluteFill} contentFit="contain" />
    </Animated.View>
  );
}
