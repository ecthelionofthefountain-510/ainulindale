/**
 * What there is to see over Aman: the lights of the Two Trees and their death, the
 * torches of the Noldor, the first Moon and Sun, and the mists that hide it all.
 * Fills the chart; everything follows from the moment, `at`.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { AWAY, Host, Hosts, Spot } from '@/components/hosts';
import { AMAN_MOMENTS, BEYOND, DARKENING, FLIGHT, HIDING, INDIS, MIRIEL, NOON, SILMARILS, STRIFE, SUNRISE, UNCHAINED } from '@/data/aman';

const GLOW = require('../../assets/glow.png') as number;
const WITHERED = require('../../assets/aman/withered.webp') as number;
const ISLES = require('../../assets/aman/isles.webp') as number;
export const AMAN_ART = [WITHERED, ISLES];

/** Where things are in the painting, in its pixels. */
const PAINTING = { w: 1086, h: 1448 };
const ISLES_AT = { x: 777, y: 300, w: 155, h: 634 };
const TREES = { x: 230, y: 468, w: 156, h: 120 };
const TELPERION = { x: 287, y: 522 };
const LAURELIN = { x: 347, y: 526 };

/** One of the Trees' days, in ms: silver, then gold, and the two mingled in between. */
const DAY = 22000;

/** Up the coast from Tirion past Alqualondë to the ice, in fractions. */
const ROAD = [0, 0.2, 0.36, 0.52, 0.68, 0.82, 1];
const ROAD_X = [0.542, 0.571, 0.557, 0.583, 0.591, 0.606, 0.648];
const ROAD_Y = [0.45, 0.386, 0.325, 0.268, 0.2, 0.14, 0.074];
const TORCHES = Array.from({ length: 14 }, (_, i) => i / 14);

const TIRION: Spot = [578, 640];
const FORMENOS: Spot = [432, 385];
const HALLS: Spot = [241, 752];
const GARDEN: Spot = [404, 890];
const FEAST: Spot = [560, 530];
const ICE: Spot = [690, 60];

/** The house of Finwë, and he who broke it. */
const HOSTS: Host[] = [
  {
    id: 'finwe',
    color: '#ffd76a',
    count: 1,
    size: 52,
    wide: 0,
    stages: [
      { from: NOON, to: TIRION },
      { from: MIRIEL, to: [440, 880], via: [500, 760], wait: 900 },
      { from: INDIS, to: TIRION, wait: 600 },
      { from: STRIFE, to: FORMENOS, via: [470, 560], wait: 1500 },
      // He is the first to be killed in the Blessed Realm.
      { from: DARKENING, to: [262, 766], via: [250, 560], wait: 6600 },
      AWAY(SUNRISE, HALLS),
    ],
  },
  { id: 'miriel', color: '#eef2ff', count: 1, size: 60, wide: 0, stages: [{ from: NOON, to: [606, 650] }, { from: MIRIEL, to: GARDEN, via: [540, 800] }, AWAY(INDIS, GARDEN)] },
  // Her spirit goes on alone.
  { id: 'spirit', color: '#cfd8ff', count: 1, size: 44, wide: 0, stages: [AWAY(NOON, GARDEN), { from: MIRIEL, to: HALLS, via: [300, 880], wait: 5000 }, AWAY(SUNRISE, HALLS)] },
  { id: 'indis', color: '#fff3a0', count: 1, size: 52, wide: 0, stages: [{ from: NOON, to: [548, 500] }, { from: INDIS, to: [610, 655], via: [470, 590], wait: 400 }, { from: DARKENING, to: FEAST }, AWAY(FLIGHT, [548, 500])] },
  {
    id: 'feanor',
    color: '#ff7a30',
    count: 1,
    size: 56,
    wide: 0,
    stages: [AWAY(NOON, TIRION), { from: MIRIEL, to: [556, 660] }, { from: STRIFE, to: [410, 400], via: [450, 560], wait: 1200 }, { from: DARKENING, to: FEAST }, AWAY(FLIGHT, TIRION)],
  },
  { id: 'his-sons', color: '#ffa860', count: 7, size: 22, wide: 11, stages: [AWAY(NOON, TIRION), { from: UNCHAINED, to: [548, 680] }, { from: STRIFE, to: [450, 410], via: [470, 560], wait: 1800 }, AWAY(FLIGHT, TIRION)] },
  { id: 'half-brothers', color: '#8fbcff', count: 2, size: 46, wide: 26, stages: [AWAY(NOON, TIRION), { from: INDIS, to: [596, 676], wait: 4200 }, { from: DARKENING, to: FEAST }, AWAY(FLIGHT, TIRION)] },
  {
    id: 'silmarils',
    color: '#ffffff',
    count: 3,
    size: 40,
    wide: 13,
    stages: [AWAY(NOON, TIRION), { from: SILMARILS, to: [578, 612], wait: 1200 }, { from: STRIFE, to: [432, 352], via: [440, 540], wait: 1800 }, AWAY(DARKENING, ICE, [560, 260], 7600)],
  },
  // In chains, then in everyone's confidence, and then nowhere to be found.
  {
    id: 'melkor',
    color: '#a040ff',
    count: 1,
    size: 96,
    wide: 0,
    stages: [{ from: NOON, to: [222, 738] }, { from: UNCHAINED, to: [393, 610], via: [230, 620], wait: 900 }, { from: SILMARILS, to: [505, 690] }, AWAY(STRIFE, ICE, [500, 260], 2600)],
  },
  // He came back from the south, when all were looking north.
  { id: 'black-foe', color: '#a040ff', count: 1, size: 120, wide: 0, stages: [AWAY(NOON, [317, 530]), { from: DARKENING, to: [440, 375], wait: 2000 }, AWAY(FLIGHT, ICE, [560, 220])] },
];

