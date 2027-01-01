/** What changes in the hall of Moria: your runes on the stone, and a red light under the far arch. */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';

import { asPicture, carve } from '@/data/runes';

const GLOW = require('../../assets/glow.png');
const px = (n: number): `${number}%` => `${(n / 768) * 100}%`;
const py = (n: number): `${number}%` => `${(n / 1376) * 100}%`;

/** The stone's face in the painting, in its pixels. */
const FACE = { x: 146, y: 992, w: 326, h: 96 };

export function MoriaHall({ carving, stirred }: { carving: string; stirred: number }) {
  const fire = useSharedValue(0);
  useEffect(() => {
    if (stirred === 0) return;
    fire.value = withSequence(
      withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.quad) }),
      withTiming(0.55, { duration: 500 }),
      withTiming(0.95, { duration: 700 }),
      withTiming(0, { duration: 2800, easing: Easing.in(Easing.quad) }),
    );
  }, [stirred, fire]);
  const glow = useAnimatedStyle(() => ({ opacity: fire.value }));

  const svg = carve(carving, FACE.w / FACE.h);
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      <Animated.View style={[StyleSheet.absoluteFill, glow]}>
        <Image source={GLOW} style={styles.wide} contentFit="fill" tintColor="#d8340c" />
        <Image source={GLOW} style={styles.near} contentFit="fill" tintColor="#ff9a3c" />
      </Animated.View>
      {svg ? <Image source={asPicture(svg)} style={styles.face} contentFit="contain" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  face: { position: 'absolute', left: px(FACE.x), top: py(FACE.y), width: px(FACE.w), height: py(FACE.h) },
  wide: { position: 'absolute', left: px(398 - 330), top: py(770 - 330), width: px(660), height: py(660) },
  near: { position: 'absolute', left: px(398 - 95), top: py(790 - 120), width: px(190), height: py(240) },
});
