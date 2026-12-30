import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { AppFonts } from '@/theme/fonts';

/** A place on a map: slow rings pulsing out around it, leaving the painting itself
 *  clear, and its name on a scrap of parchment beneath. */
export function MapMarker({
  name,
  glow,
  x,
  y,
  nameAbove = false,
  onEnter,
}: {
  name: string;
  glow: string;
  /** Position as fractions of the parent, which should cover the chart. */
  x: number;
  y: number;
  /** Put the name over the glow, when a neighbour is in the way below. */
  nameAbove?: boolean;
  onEnter: () => void;
}) {
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 4200, easing: Easing.linear }), -1, false);
  }, [pulse]);

  return (
    <Pressable
      onPress={onEnter}
      hitSlop={20}
      style={[styles.marker, { left: `${x * 100}%`, top: `${y * 100}%` }]}
      accessibilityRole="button"
      accessibilityLabel={name}>
      <Ring pulse={pulse} glow={glow} delay={0} />
      <Ring pulse={pulse} glow={glow} delay={0.5} />
      <View style={[styles.label, nameAbove ? styles.labelAbove : styles.labelBelow]}>
        <Text style={styles.labelText}>{name}</Text>
      </View>
    </Pressable>
  );
}

/** One of two rings, half a beat apart, so that there is always one to be seen. */
function Ring({ pulse, glow, delay }: { pulse: SharedValue<number>; glow: string; delay: number }) {
  const still = useReducedMotion();
  const style = useAnimatedStyle(() => {
    const at = still ? 0.35 + delay / 2 : (pulse.value + delay) % 1;
    return {
      opacity: interpolate(at, [0, 0.2, 0.55, 1], [0, 1, 0.8, 0]),
      transform: [{ scale: interpolate(at, [0, 1], [0.35, 1]) }],
    };
  });
  return <Animated.View style={[styles.ring, { borderColor: glow }, style]} />;
}

const styles = StyleSheet.create({
  marker: {
    position: 'absolute',
    width: 40,
    height: 40,
    marginLeft: -20,
    marginTop: -20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { position: 'absolute', left: -60, right: -60, alignItems: 'center', pointerEvents: 'none' },
  labelBelow: { top: 37 },
  labelAbove: { bottom: 39 },
  labelText: {
    fontFamily: AppFonts.displayMedium,
    fontSize: 15,
    lineHeight: 17,
    color: '#2a180b',
    paddingHorizontal: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(226,200,156,0.78)',
  },
  ring: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    pointerEvents: 'none',
    // Dark edges, or the paler glows are lost on the parchment.
    boxShadow: '0 0 0 1px rgba(42,24,11,0.65), inset 0 0 0 1px rgba(42,24,11,0.65)',
  },
});
