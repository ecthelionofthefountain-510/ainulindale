/**
 * A warm, breathing pool of firelight for a hearth. Pure light — position it
 * over the fireplace in a scene and let it flicker.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

/** A white spot fading to nothing, tinted to the colour of the fire. */
const GLOW = require('../../../assets/glow.png');

export function HearthGlow({
  left = '10%',
  top = '58%',
  size = 150,
  color = '#ff8a1e',
}: {
  left?: string;
  top?: string;
  size?: number;
  color?: string;
}) {
  const flick = useSharedValue(0);

  useEffect(() => {
    flick.value = withRepeat(withTiming(1, { duration: 2200, easing: Easing.inOut(Easing.quad) }), -1, true);
  }, [flick]);

  const breath = useAnimatedStyle(() => ({
    opacity: interpolate(flick.value, [0, 1], [0.34, 0.58]),
    transform: [{ scale: interpolate(flick.value, [0, 1], [1.7, 1.95]) }],
  }));

  return (
    <Animated.View
      style={[{ position: 'absolute', left: left as any, top: top as any, width: size, height: size, pointerEvents: 'none' }, breath]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor={color} />
    </Animated.View>
  );
}
