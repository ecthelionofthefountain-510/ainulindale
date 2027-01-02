/**
 * What there is to see over Aman: the lights of the Two Trees and their death, the
 * torches of the Noldor, the first Moon and Sun, and the mists that hide it all.
 * Fills the chart; everything follows from the moment, `at`.
 */
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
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

import { Glow } from '@/components/glow';
import { AWAY, Host, Hosts, Spot } from '@/components/hosts';
import { Icon } from '@/components/icon';
import { AMAN_MOMENTS, BEYOND, DARKENING, FLIGHT, HIDING, INDIS, MIRIEL, NOON, SILMARILS, STRIFE, SUNRISE, UNCHAINED } from '@/data/aman';

const WITHERED = require('../../assets/aman/withered.webp') as number;
const ISLES = require('../../assets/aman/isles.webp') as number;
const FLOES = require('../../assets/aman/ice.webp') as number;
const NORTH = require('../../assets/aman/north.webp') as number;
export const AMAN_ART = [WITHERED, ISLES, FLOES, NORTH];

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

/** From the last of the land over the ice, and out of the chart to Middle-earth. */
const CROSSING = [0, 0.1, 0.26, 0.44, 0.62, 0.81, 1];
const CROSSING_X = [704, 752, 812, 880, 950, 1020, 1100];
const CROSSING_Y = [107, 60, 62, 76, 98, 102, 128];
const WALKERS = Array.from({ length: 24 }, (_, i) => i / 24);
/** More of the painting's own ice floes, over to the other side. */
const FLOES_AT = [
  { x: 784, y: 32, w: 212, h: 96 },
  { x: 936, y: 62, w: 190, h: 86 },
];
/** Parchment north of the painting's edge, for when the map has come close. */
const NORTH_AT = { h: 192, over: 30 };

/** The stolen ships, from the quays of Alqualondë to the far shore, where they burn. */
const SAILING = [0, 0.25, 0.5, 0.75, 1];
const SAILING_X = [716, 776, 812, 930, 1062];
const SAILING_Y = [404, 318, 238, 192, 196];
const SHIPS = [0, 1, 2, 3, 4, 5];
const LOSGAR = { x: 1066, y: 196 };
/** How long it takes until the ships have burned and the first go out on the ice, in ms. */
const TALE = 13000;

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
  const cross = useSharedValue(0);
  const tale = useSharedValue(0);
  const rise = useSharedValue(0);
  const veil = useSharedValue(at >= HIDING ? 1 : 0);
  const gone = useSharedValue(0);

  useEffect(() => {
    if (still) return;
    clock.value = withRepeat(withTiming(1.12, { duration: DAY, easing: Easing.linear }), -1, false);
  }, [clock, still]);

  // Nobody walks when there is no one to see it.
  const flight = at === FLIGHT;
  useEffect(() => {
    tale.value = flight ? withTiming(1, { duration: TALE, easing: Easing.linear }) : withTiming(0, { duration: 900 });
    if (!flight || still) return;
    walk.value = withRepeat(withTiming(walk.value + 1, { duration: 16000, easing: Easing.linear }), -1, false);
    cross.value = withRepeat(withTiming(cross.value + 1, { duration: 26000, easing: Easing.linear }), -1, false);
    return () => {
      cancelAnimation(walk);
      cancelAnimation(cross);
    };
  }, [flight, still, tale, walk, cross]);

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

  const iceStyle = useAnimatedStyle(() => ({ opacity: march.value }));
  // It flares up when the ships come over, and then lies red on the sky for a long time.
  const losgar = useAnimatedStyle(() => ({
    opacity: march.value * interpolate(tale.value, [0, 0.5, 0.62, 0.8, 1], [0, 0, 1, 0.9, 0.62]) * (0.86 + 0.14 * Math.sin(clock.value * 260)),
  }));

  const wide = width * 1.5;
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      <Image
        source={NORTH}
        style={{ position: 'absolute', left: 0, right: 0, top: (NORTH_AT.over - NORTH_AT.h) * scale, height: NORTH_AT.h * scale }}
        contentFit="fill"
      />
      <Animated.View
        style={[{ position: 'absolute', left: TREES.x * scale, top: TREES.y * scale, width: TREES.w * scale, height: TREES.h * scale }, withered]}>
        <Image source={WITHERED} style={StyleSheet.absoluteFill} contentFit="fill" />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, iceStyle]}>
        <Glow style={{ position: 'absolute', left: 730 * scale, top: -10 * scale, width: 460 * scale, height: 200 * scale }} color="#3f7f9c" />
        <Floes scale={scale} />
      </Animated.View>
      <Animated.View style={[styles.dark, { top: (NORTH_AT.over - NORTH_AT.h) * scale }, darkStyle]} />
      {/* The ice has a pale light of its own in the night. */}
      <Animated.View style={[StyleSheet.absoluteFill, iceStyle]}>
        <View style={styles.pale}>
          <Floes scale={scale} />
        </View>
      </Animated.View>

      <Animated.View style={[disc(TELPERION, wide), styles.light, silver]}>
        <Glow style={StyleSheet.absoluteFill} color="#d3e2ff" />
      </Animated.View>
      <Animated.View style={[disc(LAURELIN, wide), styles.light, gold]}>
        <Glow style={StyleSheet.absoluteFill} color="#ffc845" />
      </Animated.View>
      <Animated.View style={[disc(TELPERION, width * 0.34), styles.halo, silver]}>
        <Glow style={styles.haloLight} color="#b9ccf5" />
      </Animated.View>
      <Animated.View style={[disc(LAURELIN, width * 0.34), styles.halo, gold]}>
        <Glow style={styles.haloLight} color="#f0a830" />
      </Animated.View>
      <Animated.View style={[disc(TELPERION, width), webStyle]}>
        <Glow style={StyleSheet.absoluteFill} color="#030208" />
      </Animated.View>

      <Hosts hosts={HOSTS} at={at} beat={clock} scale={scale} still={still} />
      {TORCHES.map((from, i) => (
        <Torch key={from} from={from} side={(i % 3) - 1} walk={walk} march={march} width={width} height={height} />
      ))}

      {SHIPS.map((i) => (
        <Ship key={i} i={i} tale={tale} march={march} scale={scale} />
      ))}
      <Animated.View style={[disc(LOSGAR, width * 0.34), losgar]}>
        <Glow style={StyleSheet.absoluteFill} color="#ff4a14" />
        <Glow style={styles.blaze} color="#ffc45a" />
      </Animated.View>
      {WALKERS.map((from, i) => (
        <Walker key={from} from={from} i={i} cross={cross} tale={tale} march={march} scale={scale} />
      ))}

      <Animated.View style={[styles.moon, moon]}>
        <Glow style={styles.moonlight} color="#dfe8ff" />
        <View style={styles.moonDisc} />
      </Animated.View>
      <Animated.View style={[styles.sun, sun]}>
        <Glow style={styles.sunlight} color="#ffcf5a" />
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
        <Icon name="sail-boat" size={22} color="#4a5a7c" />
      </Animated.View>
    </View>
  );
}

