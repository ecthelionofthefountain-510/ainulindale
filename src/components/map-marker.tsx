import { useEffect, useRef } from 'react';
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

/** A place is marked only by a soft breathing glow and a slow ring pulsing out —
 *  a quiet "you can go here" that stays out of the map's way. Press a glow and the
 *  place's name fades in above it; a quick tap still flies you in, but linger
 *  (a held press) and you only peek the name without travelling. */
export function MapMarker({
  name,
  glow,
  x,
  y,
  onEnter,
}: {
  name: string;
  glow: string;
  /** Position as fractions of the parent, which should cover the chart. */
  x: number;
  y: number;
  onEnter: () => void;
}) {
  const pulse = useSharedValue(0);
  const breathe = useSharedValue(0);
  const reveal = useSharedValue(0);
  // A long press means "I'm just reading the name" — don't travel on release.
  const held = useRef(false);

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 3000, easing: Easing.out(Easing.quad) }), -1, false);
    breathe.value = withRepeat(withTiming(1, { duration: 1900, easing: Easing.inOut(Easing.quad) }), -1, true);
  }, [pulse, breathe]);

  const ring = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.4, 0]),
    transform: [{ scale: interpolate(pulse.value, [0, 1], [0.5, 2.6]) }],
  }));
  const core = useAnimatedStyle(() => ({
    opacity: interpolate(breathe.value, [0, 1], [0.4, 0.8]),
    transform: [{ scale: interpolate(breathe.value, [0, 1], [0.85, 1.12]) }],
  }));
  const label = useAnimatedStyle(() => ({
    opacity: reveal.value,
    transform: [
      { translateY: interpolate(reveal.value, [0, 1], [7, 0]) },
      { scale: interpolate(reveal.value, [0, 1], [0.9, 1]) },
    ],
  }));

  return (
    <Pressable
      onPressIn={() => {
        held.current = false;
        reveal.value = withTiming(1, { duration: 220, easing: Easing.out(Easing.cubic) });
      }}
      onLongPress={() => {
        held.current = true;
      }}
      delayLongPress={300}
      onPress={() => {
        if (!held.current) onEnter();
      }}
      onPressOut={() => {
        reveal.value = withTiming(0, { duration: 200, easing: Easing.in(Easing.quad) });
      }}
      hitSlop={20}
      style={[styles.marker, { left: `${x * 100}%`, top: `${y * 100}%` }]}
      accessibilityRole="button"
      accessibilityLabel={name}>
      <Animated.View style={styles.markerLabelWrap}>
        <Animated.View style={[styles.markerLabel, { borderColor: glow, shadowColor: glow }, label]}>
          <Text style={styles.markerLabelText}>{name}</Text>
        </Animated.View>
      </Animated.View>
      <Animated.View style={[styles.markerRing, { borderColor: glow }, ring]} />
      <Animated.View style={[styles.markerCore, { backgroundColor: glow, shadowColor: glow }, core]} />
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
  markerLabelWrap: {
    position: 'absolute',
    bottom: 27,
    left: -100,
    right: -100,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  markerLabel: {
    paddingHorizontal: 13,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: 'rgba(247,240,222,0.94)',
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 0.45,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  markerLabelText: { fontFamily: AppFonts.display, fontSize: 17, color: '#3f2d18', letterSpacing: 0.4 },
  markerRing: { position: 'absolute', width: 24, height: 24, borderRadius: 12, borderWidth: 2 },
  markerCore: {
    width: 10,
    height: 10,
    borderRadius: 5,
    shadowOpacity: 0.95,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
});
