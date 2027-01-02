/**
 * Middle-earth up close, and the Quest of the Ring across it. Draw the line of days
 * along and the companies walk their roads, with the map looking where things
 * happen; the four great places can be entered all the while.
 */
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MapMarker } from '@/components/map-marker';
import { Painting, Summon } from '@/components/painting';
import { QuestMarks, QuestTrails } from '@/components/quest-trails';
import { SailButton } from '@/components/sail-button';
import { SoundCorner } from '@/components/sound-button';
import { WorldButton } from '@/components/world-button';
import { YearSlider } from '@/components/year-slider';
import { PAINTINGS } from '@/data/paintings';
import { BARROWS, BYWATER, DOOM, HAVENS, KING, PELENNOR, QUEST, QUEST_RATIO, QuestMoment, Spot, TRAVELLERS, WEDDING } from '@/data/quest';
import { useVisitedAge } from '@/state/age';
import { AppFonts } from '@/theme/fonts';
import { getRegion, RegionKey } from '@/theme/regions';

interface MarkerDef {
  region: RegionKey;
  route: string;
  /** Position as fractions of the chart image (0..1). */
  x: number;
  y: number;
  /** The moments when something goes on beneath it, and the name has to stand above. */
  nameAbove?: number[];
}

const MARKERS: MarkerDef[] = [
  { region: 'shire', route: '/shire', x: 0.215, y: 0.397, nameAbove: [BARROWS, BYWATER] },
  { region: 'rivendell', route: '/rivendell', x: 0.438, y: 0.489 },
  { region: 'minas-tirith', route: '/minas-tirith', x: 0.518, y: 0.703, nameAbove: [PELENNOR, DOOM, KING, WEDDING] },
  { region: 'mordor', route: '/mordor', x: 0.767, y: 0.689 },
];

const GROUND = '#21150c';
const GOLD = '#e6c27a';
/** From this width on, the words stand beside the map. */
const WIDE = 900;
const SIDE = 440;
/** How near the dive comes. */
const DIVE = 4.2;

export default function MiddleEarthScreen() {
  const router = useRouter();
  useVisitedAge('third');
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [panel, setPanel] = useState(0);
  const [at, setAt] = useState(0);
  const moment = QUEST[at];

  const wide = box.width >= WIDE;
  // The part of the screen that the map has to itself.
  const view = {
    width: wide ? Math.min(box.width - SIDE, box.height * 0.85) : box.width,
    height: wide ? box.height : Math.max(0, box.height - panel + 22),
  };
  const left = wide ? (box.width - SIDE - view.width) / 2 : 0;
  // The chart lies over the whole view, whatever its shape.
  const width = Math.max(view.width, view.height * 0.62);
  const height = width / QUEST_RATIO;
  const ready = panel > 0 && view.height > 0;

  /** Where the chart lies when the map looks at this; never beyond the chart's own edges. */
  const lookingAt = ({ x, y, near }: QuestMoment['look']) => {
    const fit = (middle: number, size: number, room: number) => Math.min(0, Math.max(room - size, room / 2 - middle * size));
    // A little lower than the middle, for the title stands at the top.
    return { x: fit(x, width * near, view.width), y: fit(y - 18 / (height * near), height * near, view.height), near };
  };
  const aim = lookingAt(moment.look);
  const camX = useSharedValue(0);
  const camY = useSharedValue(0);
  const near = useSharedValue(0);
  useEffect(() => {
    if (!ready) return;
    // At once the first time, and then as a slow sweep.
    const move = { duration: near.value === 0 ? 0 : 1900, easing: Easing.inOut(Easing.cubic) };
    camX.value = withTiming(aim.x, move);
    camY.value = withTiming(aim.y, move);
    near.value = withTiming(aim.near, move);
  }, [ready, aim.x, aim.y, aim.near, camX, camY, near]);
  const camera = useAnimatedStyle(() => ({
    transform: [{ translateX: camX.value }, { translateY: camY.value }, { scale: near.value || 1 }],
  }));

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
  const enter = (m: MarkerDef) => {
    tx.value = view.width / 2 - (aim.x + m.x * width * aim.near);
    ty.value = view.height / 2 - (aim.y + m.y * height * aim.near);
    const route = m.route;
    dive.value = withTiming(1, { duration: 520, easing: Easing.in(Easing.cubic) }, (done) => {
      if (done) runOnJS(go)(route);
    });
  };
  const diveStyle = useAnimatedStyle(() => ({
    opacity: interpolate(dive.value, [0, 0.75, 1], [1, 1, 0]),
    transform: [
      { translateX: dive.value * tx.value * DIVE },
      { translateY: dive.value * ty.value * DIVE },
      { scale: interpolate(dive.value, [0, 1], [1, DIVE]) },
    ],
  }));

  const companies = TRAVELLERS.filter((t) => at >= t.from && at <= t.to);

  return (
    <View
      style={styles.root}
      onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
      <StatusBar style="dark" animated />
      <Summon of={PAINTINGS.middleEarth} />

      <View style={[styles.view, { left, width: view.width, height: view.height }]}>
        {ready ? (
          <Animated.View style={[StyleSheet.absoluteFill, diveStyle]}>
            <Animated.View style={[styles.chart, { width, height }, camera]}>
              <Painting of={PAINTINGS.middleEarth} fit="fill" />
              <QuestTrails at={at} width={width} height={height} />
              {MARKERS.map((m) => (
                <MapMarker
                  key={m.region}
                  name={getRegion(m.region).name}
                  glow={getRegion(m.region).glow}
                  x={m.x}
                  y={m.y}
                  nameAbove={m.nameAbove?.includes(at)}
                  onEnter={() => enter(m)}
                />
              ))}
              <QuestMarks at={at} width={width} height={height} />
              {moment.spots?.map((s) => <SpotName key={s.name} {...s} />)}
            </Animated.View>
          </Animated.View>
        ) : null}
        <LinearGradient
          colors={['rgba(244,232,204,0.95)', 'rgba(244,232,204,0.6)', 'rgba(244,232,204,0)']}
          locations={[0, 0.6, 1]}
          style={styles.headerScrim}
        />
        <SafeAreaView edges={['top']} style={styles.header}>
          <Text style={styles.title}>Middle-earth</Text>
          <Text style={styles.subtitle}>the Quest of the Ring</Text>
        </SafeAreaView>
        <SoundCorner />
        {at === HAVENS ? (
          <View style={styles.aside}>
            <SailButton to="the West" way="west" onPress={() => router.navigate('/straight-road')} />
          </View>
        ) : null}
      </View>

      <View style={[styles.panel, wide && styles.panelWide]} onLayout={(e) => setPanel(e.nativeEvent.layout.height)}>
        <SafeAreaView edges={['bottom']} style={styles.panelInner}>
          <View style={styles.words} accessibilityLiveRegion="polite">
            <View style={styles.headline}>
              <Text style={styles.moment}>{moment.title}</Text>
              <Text style={styles.when}>{moment.when}</Text>
            </View>
            <Text style={styles.text}>{moment.text}</Text>
          </View>
          <View style={styles.companies}>
            {companies.map((t) => (
              <View key={t.id} style={styles.company}>
                <View style={[styles.swatch, { backgroundColor: t.color }]} />
                <Text style={styles.companyName}>{t.names.filter((n) => n.from <= at).at(-1)?.name}</Text>
              </View>
            ))}
          </View>
          <YearSlider
            count={QUEST.length}
            at={at}
            color={GOLD}
            ground={GROUND}
            first="Bag End"
            last="the Havens"
            valueText={`${moment.when}, ${moment.title}`}
            onChange={setAt}
          />
          <View style={styles.world}>
            <WorldButton />
          </View>
        </SafeAreaView>
      </View>
    </View>
  );
}

