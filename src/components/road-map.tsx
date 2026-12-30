/**
 * The road from Bag End to Mount Doom, inked on the map of Middle-earth: red as
 * far as your reading has carried you, faint beyond.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { ROAD_LENGTH, roadPoint, Stage, STAGES } from '@/data/road';
import { AppFonts } from '@/theme/fonts';

const MIDDLE_EARTH = require('../../assets/middle-earth.webp');
const CHART = { w: 941, h: 1872 };

/** The part of the chart shown, as fractions of its height; its whole width is. */
const TOP = 0.27;
const BOTTOM = 0.785;

const pct = (n: number): `${number}%` => `${n * 100}%`;
const at = (p: { x: number; y: number }) => ({ left: pct(p.x), top: pct(p.y) });

// Steps set evenly along the drawn line, though the miles are not even on it.
const STEPS = (() => {
  const fine = Array.from({ length: 1200 }, (_, i) => {
    const mile = (i / 1199) * ROAD_LENGTH;
    return { mile, ...roadPoint(mile) };
  });
  const gap = 0.0165;
  const out = [fine[0]];
  for (const p of fine) {
    const q = out[out.length - 1];
    if (Math.hypot(p.x - q.x, ((p.y - q.y) * CHART.h) / CHART.w) >= gap) out.push(p);
  }
  return out;
})();

export function RoadMap({ mile }: { mile: number }) {
  return (
    <View
      style={styles.frame}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Map of the road to Mount Doom, ${mile} of ${ROAD_LENGTH} miles walked`}>
      <View style={styles.chart}>
        <Image source={MIDDLE_EARTH} style={StyleSheet.absoluteFill} contentFit="fill" />
        {STEPS.map((p) => (
          <View key={p.mile} style={[styles.step, at(p), p.mile <= mile && styles.stepWalked]} />
        ))}
        {STAGES.map((s) => (
          <View key={s.name} style={[styles.stage, at(s), s.mile <= mile && styles.stageReached]} />
        ))}
        {STAGES.map((s) => (s.label ? <StageName key={s.name} stage={s} reached={s.mile <= mile} /> : null))}
        <You mile={mile} />
      </View>
    </View>
  );
}

function StageName({ stage, reached }: { stage: Stage; reached: boolean }) {
  return (
    <View style={[styles.nameAnchor, at(stage)]}>
      <View style={[styles.nameBox, NAME_SIDE[stage.label ?? 'below']]}>
        <Text style={[styles.name, reached && styles.nameReached]} numberOfLines={1}>
          {stage.name}
        </Text>
      </View>
    </View>
  );
}

/** Where you are now. */
function You({ mile }: { mile: number }) {
  const pulse = useSharedValue(0);
  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 2000, easing: Easing.out(Easing.quad) }), -1, false);
  }, [pulse]);
  const ring = useAnimatedStyle(() => ({
    opacity: 0.8 * (1 - pulse.value),
    transform: [{ scale: 0.6 + 1.5 * pulse.value }],
  }));
  return (
    <View style={[styles.you, at(roadPoint(mile))]}>
      <Animated.View style={[styles.youRing, ring]} />
      <View style={styles.youDot} />
    </View>
  );
}

const RED = '#a3200f';

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    aspectRatio: CHART.w / (CHART.h * (BOTTOM - TOP)),
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#8a6a3a',
  },
  chart: {
    position: 'absolute',
    left: 0,
    width: '100%',
    top: `${(-TOP / (BOTTOM - TOP)) * 100}%`,
    aspectRatio: CHART.w / CHART.h,
  },
  step: {
    position: 'absolute',
    width: 4,
    height: 4,
    marginLeft: -2,
    marginTop: -2,
    borderRadius: 2,
    backgroundColor: '#3a1c08',
    boxShadow: '0 0 2px 1px rgba(240,216,170,0.75)',
  },
  stepWalked: { width: 5, height: 5, marginLeft: -2.5, marginTop: -2.5, borderRadius: 3, backgroundColor: RED },
  stage: {
    position: 'absolute',
    width: 9,
    height: 9,
    marginLeft: -4.5,
    marginTop: -4.5,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#3a1c08',
    backgroundColor: '#e8d2a4',
  },
  stageReached: { borderColor: '#5e1006', backgroundColor: RED },

  nameAnchor: { position: 'absolute', width: 0, height: 0 },
  nameBox: { position: 'absolute', width: 120 },
  name: {
    fontFamily: AppFonts.displayMedium,
    fontSize: 14,
    lineHeight: 18,
    color: '#2a180b',
    backgroundColor: 'rgba(230,206,162,0.8)',
    borderRadius: 6,
    paddingHorizontal: 6,
    overflow: 'hidden',
  },
  nameReached: { color: '#7c1509' },

  you: { position: 'absolute', width: 0, height: 0, alignItems: 'center', justifyContent: 'center' },
  youRing: { position: 'absolute', width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: RED },
  youDot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#ffe9a8',
    borderWidth: 3,
    borderColor: RED,
  },
});

const NAME_SIDE = {
  above: { bottom: 9, left: -60, alignItems: 'center' },
  below: { top: 10, left: -60, alignItems: 'center' },
  left: { right: 10, top: -9, alignItems: 'flex-end' },
  right: { left: 10, top: -9, alignItems: 'flex-start' },
} as const;
