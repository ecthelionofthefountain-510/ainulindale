/**
 * The fire in Mordor's wall torch, fed by true answers in a row. With none, only
 * the small painted flame burns. Fills a box that has exactly the shape of the
 * whole Mordor painting.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { FULL_FIRE } from '@/state/trials';

const GLOW = require('../../assets/glow.png');

/** Width over height of assets/scenes/mordor.webp. */
const PAINTING = { w: 768, h: 1376 };
export const MORDOR_RATIO = PAINTING.w / PAINTING.h;

/** Where the coals lie in the painting, in its pixels. */
const COALS = { x: 150, y: 642 };

/** Three tongues at full height, in the painting's pixels, back to front. */
const TONGUES = [
  { source: require('../../assets/flame-1.webp'), w: 104, h: 210, dx: -9, beat: 610, lean: 3 },
  { source: require('../../assets/flame-2.webp'), w: 104, h: 190, dx: 11, beat: 790, lean: -4 },
  { source: require('../../assets/flame-3.webp'), w: 92, h: 232, dx: 0, beat: 530, lean: 2 },
];

const px = (n: number): `${number}%` => `${(n / PAINTING.w) * 100}%`;
const py = (n: number): `${number}%` => `${(n / PAINTING.h) * 100}%`;

export function TorchFire({ streak }: { streak: number }) {
  const target = Math.min(1, streak / FULL_FIRE);
  // The painting's own flame is the zero; the first true answer already shows.
  const level = useSharedValue(target);
  const lit = useSharedValue(streak > 0 ? 1 : 0);
  useEffect(() => {
    const timing = { duration: 900, easing: Easing.out(Easing.cubic) };
    level.value = withTiming(target, timing);
    lit.value = withTiming(target > 0 ? 1 : 0, timing);
  }, [target, level, lit]);

  const glow = useAnimatedStyle(() => ({
    opacity: lit.value * (0.2 + 0.24 * level.value),
    transform: [{ scale: 0.35 + 0.65 * level.value }],
  }));

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      <Animated.View
        style={[
          { position: 'absolute', left: px(COALS.x - 290), top: py(COALS.y - 52 - 290), width: px(580), aspectRatio: 1 },
          glow,
        ]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff7a1e" />
      </Animated.View>
      {TONGUES.map((tongue, i) => (
        <Tongue key={i} {...tongue} level={level} lit={lit} />
      ))}
    </View>
  );
}

function Tongue({
  source,
  w,
  h,
  dx,
  beat,
  lean,
  level,
  lit,
}: (typeof TONGUES)[number] & { level: SharedValue<number>; lit: SharedValue<number> }) {
  const flick = useSharedValue(0);
  useEffect(() => {
    flick.value = withRepeat(withTiming(1, { duration: beat, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [flick, beat]);

  // Rooted in the coals: it grows and flickers upward from its foot.
  const style = useAnimatedStyle(() => {
    const size = 0.42 + 0.58 * level.value;
    return {
      opacity: lit.value * (0.86 + 0.14 * flick.value),
      transform: [
        { rotate: `${lean * (flick.value - 0.5)}deg` },
        { scaleX: size * (1.04 - 0.08 * flick.value) },
        { scaleY: size * (0.92 + 0.14 * flick.value) },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: px(COALS.x + dx - w / 2),
          top: py(COALS.y - h),
          width: px(w),
          height: py(h),
          transformOrigin: 'bottom',
        },
        style,
      ]}>
      <Image source={source} style={StyleSheet.absoluteFill} contentFit="fill" />
    </Animated.View>
  );
}
