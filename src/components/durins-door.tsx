/**
 * The Doors of Durin, in a box with exactly the shape of the whole painting: two
 * leaves of the cliff itself, and on them the silver lines that show only under
 * the moon. Behind them, in the painting, the way in already stands open.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const PAINTING = { w: 768, h: 1376 };
export const MORIA_RATIO = PAINTING.w / PAINTING.h;
/** Both leaves together, in the painting's pixels. */
const DOORS = { x: 194, y: 450, w: 380, h: 682 };

const LEAVES = {
  left: { rock: require('../../assets/moria/leaf-l.webp'), silver: require('../../assets/moria/ithil-l.webp') },
  right: { rock: require('../../assets/moria/leaf-r.webp'), silver: require('../../assets/moria/ithil-r.webp') },
};

/** How long the doors take to swing out, in ms. */
export const SWING = 2100;

export function DurinsDoor({ open }: { open: boolean }) {
  // The moon finds the lines a little after you have come.
  const moon = useSharedValue(0);
  const shimmer = useSharedValue(0);
  useEffect(() => {
    moon.value = withDelay(900, withTiming(1, { duration: 3200, easing: Easing.inOut(Easing.quad) }));
    shimmer.value = withRepeat(withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [moon, shimmer]);

  const swing = useSharedValue(0);
  useEffect(() => {
    if (open) swing.value = withDelay(500, withTiming(1, { duration: SWING, easing: Easing.inOut(Easing.cubic) }));
  }, [open, swing]);

  return (
    <View style={styles.doors}>
      <Leaf side="left" moon={moon} shimmer={shimmer} swing={swing} open={open} />
      <Leaf side="right" moon={moon} shimmer={shimmer} swing={swing} open={open} />
    </View>
  );
}

function Leaf({
  side,
  moon,
  shimmer,
  swing,
  open,
}: {
  side: 'left' | 'right';
  moon: SharedValue<number>;
  shimmer: SharedValue<number>;
  swing: SharedValue<number>;
  open: boolean;
}) {
  const way = side === 'left' ? -1 : 1;
  const leaf = useAnimatedStyle(() => ({
    opacity: swing.value < 0.9 ? 1 : (1 - swing.value) * 10,
    transform: [{ perspective: 900 }, { rotateY: `${way * 86 * swing.value}deg` }],
  }));
  const silver = useAnimatedStyle(() => ({ opacity: moon.value * (open ? 1 : 0.74 + 0.2 * shimmer.value) }));
  // Turned from the moon, the stone goes dark.
  const shade = useAnimatedStyle(() => ({ opacity: 0.75 * swing.value }));
  const { rock, silver: lines } = LEAVES[side];
  return (
    <Animated.View style={[styles.leaf, side === 'left' ? styles.left : styles.right, leaf]}>
      <Image source={rock} style={StyleSheet.absoluteFill} contentFit="fill" loading="eager" />
      <Animated.View style={[StyleSheet.absoluteFill, shade]}>
        <Image source={rock} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#000" />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, silver]}>
        <Image source={lines} style={StyleSheet.absoluteFill} contentFit="fill" loading="eager" />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  doors: {
    position: 'absolute',
    left: `${(DOORS.x / PAINTING.w) * 100}%`,
    top: `${(DOORS.y / PAINTING.h) * 100}%`,
    width: `${(DOORS.w / PAINTING.w) * 100}%`,
    height: `${(DOORS.h / PAINTING.h) * 100}%`,
    pointerEvents: 'none',
  },
  leaf: { position: 'absolute', top: 0, bottom: 0, width: '50%' },
  left: { left: 0, transformOrigin: 'left' },
  right: { right: 0, transformOrigin: 'right' },
});
