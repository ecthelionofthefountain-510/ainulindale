import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import Animated, { css, type CSSStyle, useReducedMotion } from 'react-native-reanimated';

import { AppFonts } from '@/theme/fonts';

/** A place on a map: slow rings pulsing out around it, leaving the painting itself
 *  clear, and its name on a scrap of parchment beneath. */
export function MapMarker({
  name,
  glow,
  x,
  y,
  nameAbove = false,
  size = 1,
  onEnter,
}: {
  name: string;
  glow: string;
  /** Position as fractions of the parent, which should cover the chart. */
  x: number;
  y: number;
  /** Put the name over the glow, when a neighbour is in the way below. */
  nameAbove?: boolean;
  /** Smaller on a map that has come closer, so that it looks the same. */
  size?: number;
  onEnter: () => void;
}) {
  return (
    <Pressable
      onPress={onEnter}
      hitSlop={20}
      style={[styles.marker, { left: `${x * 100}%`, top: `${y * 100}%` }]}
      accessibilityRole="button"
      accessibilityLabel={name}>
      <Animated.View style={[styles.whole, { transform: [{ scale: size }] }]}>
        <Ring glow={glow} />
        <Ring glow={glow} late />
        <View style={[styles.label, nameAbove ? styles.labelAbove : styles.labelBelow]}>
          <Text style={styles.labelText}>{name}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

/** One of two rings, half a beat apart, so that there is always one to be seen. They
 *  are left to the browser to move, or every marker would ask for work in each frame,
 *  even on a map that lies hidden under another page. */
function Ring({ glow, late = false }: { glow: string; late?: boolean }) {
  const still = useReducedMotion();
  const pulse: CSSStyle<ViewStyle> = still
    ? { opacity: 0.9, transform: [{ scale: late ? 0.74 : 0.58 }] }
    : {
        animationName: PULSE,
        animationDuration: BEAT,
        animationDelay: late ? -BEAT / 2 : 0,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
      };
  return <Animated.View style={[styles.ring, { borderColor: glow }, pulse]} />;
}

/** In ms. */
const BEAT = 4200;
const PULSE = css.keyframes<ViewStyle>({
  '0%': { opacity: 0, transform: [{ scale: 0.35 }] },
  '20%': { opacity: 1, transform: [{ scale: 0.48 }] },
  '55%': { opacity: 0.8, transform: [{ scale: 0.7075 }] },
  '100%': { opacity: 0, transform: [{ scale: 1 }] },
});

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
  whole: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
    transitionProperty: 'transform',
    transitionDuration: 2600,
    transitionTimingFunction: 'ease-in-out',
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
