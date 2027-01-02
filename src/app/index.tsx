/**
 * The map of the whole world — the home page and the whole navigation. Aman in the
 * west, Middle-earth in the east and the sea between them; on a phone it is wider
 * than the screen and is dragged along. The bar at its foot changes the Age:
 * Beleriand sinks, Númenor rises and is drowned, and Aman fades out of the world.
 * Tap a land or a place and you dive down into it.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AgesBar } from '@/components/ages-bar';
import { MapMarker } from '@/components/map-marker';
import { fetchArt, Painting, Summon } from '@/components/painting';
import { SoundCorner } from '@/components/sound-button';
import { ROAD_ART } from '@/components/straight-road';
import { windowArt } from '@/components/window-view';
import { PAINTINGS } from '@/data/paintings';
import { TOTAL_WORKS } from '@/data/works';
import {
  BELERIAND_AT,
  ISLES_AT,
  NUMENOR_AT,
  WORLD_LOOK,
  WORLD_PLACES,
  WORLD_RATIO,
  WORLD_SIZE,
  WORLD_WORDS,
  WorldPlace,
} from '@/data/world';
import { type Age, takeRoad, useAge } from '@/state/age';
import { useReading } from '@/state/reading';
import { AppFonts } from '@/theme/fonts';

const BELERIAND = require('../../assets/world/beleriand.webp') as number;
const ISLES = require('../../assets/world/isles.webp') as number;
const NUMENOR = require('../../assets/world/isle.webp') as number;

/** While you look at the map, so that every place is there when you travel to it. */
const fetchPlaces = () =>
  fetchArt([BELERIAND, NUMENOR, ISLES, ...ROAD_ART, ...Object.values(PAINTINGS).map((p) => p.image), ...windowArt(new Date())]);

/** A piece of the painting, in its own place whatever the chart's size. */
const piece = (at: { x: number; y: number; w: number; h: number }): ViewStyle => ({
  position: 'absolute',
  left: `${(at.x / WORLD_SIZE.w) * 100}%`,
  top: `${(at.y / WORLD_SIZE.h) * 100}%`,
  width: `${(at.w / WORLD_SIZE.w) * 100}%`,
  height: `${(at.h / WORLD_SIZE.h) * 100}%`,
});

