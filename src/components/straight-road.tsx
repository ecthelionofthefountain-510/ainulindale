/**
 * The Straight Road: a white ship leaves the Grey Havens, the seas of the world bend
 * away beneath it, and it sails on along a line of light until the mist is drawn
 * aside. One clock (0..1) drives it all; `onArrive` is called at its end.
 */
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  Extrapolation,
  interpolate,
  runOnJS,
  SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppFonts } from '@/theme/fonts';

const GLOW = require('../../assets/glow.png') as number;
const SHIP = require('../../assets/road/ship.svg') as number;
const SHORE = require('../../assets/road/shore.svg') as number;
export const ROAD_ART = [SHIP, SHORE];

/** The whole voyage, in ms. */
const VOYAGE = 19500;
/** Where the sea meets the sky, as a part of the height. */
const SEA = 0.6;

const WORDS: { from: number; to: number; text: string; dark?: boolean }[] = [
  { from: 0.03, to: 0.25, text: 'A white ship leaves the Grey Havens, and turns into the West.' },
  { from: 0.28, to: 0.48, text: 'The seas of the world are bent, and fall away beneath it.' },
  { from: 0.5, to: 0.67, text: 'But for the Elves the old road still runs straight.' },
  { from: 0.78, to: 0.985, text: 'And the mist is drawn aside, and there are white shores.', dark: true },
];

/** Stars all over, also where the sea was: x, y and size. */
const STARS = Array.from({ length: 90 }, (_, i) => [(i * 0.6180339) % 1, (i * 0.7548776) % 1, 1 + ((i * 7) % 5) * 0.4]);
const GLINTS = Array.from({ length: 16 }, (_, i) => ({ x: (i * 0.618) % 1, y: 0.008 + 0.022 * i, w: 18 + ((i * 13) % 40) }));

export function StraightRoad({ onArrive }: { onArrive: () => void }) {
  const still = useReducedMotion();
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);
  const clock = useSharedValue(0);
  const ready = box !== null;

  useEffect(() => {
    if (!ready) return;
    // Without the voyage itself for anyone who would rather have things still.
    const from = still ? 0.755 : 0;
    clock.value = from;
    clock.value = withTiming(1, { duration: VOYAGE * (1 - from), easing: Easing.linear }, (done) => {
      if (done) runOnJS(onArrive)();
    });
    return () => cancelAnimation(clock);
  }, [ready, still, clock, onArrive]);

  return (
    <View
      style={styles.root}
      onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
      <StatusBar style="light" animated />
      {box ? <Scene clock={clock} width={box.width} height={box.height} /> : null}
      <SafeAreaView edges={['top']} style={styles.words}>
        {WORDS.map((w) => (
          <Words key={w.text} clock={clock} {...w} />
        ))}
      </SafeAreaView>
      <SafeAreaView edges={['bottom']} style={styles.foot}>
        <Pressable
          onPress={onArrive}
          style={({ pressed }) => [styles.skip, pressed && { opacity: 0.7 }]}
          accessibilityRole="button"
          accessibilityLabel="Skip the voyage">
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

function Words({ clock, from, to, text, dark }: { clock: SharedValue<number>; from: number; to: number; text: string; dark?: boolean }) {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(clock.value, [from, from + 0.04, to - 0.035, to], [0, 1, 1, 0], Extrapolation.CLAMP),
  }));
  return <Animated.Text style={[styles.line, dark ? styles.lineDark : styles.lineLight, style]}>{text}</Animated.Text>;
}

