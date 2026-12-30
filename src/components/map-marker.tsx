import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { AppFonts } from '@/theme/fonts';

/** A place on a map: a soft breathing glow, a slow ring pulsing out, and its name
 *  on a scrap of parchment beneath. */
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
  const breathe = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 3000, easing: Easing.out(Easing.quad) }), -1, false);
    breathe.value = withRepeat(withTiming(1, { duration: 1900, easing: Easing.inOut(Easing.quad) }), -1, true);
  }, [pulse, breathe]);

  const ring = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.75, 0]),
    transform: [{ scale: interpolate(pulse.value, [0, 1], [0.5, 2.6]) }],
  }));
  const core = useAnimatedStyle(() => ({
    opacity: interpolate(breathe.value, [0, 1], [0.85, 1]),
    transform: [{ scale: interpolate(breathe.value, [0, 1], [0.85, 1.12]) }],
  }));

  return (
    <Pressable
      onPress={onEnter}
      hitSlop={20}
      style={[styles.marker, { left: `${x * 100}%`, top: `${y * 100}%` }]}
      accessibilityRole="button"
      accessibilityLabel={name}>
      <View style={[styles.label, nameAbove ? styles.labelAbove : styles.labelBelow]}>
        <Text style={styles.labelText}>{name}</Text>
      </View>
      <Animated.View style={[styles.markerRing, { borderColor: glow }, ring]} />
      <Animated.View style={[styles.markerCore, { backgroundColor: glow, boxShadow: `0 0 9px 3px ${glow}` }, core]} />
    </Pressable>
  );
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
  markerRing: { position: 'absolute', width: 24, height: 24, borderRadius: 12, borderWidth: 2 },
  markerCore: {
    width: 14,
    height: 14,
    borderRadius: 7,
    // A dark rim, or the paler glows are lost on the parchment.
    borderWidth: 2,
    borderColor: '#2a180b',
  },
});