export default function WorldScreen() {
  const router = useRouter();
  const { readCount } = useReading();
  const age = useAge();
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);

  const chart = useRef<ScrollView>(null);
  const width = box ? box.height * WORLD_RATIO : 0;
  const viewWidth = box ? Math.min(box.width, width) : 0;
  const reach = Math.max(0, width - viewWidth);
  /** How far along we are: exactly, and roughly for the arrows. */
  const offset = useRef(0);
  const [along, setAlong] = useState(1);

  /** Brings a part of the chart (0..1) to the middle of the screen. */
  const lookAt = useCallback(
    (part: number, animated: boolean) => {
      const x = Math.max(0, Math.min(reach, part * width - viewWidth / 2));
      chart.current?.scrollTo({ x, animated });
    },
    [reach, width, viewWidth],
  );

  // --- The Ages
  const beleriand = useSharedValue(age === 'first' ? 1 : 0);
  const numenor = useSharedValue(age === 'second' ? 1 : 0);
  const mist = useSharedValue(age === 'third' ? 1 : 0);
  const shown = useRef<Age>(age);
  const look = useRef(lookAt);
  useEffect(() => {
    look.current = lookAt;
  }, [lookAt]);

  useEffect(() => {
    const before = shown.current;
    shown.current = age;
    const ease = Easing.inOut(Easing.quad);
    const turn = (to: number, duration: number) => withTiming(to, { duration, easing: ease });
    // Beleriand goes down before Númenor comes up.
    const sinks = before === 'first' && age === 'second';
    beleriand.value = turn(age === 'first' ? 1 : 0, 2400);
    numenor.value = sinks ? withDelay(2600, turn(1, 2200)) : turn(age === 'second' ? 1 : 0, 2000);
    mist.value = turn(age === 'third' ? 1 : 0, 2400);
    if (before === age) return;

    // Look at what is about to happen, and then at where there is somewhere to go.
    const first = before === 'first' ? 0.5 : before === 'second' && age === 'third' ? WORLD_LOOK.second : null;
    if (first === null) {
      look.current(WORLD_LOOK[age], true);
      return;
    }
    look.current(first, true);
    const timer = setTimeout(() => look.current(WORLD_LOOK[age], true), 2300);
    return () => clearTimeout(timer);
  }, [age, beleriand, numenor, mist]);

  const beleriandStyle = useAnimatedStyle(() => ({ opacity: beleriand.value }));
  const numenorStyle = useAnimatedStyle(() => ({ opacity: numenor.value }));
  const islesStyle = useAnimatedStyle(() => ({ opacity: 1 - mist.value }));
  const mistStyle = useAnimatedStyle(() => ({ opacity: mist.value }));

  // Also when the screen changes, which the chart itself can't tell.
  useEffect(() => {
    if (reach > 0) lookAt(WORLD_LOOK[shown.current], false);
  }, [reach, lookAt]);

  // --- The dive: toward the tapped place, gathering speed, and out again on return.
  const dive = useSharedValue(0);
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  useFocusEffect(
    useCallback(() => {
      dive.value = 1;
      dive.value = withTiming(0, { duration: 560, easing: Easing.out(Easing.cubic) });
    }, [dive]),
  );
  const go = useCallback((route: string) => router.navigate(route as never), [router]);
  const enter = (p: WorldPlace) => {
    if (!box) return;
    const left = (box.width - viewWidth) / 2 - (reach > 0 ? offset.current : 0);
    tx.value = box.width / 2 - (left + p.x * width);
    ty.value = box.height / 2 - p.y * box.height;
    const route = p.route as string;
    takeRoad(false);
    dive.value = withTiming(1, { duration: 520, easing: Easing.in(Easing.cubic) }, (done) => {
      if (done) runOnJS(go)(route);
    });
  };
  /** Straight there, or first along the chart to where the ship lies. */
  const travel = (p: WorldPlace) => {
    const quay = WORLD_PLACES[age].find((q) => q.id === p.from);
    if (!quay || reach === 0) return enter(quay ?? p);
    lookAt(quay.x, true);
    setTimeout(() => enter(quay), 1100);
  };
  const worldStyle = useAnimatedStyle(() => ({
    opacity: interpolate(dive.value, [0, 0.75, 1], [1, 1, 0]),
    transform: [
      { translateX: dive.value * tx.value * DIVE },
      { translateY: dive.value * ty.value * DIVE },
      { scale: interpolate(dive.value, [0, 1], [1, DIVE]) },
    ],
  }));
  const flashStyle = useAnimatedStyle(() => ({ opacity: interpolate(dive.value, [0, 0.65, 1], [0, 0, 0.72]) }));

  return (
    <View
      style={styles.root}
      onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
      <StatusBar style="dark" animated />
      <Summon of={PAINTINGS.world} />

      <Animated.View style={[StyleSheet.absoluteFill, worldStyle]}>
        {box ? (
          <ScrollView
            ref={chart}
            horizontal
            style={[styles.chart, { width: viewWidth }]}
            bounces={false}
            overScrollMode="never"
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={32}
            onScroll={(e) => {
              offset.current = e.nativeEvent.contentOffset.x;
              if (reach > 0) setAlong(Math.round((offset.current / reach) * 20) / 20);
            }}
            onContentSizeChange={() => lookAt(WORLD_LOOK[shown.current], false)}>
            <View style={{ width, height: box.height, overflow: 'hidden' }}>
              <Painting of={PAINTINGS.world} fit="fill" onReady={fetchPlaces} />
              <Animated.View style={[piece(BELERIAND_AT), styles.quiet, beleriandStyle]}>
                <Image source={BELERIAND} style={StyleSheet.absoluteFill} contentFit="fill" />
              </Animated.View>
              <Animated.View style={[piece(ISLES_AT), styles.quiet, islesStyle]}>
                <Image source={ISLES} style={StyleSheet.absoluteFill} contentFit="fill" />
              </Animated.View>
              <Animated.View style={[piece(NUMENOR_AT), styles.quiet, numenorStyle]}>
                <Image source={NUMENOR} style={StyleSheet.absoluteFill} contentFit="fill" />
              </Animated.View>
              <Animated.View style={[styles.mist, mistStyle]}>
                <LinearGradient
                  colors={['rgba(222,230,236,0.86)', 'rgba(222,230,236,0.8)', 'rgba(222,230,236,0)']}
                  locations={[0, 0.62, 1]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFill}
                />
              </Animated.View>
              <LinearGradient
                colors={['rgba(244,232,204,0.95)', 'rgba(244,232,204,0.6)', 'rgba(244,232,204,0)']}
                locations={[0, 0.6, 1]}
                style={styles.headerScrim}
              />
              {WORLD_PLACES[age].map((p) => (
                <MapMarker key={p.id} name={p.name} glow={p.glow} x={p.x} y={p.y} onEnter={() => travel(p)} />
              ))}
            </View>
          </ScrollView>
        ) : null}
      </Animated.View>

      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.greeting}>Mae govannen</Text>
        <Text style={styles.subtitle}>{WORLD_WORDS[age]}</Text>
        <View style={styles.seal}>
          <MaterialCommunityIcons name="book-open-page-variant" size={13} color="#5a3320" />
          <Text style={styles.sealText}>
            {readCount} of {TOTAL_WORKS} works read
          </Text>
        </View>
      </SafeAreaView>
      <SoundCorner />

      {reach > 0 && along > 0.05 ? <Edge side="left" onPress={() => lookAt((offset.current - viewWidth * 0.3) / width, true)} /> : null}
      {reach > 0 && along < 0.95 ? <Edge side="right" onPress={() => lookAt((offset.current + viewWidth * 1.3) / width, true)} /> : null}

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <View style={styles.tales}>
          {age === 'second' ? <Tale name="The Rings of Power" onPress={() => router.navigate('/rings')} /> : null}
          {age === 'third' ? (
            <>
              <Tale name="The Fading Years" onPress={() => router.navigate('/fading-years')} />
              <Tale name="The Quest of the Ring" onPress={() => router.navigate('/middle-earth')} />
            </>
          ) : null}
        </View>
        <AgesBar now={age} />
      </SafeAreaView>

      <Animated.View style={[StyleSheet.absoluteFill, styles.diveFlash, flashStyle]} />
    </View>
  );
}

