/**
 * Númenor — the map of the Second Age. The isle has its places to visit, and a
 * line of years beneath it: draw it along and the shadow grows, until the wave
 * comes. The places tell what they have come to in the year you are looking at.
 */
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AgesBar } from '@/components/ages-bar';
import { Downfall, DOWNFALL_ART, NineShips } from '@/components/downfall';
import { MapMarker } from '@/components/map-marker';
import { fetchArt, Painting, Summon } from '@/components/painting';
import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { YearSlider } from '@/components/year-slider';
import { DOWNFALL, ISLE_PLACES, ISLE_RATIO, IslePlace, MOMENTS, SUMMIT, TEMPLE } from '@/data/numenor';
import { PAINTINGS } from '@/data/paintings';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('numenor');
const SHEET = regionSheetStyle(t, '#0b1d29');
const GLOW = require('../../assets/glow.png') as number;

/** How far the panel may cover the empty parchment at the foot of the chart. */
const OVERLAP = 44;
/** Where a narrow screen starts looking: a little to the west, so that all the places are in sight. */
const START = 0.16;

export default function NumenorScreen() {
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);
  const [panel, setPanel] = useState(0);
  const [at, setAt] = useState(0);
  /** The wave has passed and there is only sea. */
  const [gone, setGone] = useState(false);
  // `place` outlives `open` so the sheet keeps its words while it falls away.
  const [place, setPlace] = useState<IslePlace>(ISLE_PLACES[0]);
  const [open, setOpen] = useState(false);

  const moment = MOMENTS[at];
  const fallen = at === DOWNFALL;

  const chart = useRef<ScrollView>(null);
  const height = box && panel ? Math.max(260, box.height - panel + OVERLAP) : 0;
  const width = height * ISLE_RATIO;
  const viewWidth = box ? Math.min(box.width, width) : 0;
  const reach = Math.max(0, width - viewWidth);
  useEffect(() => {
    if (reach > 0) chart.current?.scrollTo({ x: reach * START, animated: false });
  }, [reach]);

  const dark = useSharedValue(0);
  const fire = useSharedValue(0);
  const tide = useSharedValue(0);
  const away = useSharedValue(0);

  const goTo = (next: number) => {
    setAt(next);
    const falls = next === DOWNFALL;
    dark.value = withTiming(MOMENTS[next].shadow, { duration: 900 });
    fire.value = withTiming(next >= TEMPLE && !falls ? 1 : 0, { duration: 900 });
    if (falls === fallen) return;
    if (falls) {
      tide.value = withTiming(1, { duration: 6000, easing: Easing.inOut(Easing.quad) }, (done) => {
        if (done) runOnJS(setGone)(true);
      });
      away.value = withDelay(4600, withTiming(1, { duration: 5000, easing: Easing.out(Easing.quad) }));
    } else {
      setGone(false);
      tide.value = withTiming(0, { duration: 1100, easing: Easing.inOut(Easing.quad) });
      away.value = withTiming(0, { duration: 300 });
    }
  };

  const darkStyle = useAnimatedStyle(() => ({ opacity: dark.value }));
  const fireStyle = useAnimatedStyle(() => ({ opacity: 0.85 * fire.value }));

  const enter = (p: IslePlace) => {
    setPlace(p);
    setOpen(true);
  };
  const now = place.later.filter((l) => l.from <= at).at(-1);

  return (
    <View
      style={styles.root}
      onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
      <StatusBar style="dark" animated />
      <Summon of={PAINTINGS.numenor} />

      {height > 0 ? (
        <ScrollView
          ref={chart}
          horizontal
          style={[styles.chart, { width: viewWidth, height }]}
          bounces={false}
          overScrollMode="never"
          showsHorizontalScrollIndicator={false}
          onContentSizeChange={() => chart.current?.scrollTo({ x: reach * START, animated: false })}>
          <View style={{ width, height, overflow: 'hidden' }}>
            <Painting of={PAINTINGS.numenor} fit="fill" onReady={() => fetchArt(DOWNFALL_ART)} />
            <Animated.View style={[styles.temple, { width: width * 0.3, height: width * 0.3 }, fireStyle]}>
              <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff4a12" />
            </Animated.View>
            <Downfall tide={tide} width={width} height={height} />
            <NineShips away={away} width={width} height={height} />
            <Animated.View style={[styles.dark, darkStyle]} />
            <LinearGradient
              colors={['rgba(236,214,174,0.95)', 'rgba(236,214,174,0.6)', 'rgba(236,214,174,0)']}
              locations={[0, 0.6, 1]}
              style={styles.headerScrim}
            />
            {(fallen ? (gone ? [SUMMIT] : []) : ISLE_PLACES).map((p) => (
              <MapMarker
                key={p.id}
                name={p.name}
                glow={p.id === 'armenelos' && at >= TEMPLE ? '#ff5a2a' : p.glow}
                x={p.x}
                y={p.y}
                nameAbove={p.nameAbove}
                onEnter={() => enter(p)}
              />
            ))}
          </View>
        </ScrollView>
      ) : null}

      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>{gone ? 'Akallabêth' : 'Númenor'}</Text>
        <Text style={styles.subtitle}>{gone ? 'the Downfallen' : 'the Land of Gift'}</Text>
      </SafeAreaView>

      <View style={styles.panel} onLayout={(e) => setPanel(e.nativeEvent.layout.height)}>
        <SafeAreaView edges={['bottom']} style={styles.panelInner}>
          <View style={styles.words} accessibilityLiveRegion="polite">
            <View style={styles.headline}>
              <Text style={styles.moment}>{moment.title}</Text>
              <Text style={styles.year}>S.A. {moment.year}</Text>
            </View>
            <Text style={styles.text}>{moment.text}</Text>
          </View>
          <YearSlider
            count={MOMENTS.length}
            at={at}
            color={t.accent}
            first="the gift"
            last="the wave"
            valueText={`Second Age ${moment.year}, ${moment.title}`}
            onChange={goTo}
          />
          <View style={styles.ages}>
            <AgesBar now="second" />
          </View>
        </SafeAreaView>
      </View>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        closeLabel="Back to the map"
        heightRatio={0.6}
        style={SHEET}
        header={<SheetHeader theme={t} title={place.name} tagline={place.tagline} onClose={() => setOpen(false)} spacing={12} />}>
        <ScrollView contentContainerStyle={styles.lore} showsVerticalScrollIndicator={false}>
          {place.lore.map((text) => (
            <Text key={text} style={styles.loreText}>
              {text}
            </Text>
          ))}
          {now ? (
            <View style={styles.now}>
              <Text style={styles.nowYear}>Now, in S.A. {moment.year}</Text>
              <Text style={styles.loreText}>{now.text}</Text>
            </View>
          ) : null}
        </ScrollView>
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0b1d29', overflow: 'hidden' },
  chart: { position: 'absolute', top: 0, alignSelf: 'center' },
  temple: { position: 'absolute', left: '43.3%', top: '41.2%', pointerEvents: 'none' },
  dark: { ...StyleSheet.absoluteFill, backgroundColor: '#0c0612', pointerEvents: 'none' },
  headerScrim: { position: 'absolute', top: 0, left: 0, right: 0, height: 118, pointerEvents: 'none' },
  header: { alignItems: 'center', paddingTop: 10, pointerEvents: 'none' },
  title: { fontFamily: AppFonts.displayItalic, fontSize: 34, color: '#3a2413', letterSpacing: 0.5 },
  subtitle: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#5e452a' },

  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0d2230',
    borderTopWidth: 1,
    borderTopColor: '#8a6d35',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  panelInner: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 18, paddingTop: 14 },
  // One height for all the moments, or the chart would jump with every step.
  words: { height: 122 },
  headline: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 2 },
  moment: { fontFamily: AppFonts.display, fontSize: 24, lineHeight: 28, color: t.text },
  year: { fontFamily: AppFonts.displayMedium, fontSize: 19, color: t.accent },
  text: { fontFamily: AppFonts.body, fontSize: 16, lineHeight: 22, color: '#d5dfd9' },
  ages: { alignItems: 'center', paddingTop: 12, paddingBottom: 16 },

  lore: { gap: 14, paddingBottom: 40, width: '100%', maxWidth: 560, alignSelf: 'center' },
  loreText: { fontFamily: AppFonts.body, fontSize: 17, lineHeight: 25, color: t.text },
  now: { gap: 4, padding: 14, borderRadius: 14, backgroundColor: t.surface, borderWidth: 1, borderColor: t.border },
  nowYear: { fontFamily: AppFonts.displayMedium, fontSize: 18, color: t.accent },
});
