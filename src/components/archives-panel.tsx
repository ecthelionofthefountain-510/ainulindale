/**
 * The Archives — kept in the Tower of Ecthelion, revealed when you look up from
 * the Court of the Fountain. Where the Deeds of Renown (the hall) celebrate
 * milestones, the Archives simply tally your reading: how far through the whole
 * legendarium you are, and how each part of it stands. Slides up like the other
 * regions' sheets so Gondor belongs to the same app.
 */
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { CATEGORIES, TOTAL_WORKS, WORKS } from '@/data/works';
import { useReading } from '@/state/reading';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('minas-tirith');
const SHEET = regionSheetStyle(t, '#141c30');

export function ArchivesPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { readCount, readIds } = useReading();
  // Bars grow from empty each time the sheet opens.
  const reveal = useSharedValue(0);

  useEffect(() => {
    reveal.value = withTiming(open ? 1 : 0, { duration: open ? 760 : 200, easing: Easing.out(Easing.cubic) });
  }, [open, reveal]);

  const overall = TOTAL_WORKS > 0 ? readCount / TOTAL_WORKS : 0;
  const perCategory = CATEGORIES.map((c) => {
    const works = WORKS.filter((w) => w.category === c.key);
    const read = works.filter((w) => readIds.has(w.id)).length;
    return { ...c, read, total: works.length };
  });
  const remaining = TOTAL_WORKS - readCount;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the archives"
      style={SHEET}
      header={
        <SheetHeader
          theme={t}
          title="The Archives"
          tagline={'Your reading, tallied'}
          onClose={onClose}
          spacing={12}
        />
      }>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={styles.heroCount}>
              <Text style={styles.heroNum}>{readCount}</Text>
              <Text style={styles.heroOf}>/ {TOTAL_WORKS}</Text>
            </View>
            <Text style={styles.heroPct}>{Math.round(overall * 100)}%</Text>
          </View>
          <Bar fraction={overall} reveal={reveal} tall />
          <Text style={styles.heroSub}>
            {remaining > 0
              ? `${remaining} ${remaining === 1 ? 'work' : 'works'} of the legendarium yet to read`
              : 'Every work read — Master of the Lore'}
          </Text>
        </View>

        {perCategory.map((c) => (
          <View key={c.key} style={styles.row}>
            <View style={styles.rowHead}>
              <Text style={styles.rowLabel}>{c.label}</Text>
              <Text style={styles.rowCount}>
                {c.read}<Text style={styles.rowTotal}> / {c.total}</Text>
              </Text>
            </View>
            <Bar fraction={c.total > 0 ? c.read / c.total : 0} reveal={reveal} />
          </View>
        ))}

        <Text style={styles.footnote}>Kept by the wardens of the Tower, and set down anew with each work you read.</Text>
      </ScrollView>
    </Sheet>
  );
}

/** A gold progress bar that grows to `fraction` (0..1) as `reveal` rises. */
function Bar({ fraction, reveal, tall }: { fraction: number; reveal: SharedValue<number>; tall?: boolean }) {
  const fill = useAnimatedStyle(() => {
    const f = Math.max(0, Math.min(1, reveal.value * fraction));
    return { width: `${f * 100}%` };
  });
  return (
    <View style={[styles.track, tall && styles.trackTall]}>
      <Animated.View style={[styles.fill, fill]}>
        <LinearGradient
          colors={[t.accentSoft, t.accent]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingTop: 6, paddingBottom: 40, gap: 14 },

  hero: {
    backgroundColor: t.surface,
    borderRadius: 18,
    padding: 18,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  heroTop: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 12 },
  heroCount: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  heroNum: { fontFamily: AppFonts.display, fontSize: 46, color: t.text, lineHeight: 48 },
  heroOf: { fontFamily: AppFonts.displayMedium, fontSize: 22, color: t.textMuted },
  heroPct: { fontFamily: AppFonts.display, fontSize: 30, color: t.accent },
  heroSub: { fontFamily: AppFonts.bodyItalic, fontSize: 13.5, color: t.textMuted, marginTop: 11 },

  row: {
    backgroundColor: t.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  rowHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 9 },
  rowLabel: { fontFamily: AppFonts.displayMedium, fontSize: 17, color: t.text, flex: 1, marginRight: 10 },
  rowCount: { fontFamily: AppFonts.bodyMedium, fontSize: 15, color: t.accent },
  rowTotal: { fontFamily: AppFonts.body, fontSize: 14, color: t.textMuted },

  track: { height: 8, borderRadius: 5, backgroundColor: 'rgba(0,0,0,0.32)', overflow: 'hidden' },
  trackTall: { height: 12, borderRadius: 6 },
  fill: { height: '100%', borderRadius: 6, overflow: 'hidden', backgroundColor: t.accent },

  footnote: {
    fontFamily: AppFonts.bodyItalic,
    fontSize: 13.5,
    color: t.textMuted,
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 20,
  },
});