/** A tale of the whole land, and not of one place in it. */
function Tale({ name, onPress }: { name: string; onPress: () => void }) {
  // Two of them have to fit beside each other on the smallest phone.
  const narrow = useWindowDimensions().width < 360;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.closer, pressed && { opacity: 0.7 }]}
      accessibilityRole="button"
      accessibilityLabel={name}>
      {narrow ? null : <MaterialCommunityIcons name="ring" size={15} color="#f0dcae" />}
      <Text style={styles.closerText}>{name}</Text>
    </Pressable>
  );
}

/** How near the dive comes. */
const DIVE = 3.6;

/** A quiet arrow where the world goes on beyond the screen. */
function Edge({ side, onPress }: { side: 'left' | 'right'; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      style={[styles.edge, side === 'left' ? { left: 6 } : { right: 6 }]}
      accessibilityRole="button"
      accessibilityLabel={side === 'left' ? 'Look west' : 'Look east'}>
      <MaterialCommunityIcons name={side === 'left' ? 'chevron-left' : 'chevron-right'} size={22} color="#f4e6c4" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#2a1c12', overflow: 'hidden' },
  chart: { position: 'absolute', top: 0, bottom: 0, alignSelf: 'center' },
  quiet: { pointerEvents: 'none' },
  mist: { position: 'absolute', left: 0, top: 0, bottom: 0, width: '36%', pointerEvents: 'none' },
  headerScrim: { position: 'absolute', top: 0, left: 0, right: 0, height: 150, pointerEvents: 'none' },
  diveFlash: { backgroundColor: '#0a0e24', pointerEvents: 'none' },

  header: { alignItems: 'center', gap: 3, paddingTop: 10, paddingHorizontal: 24, pointerEvents: 'none' },
  greeting: { fontFamily: AppFonts.displayItalic, fontSize: 34, color: '#3f2d18', letterSpacing: 0.5 },
  subtitle: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#5e452a' },
  seal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(247,240,222,0.78)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(90,51,32,0.4)',
  },
  sealText: { fontFamily: AppFonts.bodyMedium, fontSize: 13, color: '#5a3320', letterSpacing: 0.3 },

  edge: {
    position: 'absolute',
    top: '58%',
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(46,28,15,0.72)',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    gap: 10,
    paddingBottom: 30,
    pointerEvents: 'box-none',
  },
  tales: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, pointerEvents: 'box-none' },
  closer: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    borderRadius: 21,
    backgroundColor: 'rgba(18,38,54,0.9)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e6c27a',
  },
  closerText: { fontFamily: AppFonts.displayMedium, fontSize: 16, color: '#f4e6c4' },
});