/** The name of the place where it happens, on a scrap of parchment. */
function SpotName({ name, x, y, side }: Spot) {
  return (
    <View style={[styles.spot, { left: `${x * 100}%`, top: `${y * 100}%` }]}>
      <View style={[styles.spotBox, SIDES[side]]}>
        <Text style={styles.spotName}>{name}</Text>
      </View>
    </View>
  );
}

const SIDES = {
  above: { bottom: 11, left: -70, alignItems: 'center' },
  below: { top: 11, left: -70, alignItems: 'center' },
  // Under it, but not out over the edge of the map.
  shore: { top: 11, left: -14, alignItems: 'flex-start' },
  left: { right: 12, top: -9, alignItems: 'flex-end' },
  right: { left: 12, top: -9, alignItems: 'flex-start' },
} as const;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: GROUND, overflow: 'hidden' },
  view: { position: 'absolute', top: 0, overflow: 'hidden' },
  chart: { position: 'absolute', left: 0, top: 0, transformOrigin: 'top left' },
  headerScrim: { position: 'absolute', top: 0, left: 0, right: 0, height: 118, pointerEvents: 'none' },
  header: { alignItems: 'center', paddingTop: 10, pointerEvents: 'none' },
  title: { fontFamily: AppFonts.displayItalic, fontSize: 34, color: '#3f2d18', letterSpacing: 0.5 },
  subtitle: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#5e452a' },
  aside: { position: 'absolute', right: 12, bottom: 34 },

  spot: { position: 'absolute', width: 0, height: 0, pointerEvents: 'none' },
  spotBox: { position: 'absolute', width: 140 },
  spotName: {
    fontFamily: AppFonts.displayMedium,
    fontSize: 13,
    lineHeight: 16,
    color: '#f6e6c0',
    paddingHorizontal: 7,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(74,26,12,0.9)',
  },

  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: GROUND,
    borderTopWidth: 1,
    borderColor: '#8a6d35',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  panelWide: {
    left: 'auto',
    top: 0,
    width: SIDE,
    justifyContent: 'center',
    borderTopWidth: 0,
    borderLeftWidth: 1,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  panelInner: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 18, paddingTop: 14 },
  // One height for all the moments, or the map would jump with every step.
  words: { height: 122 },
  headline: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, marginBottom: 2 },
  moment: { flexShrink: 1, fontFamily: AppFonts.display, fontSize: 22, lineHeight: 28, color: '#f4e6c4' },
  when: { fontFamily: AppFonts.displayMedium, fontSize: 16, color: GOLD },
  text: { fontFamily: AppFonts.body, fontSize: 16, lineHeight: 22, color: '#e2d5bb' },
  companies: { height: 42, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'center', columnGap: 14, rowGap: 1 },
  company: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 10, height: 10, borderRadius: 5, borderWidth: 1, borderColor: '#fff3d0' },
  companyName: { fontFamily: AppFonts.bodyItalic, fontSize: 14, lineHeight: 19, color: '#d9c49a' },
  world: { alignItems: 'center', paddingTop: 10, paddingBottom: 16 },
});