function Scene({ clock, width, height }: { clock: SharedValue<number>; width: number; height: number }) {
  const sea = height * SEA;
  const ship = Math.min(190, width * 0.4, height * 0.3);
  /** The world, when it has become round. */
  const globe = Math.max(width * 1.9, height * 1.1);
  const shore = Math.max(width, height * 1.15);

  const nightStyle = useAnimatedStyle(() => ({ opacity: interpolate(clock.value, [0.24, 0.5], [0, 1], Extrapolation.CLAMP) }));
  const starStyle = useAnimatedStyle(() => ({
    opacity: interpolate(clock.value, [0, 0.2, 0.5], [0.15, 0.4, 1], Extrapolation.CLAMP),
    transform: [{ translateX: interpolate(clock.value, [0, 1], [-0.22, 0.02]) * width }],
  }));
  const duskStyle = useAnimatedStyle(() => ({ opacity: interpolate(clock.value, [0, 0.45], [1, 0], Extrapolation.CLAMP) }));
  // Flat at first, which is to say very large; then round, and then left behind.
  const seaStyle = useAnimatedStyle(() => {
    const bend = interpolate(clock.value, [0.24, 0.52], [0, 1], Extrapolation.CLAMP);
    const eased = bend * bend * (3 - 2 * bend);
    const fall = interpolate(clock.value, [0.36, 0.76], [0, 1], Extrapolation.CLAMP);
    return {
      transform: [
        { translateX: fall * fall * width * 0.35 },
        { translateY: fall * fall * (height - sea + 20) },
        { scale: Math.pow(12, 1 - eased) },
      ],
    };
  });
  const glintStyle = useAnimatedStyle(() => ({
    opacity: interpolate(clock.value, [0, 0.05, 0.22, 0.32], [0, 1, 1, 0], Extrapolation.CLAMP),
    transform: [{ translateX: interpolate(clock.value, [0, 0.32], [-0.3, 0.25], Extrapolation.CLAMP) * width }],
  }));
  const roadStyle = useAnimatedStyle(() => ({
    opacity: interpolate(clock.value, [0.34, 0.46, 0.78, 0.88], [0, 1, 1, 0], Extrapolation.CLAMP),
    transform: [{ scaleX: interpolate(clock.value, [0.34, 0.58], [0.05, 1], Extrapolation.CLAMP) }],
  }));
  const beaconStyle = useAnimatedStyle(() => ({
    opacity: interpolate(clock.value, [0.46, 0.62, 0.9], [0, 0.9, 1], Extrapolation.CLAMP),
    transform: [{ scale: interpolate(clock.value, [0.46, 0.84], [0.4, 2.4], Extrapolation.CLAMP) }],
  }));
  const shipStyle = useAnimatedStyle(() => {
    const c = clock.value;
    // It rides the waves for as long as there are any.
    const waves = interpolate(c, [0, 0.3, 0.42, 0.84, 0.9], [1, 1, 0.12, 0.12, 0.5], Extrapolation.CLAMP);
    return {
      opacity: interpolate(c, [0, 0.04], [0, 1], Extrapolation.CLAMP),
      transform: [
        { translateX: interpolate(c, [0, 0.3, 0.74, 0.9, 1], [0.34, 0.04, 0, 0.27, 0.24], Extrapolation.CLAMP) * width },
        { translateY: Math.sin(c * 74) * 4 * waves + interpolate(c, [0.78, 1], [0, 0.05], Extrapolation.CLAMP) * height },
        { rotate: `${Math.sin(c * 74 + 1.2) * 2.2 * waves}deg` },
        { scale: interpolate(c, [0.78, 1], [1, 0.72], Extrapolation.CLAMP) },
      ],
    };
  });
  const dawnStyle = useAnimatedStyle(() => ({ opacity: interpolate(clock.value, [0.7, 0.755], [0, 1], Extrapolation.CLAMP) }));
  const shoreStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(clock.value, [0.76, 1], [0.94, 1.08], Extrapolation.CLAMP) }],
  }));
  const westStyle = useAnimatedStyle(() => ({
    opacity: interpolate(clock.value, [0.6, 0.7], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateX: -interpolate(clock.value, [0.76, 0.88], [0, 1.1], Extrapolation.CLAMP) * width }],
  }));
  const eastStyle = useAnimatedStyle(() => ({
    opacity: interpolate(clock.value, [0.6, 0.7], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateX: interpolate(clock.value, [0.76, 0.88], [0, 1.1], Extrapolation.CLAMP) * width }],
  }));
  const endStyle = useAnimatedStyle(() => ({
    opacity: interpolate(clock.value, [0, 0.03, 0.965, 1], [1, 0, 0, 1], Extrapolation.CLAMP),
    backgroundColor: clock.value < 0.5 ? '#0a0e24' : '#eef1f2',
  }));

  return (
    <View style={[StyleSheet.absoluteFill, styles.scene]}>
      <LinearGradient colors={['#1b2750', '#56557f', '#c98d7c', '#f3c283']} locations={[0, 0.28, 0.5, SEA]} style={StyleSheet.absoluteFill} />
      <Animated.View style={[StyleSheet.absoluteFill, nightStyle]}>
        <LinearGradient colors={['#050920', '#101b45', '#22376b', '#0a1230']} locations={[0, 0.4, SEA, 1]} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <Animated.View style={[styles.stars, starStyle]}>
        {STARS.map(([x, y, size]) => (
          <View key={x} style={{ position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`, width: size, height: size, borderRadius: 2, backgroundColor: '#eaf1ff' }} />
        ))}
      </Animated.View>
      <Animated.View style={[{ position: 'absolute', left: -width * 0.5, top: sea - width * 0.55, width: width * 1.1, height: width * 1.1 }, duskStyle]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ffd890" />
      </Animated.View>

      <Animated.View
        style={[styles.globe, { left: (width - globe) / 2, top: sea, width: globe, height: globe, borderRadius: globe / 2 }, seaStyle]}>
        <LinearGradient colors={['#4f86a6', '#245780', '#0d2b52', '#071736']} locations={[0, 0.035, 0.16, 0.5]} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <Animated.View style={[{ position: 'absolute', left: 0, right: 0, top: sea, bottom: 0 }, glintStyle]}>
        {GLINTS.map((g) => (
          <View key={g.x} style={[styles.glint, { left: `${g.x * 130 - 15}%`, top: g.y * height, width: g.w }]} />
        ))}
      </Animated.View>

      <Animated.View style={[{ position: 'absolute', left: -width * 0.45, top: sea - width * 0.45, width: width * 0.9, height: width * 0.9 }, beaconStyle]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#fff3cf" />
      </Animated.View>
      <Animated.View style={[styles.road, { top: sea - 13 }, roadStyle]}>
        <Image source={GLOW} style={styles.roadGlow} contentFit="fill" tintColor="#fff0c8" />
        <LinearGradient
          colors={['#ffffff', '#fff3cf', 'rgba(255,240,200,0.75)', 'rgba(255,240,200,0)']}
          locations={[0, 0.45, 0.62, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.roadLine}
        />
      </Animated.View>

      <Animated.View style={[StyleSheet.absoluteFill, dawnStyle]}>
        <LinearGradient colors={['#8fb4d6', '#cfdde0', '#fbe9bf', '#ffdf9c']} locations={[0, 0.3, 0.52, SEA]} style={StyleSheet.absoluteFill} />
        <View style={{ position: 'absolute', left: width / 2 - height * 0.4, top: sea - height * 0.62, width: height * 0.8, height: height * 0.8 }}>
          <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#fff6d8" />
        </View>
        <Animated.View
          style={[{ position: 'absolute', left: (width - shore) / 2, top: sea - shore * 0.29, width: shore, height: shore * 0.325 }, shoreStyle]}>
          <Image source={SHORE} style={StyleSheet.absoluteFill} contentFit="fill" />
        </Animated.View>
        <LinearGradient
          colors={['#e9f1e6', '#9cc9d0', '#4f93ae', '#2b6788']}
          locations={[0, 0.08, 0.4, 1]}
          style={{ position: 'absolute', left: 0, right: 0, top: sea, bottom: 0 }}
        />
      </Animated.View>

      <Animated.View style={[styles.curtain, { left: 0, right: '-20%' }, eastStyle]}>
        <LinearGradient
          colors={['rgba(206,214,222,0)', 'rgba(206,214,222,0.97)', '#dde3e8']}
          locations={[0, 0.3, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <Animated.View style={[styles.curtain, { left: '-20%', right: 0 }, westStyle]}>
        <LinearGradient
          colors={['#dde3e8', 'rgba(206,214,222,0.97)', 'rgba(206,214,222,0)']}
          locations={[0, 0.7, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View style={[{ position: 'absolute', left: width / 2 - ship / 2, top: sea - ship * 0.84, width: ship, height: ship }, shipStyle]}>
        <Image source={SHIP} style={StyleSheet.absoluteFill} contentFit="contain" />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, endStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0a0e24', overflow: 'hidden' },
  scene: { overflow: 'hidden', pointerEvents: 'none' },
  stars: { position: 'absolute', top: 0, bottom: 0, left: 0, width: '125%' },
  globe: { position: 'absolute', overflow: 'hidden', transformOrigin: 'top', boxShadow: '0 0 22px rgba(140,190,230,0.5)' },
  glint: { position: 'absolute', height: 1.5, borderRadius: 1, backgroundColor: 'rgba(255,226,178,0.5)' },
  road: { position: 'absolute', left: 0, right: 0, height: 26, transformOrigin: 'left' },
  // Its middle is where the light comes from, so that it thins out to the east.
  roadGlow: { position: 'absolute', left: '-95%', right: '-5%', top: -14, height: 54 },
  roadLine: { position: 'absolute', left: 0, right: 0, top: 12, height: 2 },
  curtain: { position: 'absolute', top: 0, bottom: 0 },

  words: { position: 'absolute', top: '13%', left: 0, right: 0, alignItems: 'center', pointerEvents: 'none' },
  line: {
    position: 'absolute',
    top: 0,
    width: '84%',
    maxWidth: 440,
    textAlign: 'center',
    fontFamily: AppFonts.displayItalic,
    fontSize: 27,
    lineHeight: 34,
  },
  lineLight: { color: '#fdf3dc', textShadowColor: 'rgba(5,9,32,0.75)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 10 },
  lineDark: { color: '#2f3a4e', textShadowColor: 'rgba(255,255,255,0.8)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 12 },
  foot: { position: 'absolute', right: 16, bottom: 22 },
  skip: {
    minHeight: 44,
    minWidth: 74,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(10,18,44,0.55)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(244,230,196,0.6)',
  },
  skipText: { fontFamily: AppFonts.displayMedium, fontSize: 17, color: '#f4e6c4' },
});