export function AmanSky({ at, width, height }: { at: number; width: number; height: number }) {
  const still = useReducedMotion();
  const clock = useSharedValue(still ? 0.5 : 0.12);
  const life = useSharedValue(at < DARKENING ? 1 : 0);
  const dark = useSharedValue(AMAN_MOMENTS[at].shadow);
  const webs = useSharedValue(0);
  const march = useSharedValue(0);
  const walk = useSharedValue(0);
  const rise = useSharedValue(0);
  const veil = useSharedValue(at >= HIDING ? 1 : 0);
  const gone = useSharedValue(0);

  useEffect(() => {
    if (still) return;
    clock.value = withRepeat(withTiming(1.12, { duration: DAY, easing: Easing.linear }), -1, false);
    walk.value = withRepeat(withTiming(1, { duration: 16000, easing: Easing.linear }), -1, false);
  }, [clock, walk, still]);

  useEffect(() => {
    const dies = at === DARKENING;
    life.value = withTiming(at < DARKENING ? 1 : 0, { duration: dies ? 2200 : 900 });
    dark.value = withDelay(dies ? 900 : 0, withTiming(AMAN_MOMENTS[at].shadow, { duration: at === SUNRISE ? 4500 : 1600 }));
    webs.value = withTiming(dies ? 1 : 0, { duration: dies ? 3800 : 1200, easing: Easing.out(Easing.quad) });
    march.value = withTiming(at === FLIGHT ? 1 : 0, { duration: 900 });
    rise.value = withTiming(at === SUNRISE ? 1 : 0, { duration: at === SUNRISE ? 7000 : 900, easing: Easing.out(Easing.quad) });
    veil.value = withTiming(at >= HIDING ? 1 : 0, { duration: 2200 });
    gone.value = withTiming(at === BEYOND ? 1 : 0, { duration: at === BEYOND ? 6500 : 900, easing: Easing.out(Easing.quad) });
  }, [at, life, dark, webs, march, rise, veil, gone]);

  const scale = width / PAINTING.w;
  const disc = (p: { x: number; y: number }, size: number): ViewStyle => ({
    position: 'absolute',
    left: p.x * scale - size / 2,
    top: p.y * scale - size / 2,
    width: size,
    height: size,
  });

  const withered = useAnimatedStyle(() => ({ opacity: 1 - life.value }));
  const darkStyle = useAnimatedStyle(() => ({ opacity: dark.value }));
  const webStyle = useAnimatedStyle(() => ({
    opacity: interpolate(webs.value, [0, 0.25, 1], [0, 1, 0.55]),
    transform: [{ scale: 0.15 + 1.6 * webs.value }],
  }));
  // Each waxes and wanes over more than half the day, so that they meet at both its ends.
  const silver = useAnimatedStyle(() => ({ opacity: life.value * interpolate(clock.value % 1, [0, 0.25, 0.58, 0.92, 1], [0.4, 1, 0, 0, 0.4]) }));
  const gold = useAnimatedStyle(() => ({ opacity: life.value * interpolate(clock.value % 1, [0, 0.08, 0.42, 0.75, 1], [0.4, 0, 0, 1, 0.4]) }));

  const moon = useAnimatedStyle(() => ({
    opacity: interpolate(rise.value, [0, 0.08, 1], [0, 1, 1]),
    transform: [
      { translateX: interpolate(rise.value, [0, 0.8, 1], [0, 0.79, 0.79]) * width },
      { translateY: interpolate(rise.value, [0, 0.4, 0.8, 1], [0, -0.2, -0.17, -0.17]) * height },
    ],
  }));
  const sun = useAnimatedStyle(() => ({
    opacity: interpolate(rise.value, [0, 0.5, 0.62, 1], [0, 0, 1, 1]),
    transform: [{ translateY: interpolate(rise.value, [0, 0.5, 1], [0.08, 0.08, 0]) * height }],
  }));
  const veilStyle = useAnimatedStyle(() => ({ opacity: veil.value * (1 - 0.3 * gone.value) }));
  const goneStyle = useAnimatedStyle(() => ({ opacity: 0.66 * gone.value }));
  const ship = useAnimatedStyle(() => ({
    opacity: interpolate(gone.value, [0, 0.2, 1], [0, 1, 1]),
    transform: [{ translateX: interpolate(gone.value, [0, 1], [0.26, 0]) * width }],
  }));

  const wide = width * 1.5;
  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', pointerEvents: 'none' }]}>
      <Animated.View
        style={[{ position: 'absolute', left: TREES.x * scale, top: TREES.y * scale, width: TREES.w * scale, height: TREES.h * scale }, withered]}>
        <Image source={WITHERED} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
      <Animated.View style={[styles.dark, darkStyle]} />

      <Animated.View style={[disc(TELPERION, wide), styles.light, silver]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#d3e2ff" />
      </Animated.View>
      <Animated.View style={[disc(LAURELIN, wide), styles.light, gold]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ffc845" />
      </Animated.View>
      <Animated.View style={[disc(TELPERION, width * 0.34), styles.halo, silver]}>
        <Image source={GLOW} style={styles.haloLight} contentFit="fill" tintColor="#b9ccf5" />
      </Animated.View>
      <Animated.View style={[disc(LAURELIN, width * 0.34), styles.halo, gold]}>
        <Image source={GLOW} style={styles.haloLight} contentFit="fill" tintColor="#f0a830" />
      </Animated.View>
      <Animated.View style={[disc(TELPERION, width), webStyle]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#030208" />
      </Animated.View>

      <Hosts hosts={HOSTS} at={at} beat={clock} scale={scale} still={still} />
      {TORCHES.map((from, i) => (
        <Torch key={from} from={from} side={(i % 3) - 1} walk={walk} march={march} width={width} height={height} />
      ))}

      <Animated.View style={[styles.moon, moon]}>
        <Image source={GLOW} style={styles.moonlight} contentFit="fill" tintColor="#dfe8ff" />
        <View style={styles.moonDisc} />
      </Animated.View>
      <Animated.View style={[styles.sun, sun]}>
        <Image source={GLOW} style={styles.sunlight} contentFit="fill" tintColor="#ffcf5a" />
        <View style={styles.sunDisc} />
      </Animated.View>

      <Animated.View style={[StyleSheet.absoluteFill, veilStyle]}>
        <LinearGradient
          colors={['rgba(214,224,232,0)', 'rgba(214,224,232,0.62)', 'rgba(222,230,236,0.9)']}
          locations={[0, 0.5, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.mist}
        />
        <Image
          source={ISLES}
          style={{ position: 'absolute', left: ISLES_AT.x * scale, top: ISLES_AT.y * scale, width: ISLES_AT.w * scale, height: ISLES_AT.h * scale }}
          contentFit="fill"
        />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#dfe6f0' }, goneStyle]} />
      <Animated.View style={[{ position: 'absolute', left: 0.71 * width, top: 0.443 * height - 11 }, ship]}>
        <MaterialCommunityIcons name="sail-boat" size={22} color="#4a5a7c" />
      </Animated.View>
    </View>
  );
}

function Torch({
  from,
  side,
  walk,
  march,
  width,
  height,
}: {
  from: number;
  side: number;
  walk: SharedValue<number>;
  march: SharedValue<number>;
  width: number;
  height: number;
}) {
  const style = useAnimatedStyle(() => {
    const p = (walk.value + from) % 1;
    return {
      opacity: march.value * interpolate(p, [0, 0.06, 0.92, 1], [0, 1, 1, 0]),
      transform: [
        { translateX: interpolate(p, ROAD, ROAD_X) * width + side * 4 },
        { translateY: interpolate(p, ROAD, ROAD_Y) * height },
      ],
    };
  });
  return (
    <Animated.View style={[styles.torch, style]}>
      <Image source={GLOW} style={styles.torchlight} contentFit="fill" tintColor="#ff9a30" />
      <View style={styles.flame} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dark: { ...StyleSheet.absoluteFill, backgroundColor: '#070820' },
  // Light on the dusk, not paint over the map.
  light: { mixBlendMode: 'overlay' },
  halo: { mixBlendMode: 'screen' },
  haloLight: { ...StyleSheet.absoluteFill, opacity: 0.65 },
  torch: { position: 'absolute', left: -2, top: -2, width: 4, height: 4 },
  torchlight: { position: 'absolute', left: -13, top: -13, width: 30, height: 30 },
  flame: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#fff0c0' },
  moon: { position: 'absolute', left: '-4%', top: '32%', width: 26, height: 26 },
  moonDisc: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#f2f5ff' },
  moonlight: { position: 'absolute', left: -42, top: -42, width: 110, height: 110 },
  sun: { position: 'absolute', left: '14%', top: '16%', width: 34, height: 34 },
  sunDisc: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#ffeeb0' },
  sunlight: { position: 'absolute', left: -83, top: -83, width: 200, height: 200 },
  mist: { position: 'absolute', left: '62%', right: 0, top: 0, bottom: 0 },
});
