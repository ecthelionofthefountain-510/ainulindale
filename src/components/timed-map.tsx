/**
 * A map with a line of years beneath it. Draw the line along and the map changes;
 * the places tell what they have come to at the moment you are looking at. What
 * is to be seen on the chart itself, each map draws in its `scene`.
 */
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MapMarker } from '@/components/map-marker';
import { Painting, Summon } from '@/components/painting';
import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { SoundCorner } from '@/components/sound-button';
import { WorldButton } from '@/components/world-button';
import { YearSlider } from '@/components/year-slider';
import type { Painted } from '@/data/paintings';
import type { MapPlace, Moment } from '@/data/timed-map';
import { whenHistorySettles } from '@/hooks/use-back-guard';
import { type Age, useVisitedAge } from '@/state/age';
import { AppFonts } from '@/theme/fonts';
import type { RegionTheme } from '@/theme/regions';

/** How far the panel may cover the empty parchment at the foot of the chart. */
const OVERLAP = 44;

export function TimedMap<P extends MapPlace>({
  theme: t,
  ground,
  painting,
  ratio,
  start,
  look,
  close,
  title,
  subtitle,
  moments,
  at,
  onChange,
  ends,
  places,
  age,
  alsoIn,
  scene,
  aside,
  onReady,
  onPlace,
  more,
}: {
  theme: RegionTheme;
  /** The panel's and the sheet's colour. */
  ground: string;
  painting: Painted;
  /** Width / height of the painting. */
  ratio: number;
  /** Where a narrow screen starts looking, 0 (west) to 1 (east). */
  start: number;
  /** What a narrow screen has in its middle at this moment, 0..1 of the chart. The map
   *  goes there when it changes. */
  look?: number;
  /** A part of the chart to come closer to at this moment: the point, how much closer, and
   *  how far down the chart's window it is to be seen. */
  close?: { x: number; y: number; near: number; drop: number };
  title: string;
  subtitle: string;
  moments: Moment[];
  at: number;
  onChange: (at: number) => void;
  /** What stands under the two ends of the line. */
  ends: [string, string];
  /** The places there are at this moment. */
  places: P[];
  /** Where you come out in the world when you leave; without it, where you came from. */
  age?: Age;
  /** Another Age whose world has this land too; come from there, you go back there. */
  alsoIn?: Age;
  scene: (width: number, height: number) => ReactNode;
  /** Something to press at the chart's lower right. */
  aside?: ReactNode;
  onReady?: () => void;
  onPlace?: (place: P) => void;
  /** What else there is to find at a place, under its words. `leave` closes the sheet
   *  before it goes on to another page. */
  more?: (place: P, leave: (then: () => void) => void) => ReactNode;
}) {
  useVisitedAge(age, alsoIn);
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);
  const [panel, setPanel] = useState(0);
  // `place` outlives `open` so the sheet keeps its words while it falls away.
  const [place, setPlace] = useState<P>(places[0]);
  const [open, setOpen] = useState(false);
  const moment = moments[at];

  const chart = useRef<ScrollView>(null);
  const height = box && panel ? Math.max(260, box.height - panel + OVERLAP) : 0;
  const width = height * ratio;
  const viewWidth = box ? Math.min(box.width, width) : 0;
  const reach = Math.max(0, width - viewWidth);
  const aim = look === undefined ? reach * start : Math.max(0, Math.min(reach, look * width - viewWidth / 2));
  const aimed = useRef(look);
  useEffect(() => {
    if (reach === 0) return;
    chart.current?.scrollTo({ x: aim, animated: aimed.current !== look });
    aimed.current = look;
  }, [reach, aim, look]);

  const near = close?.near ?? 1;
  const camera = useSharedValue({ x: 0, y: 0, near: 1 });
  const camX = close ? (0.5 - close.x) * near * width : 0;
  const camY = close ? (close.drop - 0.5 - (close.y - 0.5) * near) * height : 0;
  useEffect(() => {
    camera.value = withTiming({ x: camX, y: camY, near }, { duration: 2600, easing: Easing.inOut(Easing.cubic) });
  }, [camX, camY, near, camera]);
  const closer = useAnimatedStyle(() => ({
    transform: [{ translateX: camera.value.x }, { translateY: camera.value.y }, { scale: camera.value.near }],
  }));

  const after = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (open || !after.current) return;
    const then = after.current;
    after.current = null;
    whenHistorySettles(then);
  }, [open]);
  const leave = (then: () => void) => {
    after.current = then;
    setOpen(false);
  };

  const now = place.later.filter((l) => l.from <= at).at(-1);

  return (
    <View
      style={[styles.root, { backgroundColor: ground }]}
      onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
      <StatusBar style="dark" animated />
      <Summon of={painting} />

      {height > 0 ? (
        <ScrollView
          ref={chart}
          horizontal
          style={[styles.chart, { width: viewWidth, height }]}
          bounces={false}
          overScrollMode="never"
          showsHorizontalScrollIndicator={false}
          onContentSizeChange={() => chart.current?.scrollTo({ x: aim, animated: false })}>
          <View style={{ width, height, overflow: 'hidden' }}>
            <Animated.View style={[StyleSheet.absoluteFill, closer]}>
              <Painting of={painting} fit="fill" onReady={onReady} />
              {scene(width, height)}
              {places.map((p) => (
                <MapMarker
                  key={p.id}
                  name={p.name}
                  glow={p.glow}
                  x={p.x}
                  y={p.y}
                  nameAbove={p.nameAbove}
                  size={1 / near}
                  onEnter={() => {
                    setPlace(p);
                    onPlace?.(p);
                    setOpen(true);
                  }}
                />
              ))}
            </Animated.View>
            <LinearGradient
              colors={['rgba(236,214,174,0.95)', 'rgba(236,214,174,0.6)', 'rgba(236,214,174,0)']}
              locations={[0, 0.6, 1]}
              style={styles.headerScrim}
            />
          </View>
        </ScrollView>
      ) : null}

      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </SafeAreaView>
      <SoundCorner />

      {aside && panel ? <View style={[styles.aside, { bottom: panel + 12 }]}>{aside}</View> : null}

      <View style={[styles.panel, { backgroundColor: ground }]} onLayout={(e) => setPanel(e.nativeEvent.layout.height)}>
        <SafeAreaView edges={['bottom']} style={styles.panelInner}>
          <View style={styles.words} accessibilityLiveRegion="polite">
            <View style={styles.headline}>
              <Text style={[styles.moment, { color: t.text }]}>{moment.title}</Text>
              <Text style={[styles.when, { color: t.accent }]}>{moment.when}</Text>
            </View>
            <Text style={styles.text}>{moment.text}</Text>
          </View>
          <YearSlider
            count={moments.length}
            at={at}
            color={t.accent}
            ground={ground}
            first={ends[0]}
            last={ends[1]}
            valueText={`${moment.when}, ${moment.title}`}
            onChange={onChange}
          />
          <View style={styles.ages}>
            <WorldButton />
          </View>
        </SafeAreaView>
      </View>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        closeLabel="Back to the map"
        heightRatio={place.art || more ? 0.76 : 0.6}
        style={regionSheetStyle(t, ground)}
        header={<SheetHeader theme={t} title={place.name} tagline={place.tagline} onClose={() => setOpen(false)} spacing={12} />}>
        <ScrollView key={place.id} contentContainerStyle={styles.lore} showsVerticalScrollIndicator={false}>
          {place.art ? (
            <Image source={place.art} style={[styles.art, { borderColor: t.border }]} contentFit="cover" transition={250} />
          ) : null}
          {place.lore.map((text) => (
            <Text key={text} style={[styles.loreText, { color: t.text }]}>
              {text}
            </Text>
          ))}
          {now ? (
            <View style={[styles.now, { backgroundColor: t.surface, borderColor: t.border }]}>
              <Text style={[styles.nowWhen, { color: t.accent }]}>
                {moment.title} · {moment.when}
              </Text>
              <Text style={[styles.loreText, { color: t.text }]}>{now.text}</Text>
            </View>
          ) : null}
          {more?.(place, leave)}
        </ScrollView>
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  chart: { position: 'absolute', top: 0, alignSelf: 'center' },
  headerScrim: { position: 'absolute', top: 0, left: 0, right: 0, height: 118, pointerEvents: 'none' },
  header: { alignItems: 'center', paddingTop: 10, pointerEvents: 'none' },
  title: { fontFamily: AppFonts.displayItalic, fontSize: 34, color: '#3a2413', letterSpacing: 0.5 },
  subtitle: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#5e452a' },
  aside: {
    position: 'absolute',
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    alignItems: 'flex-end',
    paddingRight: 12,
    pointerEvents: 'box-none',
  },

  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    borderTopColor: '#8a6d35',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  panelInner: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 18, paddingTop: 14 },
  // One height for all the moments, or the chart would jump with every step.
  words: { height: 122 },
  headline: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 2 },
  moment: { fontFamily: AppFonts.display, fontSize: 24, lineHeight: 28 },
  when: { fontFamily: AppFonts.displayMedium, fontSize: 18 },
  text: { fontFamily: AppFonts.body, fontSize: 16, lineHeight: 22, color: '#d9dfdc' },
  ages: { alignItems: 'center', paddingTop: 12, paddingBottom: 16 },

  lore: { gap: 14, paddingBottom: 40, width: '100%', maxWidth: 560, alignSelf: 'center' },
  art: { width: '100%', aspectRatio: 1.75, borderRadius: 14, borderWidth: 1 },
  loreText: { fontFamily: AppFonts.body, fontSize: 17, lineHeight: 25 },
  now: { gap: 4, padding: 14, borderRadius: 14, borderWidth: 1 },
  nowWhen: { fontFamily: AppFonts.displayMedium, fontSize: 18 },
});
