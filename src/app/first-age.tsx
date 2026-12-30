/**
 * Beleriand — the chart of the First Age, and the way into its tales. A place on
 * the map opens a sheet with the heroes whose tales begin there. On a phone the
 * chart fills the screen; on anything wide it is shown whole.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MapMarker } from '@/components/map-marker';
import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { BeleriandPlace, CHART_RATIO, PLACES } from '@/data/beleriand';
import { PORTRAITS } from '@/data/tale-art';
import { HERO_IDS, HeroId, TALES } from '@/data/tales';
import { whenHistorySettles } from '@/hooks/use-back-guard';
import { useTales } from '@/state/tales';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const CHART = require('../../assets/beleriand.webp');
const t = getRegion('beleriand');
const SHEET = regionSheetStyle(t, '#1a120d');

/**
 * Where the chart lands in a box: filling a tall one, whole within a wide one. On
 * the tallest phones it is squeezed a little, so less is lost at the sides.
 */
function chartRect(width: number, height: number) {
  const fill = width / height < 0.7;
  const byWidth = width / CHART_RATIO >= height;
  const w = byWidth === fill ? width : height * CHART_RATIO;
  const h = w / CHART_RATIO;
  if (fill && w > width) {
    const squeezed = Math.max(width, w * 0.88);
    return { left: (width - squeezed) / 2, top: 0, width: squeezed, height: h };
  }
  return { left: (width - w) / 2, top: (height - h) / 2, width: w, height: h };
}

export default function FirstAgeScreen() {
  const router = useRouter();
  const { finished } = useTales();
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);
  // `place` outlives `open` so the sheet keeps its words while it falls away.
  const [place, setPlace] = useState<BeleriandPlace>(PLACES[0]);
  const [open, setOpen] = useState(false);

  // The tale to open once the sheet has closed.
  const [chosen, setChosen] = useState<HeroId | null>(null);

  const begin = (hero: HeroId) => {
    setOpen(false);
    setChosen(hero);
  };

  useEffect(() => {
    if (open || !chosen) return;
    whenHistorySettles(() => {
      setChosen(null);
      router.navigate({ pathname: '/tale/[hero]', params: { hero: chosen } });
    });
  }, [open, chosen, router]);

  return (
    <View
      style={styles.root}
      onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
      <StatusBar style="dark" animated />

      {box ? (
        <View style={[styles.chart, chartRect(box.width, box.height)]}>
          <Image source={CHART} style={StyleSheet.absoluteFill} contentFit="fill" />
          <LinearGradient
            colors={['rgba(236,214,174,0.95)', 'rgba(236,214,174,0.6)', 'rgba(236,214,174,0)']}
            locations={[0, 0.6, 1]}
            style={styles.headerScrim}
          />
          {PLACES.map((p) => (
            <View key={p.id} style={[styles.label, { left: `${p.x * 100}%`, top: `${p.y * 100}%` }]}>
              <Text style={styles.labelText}>{p.name}</Text>
            </View>
          ))}
          {PLACES.map((p) => (
            <MapMarker
              key={p.id}
              name={p.name}
              glow={p.glow}
              x={p.x}
              y={p.y}
              onEnter={() => {
                setPlace(p);
                setOpen(true);
              }}
            />
          ))}
        </View>
      ) : null}

      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>Beleriand</Text>
        <Text style={styles.subtitle}>
          Tales of the First Age · {finished.length} of {HERO_IDS.length} told
        </Text>
      </SafeAreaView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={styles.back}
          accessibilityRole="button"
          accessibilityLabel="Return to the Third Age">
          <MaterialCommunityIcons name="map-outline" size={15} color="#f4e6c4" />
          <Text style={styles.backText}>Return to the Third Age</Text>
        </Pressable>
      </SafeAreaView>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        closeLabel="Back to the map"
        heightRatio={0.6}
        style={SHEET}
        header={<SheetHeader theme={t} title={place.name} tagline={place.tagline} onClose={() => setOpen(false)} spacing={12} />}>
        <ScrollView contentContainerStyle={styles.heroes} showsVerticalScrollIndicator={false}>
          {place.heroes.map((id) => (
            <HeroCard key={id} hero={id} onPress={() => begin(id)} />
          ))}
        </ScrollView>
      </Sheet>
    </View>
  );
}

function HeroCard({ hero, onPress }: { hero: HeroId; onPress: () => void }) {
  const { progressOf } = useTales();
  const { trail, finished, won } = progressOf(hero);
  const tale = TALES[hero];
  const status = trail.length > 1 ? `Continue at ${tale.chapters[trail[trail.length - 1]].place}` : finished ? 'Told · hear it again' : 'Begin the tale';

  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, finished && { borderColor: t.accent }]}
      accessibilityRole="button"
      accessibilityLabel={`${tale.name}, ${tale.epithet}. ${status}`}>
      <Image source={PORTRAITS[hero]} style={styles.portrait} contentFit="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{tale.name}</Text>
        <Text style={styles.cardEpithet}>{tale.epithet}</Text>
        <Text style={styles.cardStatus}>{status}</Text>
      </View>
      {won ? <MaterialCommunityIcons name="sword-cross" size={18} color={t.accent} /> : null}
      {finished ? <MaterialCommunityIcons name="check-decagram" size={20} color={t.accent} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#2a1c12', overflow: 'hidden' },
  chart: { position: 'absolute' },
  // Centred just beneath the drawing it names; the marker above takes the touch.
  label: { position: 'absolute', width: 120, marginLeft: -60, marginTop: 17, alignItems: 'center', pointerEvents: 'none' },
  labelText: {
    fontFamily: AppFonts.displayMedium,
    fontSize: 15,
    lineHeight: 17,
    color: '#2a180b',
    paddingHorizontal: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(226,200,156,0.78)',
  },

  headerScrim: { position: 'absolute', top: 0, left: 0, right: 0, height: 118, pointerEvents: 'none' },
  header: { alignItems: 'center', paddingTop: 10, pointerEvents: 'none' },
  title: { fontFamily: AppFonts.displayItalic, fontSize: 34, color: '#3a2413', letterSpacing: 0.5 },
  subtitle: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#5e452a' },

  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingBottom: 26,
    pointerEvents: 'box-none',
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: 'rgba(46,28,15,0.9)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(230,194,122,0.6)',
  },
  backText: { fontFamily: AppFonts.bodyMedium, fontSize: 14, color: '#f4e6c4', letterSpacing: 0.3 },

  heroes: { gap: 12, paddingBottom: 40, width: '100%', maxWidth: 560, alignSelf: 'center' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    borderRadius: 16,
    backgroundColor: t.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  portrait: { width: 68, height: 68, borderRadius: 34 },
  cardBody: { flex: 1 },
  cardName: { fontFamily: AppFonts.display, fontSize: 24, color: t.text },
  cardEpithet: { fontFamily: AppFonts.bodyItalic, fontSize: 14, color: t.textMuted, marginTop: -2 },
  cardStatus: { fontFamily: AppFonts.bodyMedium, fontSize: 14, color: t.accent, marginTop: 4 },
});
