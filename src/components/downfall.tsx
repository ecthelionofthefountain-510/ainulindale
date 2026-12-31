/**
 * The end of Númenor: the great wave going over the chart from the west, leaving
 * nothing but sea behind it. Fills the chart; `tide` (0..1) is how far it has come.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated';

const SEA = require('../../assets/numenor/drowned.webp') as number;
const WAVE = require('../../assets/numenor/wave.webp') as number;
export const DOWNFALL_ART = [SEA, WAVE];

/** The wave's own picture as a part of the chart's width, and where in it the foam runs. */
const WAVE_WIDTH = 360 / 1122;
const FOAM = 270 / 360;

export function Downfall({ tide, width, height }: { tide: SharedValue<number>; width: number; height: number }) {
  const wave = width * WAVE_WIDTH;
  // The left edge of the wave, from wholly outside in the west to wholly outside in the east.
  const sea = useAnimatedStyle(() => ({ width: Math.max(0, Math.min(width, interpolate(tide.value, [0, 1], [-wave, width]) + wave * FOAM)) }));
  const front = useAnimatedStyle(() => ({ transform: [{ translateX: interpolate(tide.value, [0, 1], [-wave, width]) }] }));

  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', pointerEvents: 'none' }]}>
      <Animated.View style={[styles.sea, sea]}>
        <Image source={SEA} style={{ width, height }} contentFit="fill" />
      </Animated.View>
      <Animated.View style={[styles.sea, { width: wave }, front]}>
        <Image source={WAVE} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
    </View>
  );
}

/** Nine ships, four for Elendil, three for Isildur and two for Anárion. */
const FLEET = [
  [0.7, 0.4], [0.745, 0.435], [0.695, 0.465], [0.765, 0.485],
  [0.7, 0.545], [0.75, 0.575], [0.705, 0.61],
  [0.75, 0.665], [0.705, 0.695],
];

/** The Faithful running before the storm; `away` (0..1) is how far they have got. */
export function NineShips({ away, width, height }: { away: SharedValue<number>; width: number; height: number }) {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(away.value, [0, 0.35, 1], [0, 1, 1]),
    transform: [{ translateX: interpolate(away.value, [0, 1], [-0.12 * width, 0]) }],
  }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }, style]}>
      {FLEET.map(([x, y]) => (
        <View key={y} style={{ position: 'absolute', left: x * width - 9, top: y * height - 9 }}>
          <MaterialCommunityIcons name="sail-boat" size={18} color="#f6ecd0" />
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sea: { position: 'absolute', left: 0, top: 0, bottom: 0, overflow: 'hidden' },
});