function Floes({ scale }: { scale: number }) {
  return FLOES_AT.map((f) => (
    <Image key={f.x} source={FLOES} style={{ position: 'absolute', left: f.x * scale, top: f.y * scale, width: f.w * scale, height: f.h * scale }} contentFit="fill" />
  ));
}

/** One of the white ships of the Teleri. */
function Ship({ i, tale, march, scale }: { i: number; tale: SharedValue<number>; march: SharedValue<number>; scale: number }) {
  const style = useAnimatedStyle(() => {
    const p = interpolate(tale.value, [0.1 + i * 0.025, 0.46 + i * 0.025], [0, 1], 'clamp');
    return {
      opacity: march.value * interpolate(p, [0, 0.08, 0.92, 1], [0, 1, 1, 0]),
      transform: [
        { translateX: interpolate(p, SAILING, SAILING_X) * scale },
        { translateY: (interpolate(p, SAILING, SAILING_Y) + ((i % 3) - 1) * 15) * scale },
        { rotate: `${4 * Math.sin(tale.value * 90 + i)}deg` },
      ],
    };
  });
  return (
    <Animated.View style={[styles.ship, style]}>
      <Icon name="sail-boat" size={12} color="#f4f7ff" />
    </Animated.View>
  );
}

/** One of those who go over the Grinding Ice. Not all of them come to the other side. */
function Walker({
  from,
  i,
  cross,
  tale,
  march,
  scale,
}: {
  from: number;
  i: number;
  cross: SharedValue<number>;
  tale: SharedValue<number>;
  march: SharedValue<number>;
  scale: number;
}) {
  const lost = i % 6 === 4;
  const style = useAnimatedStyle(() => {
    const p = (cross.value + from) % 1;
    // The first of them set out when the fire is seen, and the ice fills from the land.
    const out = interpolate(tale.value, [0.66, 1], [0, 1.1], 'clamp');
    return {
      opacity: march.value * (p < out ? 1 : 0) * (lost ? interpolate(p, [0, 0.05, 0.5, 0.58, 1], [0, 1, 1, 0, 0]) : interpolate(p, [0, 0.05, 0.95, 1], [0, 1, 1, 0])),
      transform: [
        { translateX: interpolate(p, CROSSING, CROSSING_X) * scale },
        { translateY: (interpolate(p, CROSSING, CROSSING_Y) + ((i * 7) % 5 - 2) * 5) * scale },
      ],
    };
  });
  return (
    <Animated.View style={[styles.torch, style]}>
      <Glow style={styles.walkerlight} color="#ffb04a" />
      <View style={styles.walker} />
    </Animated.View>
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
      <Glow style={styles.torchlight} color="#ff9a30" />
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
  pale: { ...StyleSheet.absoluteFill, opacity: 0.45 },
  walkerlight: { position: 'absolute', left: -7, top: -7, width: 17, height: 17 },
  walker: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: '#fff3cc' },
  ship: { position: 'absolute', left: -6, top: -6, width: 12, height: 12 },
  blaze: { position: 'absolute', left: '36%', top: '36%', width: '28%', height: '28%' },
  flame: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#fff0c0' },
  moon: { position: 'absolute', left: '-4%', top: '32%', width: 26, height: 26 },
  moonDisc: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#f2f5ff' },
  moonlight: { position: 'absolute', left: -42, top: -42, width: 110, height: 110 },
  sun: { position: 'absolute', left: '14%', top: '16%', width: 34, height: 34 },
  sunDisc: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#ffeeb0' },
  sunlight: { position: 'absolute', left: -83, top: -83, width: 200, height: 200 },
  mist: { position: 'absolute', left: '62%', right: 0, top: 0, bottom: 0 },
});
