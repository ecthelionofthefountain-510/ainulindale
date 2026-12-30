/**
 * The Eye between the horns of the Dark Tower. Fills a box that has exactly the
 * shape of the whole Mordor painting; `gaze` (0..1) is how wide it stands open.
 */
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';

const EYE = require('../../assets/eye.webp');
const GLOW = require('../../assets/glow.png');

/** assets/scenes/mordor.webp, and where the Eye and its light sit in it, in its pixels. */
const PAINTING = { w: 768, h: 1376 };
const EYE_AT = { x: 579, y: 160, w: 46, h: 33 };
const LIGHT = 180;

const px = (n: number): `${number}%` => `${(n / PAINTING.w) * 100}%`;
const py = (n: number): `${number}%` => `${(n / PAINTING.h) * 100}%`;

export function TowerEye({ gaze }: { gaze: SharedValue<number> }) {
  const eye = useAnimatedStyle(() => ({
    opacity: Math.min(1, gaze.value * 4),
    transform: [{ scaleX: 0.75 + 0.35 * gaze.value }, { scaleY: 0.2 + 0.95 * gaze.value }],
  }));
  const light = useAnimatedStyle(() => ({
    opacity: 0.65 * gaze.value,
    transform: [{ scale: 0.5 + 0.6 * gaze.value }],
  }));

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      <Animated.View
        style={[
          { position: 'absolute', left: px(EYE_AT.x - LIGHT / 2), top: py(EYE_AT.y - LIGHT / 2), width: px(LIGHT), aspectRatio: 1 },
          light,
        ]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff5010" />
      </Animated.View>
      <Animated.View
        style={[
          {
            position: 'absolute',
            left: px(EYE_AT.x - EYE_AT.w / 2),
            top: py(EYE_AT.y - EYE_AT.h / 2),
            width: px(EYE_AT.w),
            height: py(EYE_AT.h),
          },
          eye,
        ]}>
        <Image source={EYE} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
    </View>
  );
}
