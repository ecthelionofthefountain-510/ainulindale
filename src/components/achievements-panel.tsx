/**
 * Deeds of Renown — Minas Tirith's achievements, revealed when you enter the
 * halls of the kings. Each deed is earned as your reading grows. Slides up like
 * the other regions' sheets so Gondor belongs to the same app.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { TOTAL_WORKS } from '@/data/works';
import { useReading } from '@/state/reading';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('minas-tirith');
const SHEET = regionSheetStyle(t, '#141c30');

interface Achievement {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  title: string;
  detail: string;
  unlocked: (readCount: number) => boolean;
}

const ACHIEVEMENTS: Achievement[] = [
  { icon: 'ring', title: 'There and Back Again', detail: 'Read your first work', unlocked: (n) => n >= 1 },
  { icon: 'bookshelf', title: 'A Well-Stocked Hobbit-hole', detail: 'Read five works', unlocked: (n) => n >= 5 },
  { icon: 'tree', title: 'The White Tree Blooms', detail: 'Read half the legendarium', unlocked: (n) => n >= Math.ceil(TOTAL_WORKS / 2) },
  { icon: 'crown', title: 'Master of the Lore', detail: 'Read every work', unlocked: (n) => n >= TOTAL_WORKS },
];

export function AchievementsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { readCount } = useReading();

  const earned = ACHIEVEMENTS.filter((a) => a.unlocked(readCount)).length;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the hall"
      style={SHEET}
      header={
        <SheetHeader
          theme={t}
          title="Deeds of Renown"
          tagline={<>{earned} of {ACHIEVEMENTS.length} earned</>}
          onClose={onClose}
          spacing={12}
        />
      }>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {ACHIEVEMENTS.map((a) => {
          const done = a.unlocked(readCount);
          return (
            <View key={a.title} style={[styles.card, done && { borderColor: t.accent }]}>
              <View style={[styles.iconWrap, { backgroundColor: done ? `${t.accent}22` : t.surfaceAlt }]}>
                <MaterialCommunityIcons
                  name={done ? a.icon : 'lock-outline'}
                  size={24}
                  color={done ? t.accent : t.textMuted}
                />
              </View>
              <View style={styles.cardBody}>
                <Text style={[styles.cardTitle, { color: done ? t.text : t.textMuted }]}>{a.title}</Text>
                <Text style={styles.cardDetail}>{a.detail}</Text>
              </View>
              {done ? <MaterialCommunityIcons name="check-decagram" size={20} color={t.accent} /> : null}
            </View>
          );
        })}
        <Text style={styles.footnote}>More honours are graven here as the app grows — stats, streaks and titles.</Text>
      </ScrollView>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingTop: 6, paddingBottom: 40, gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: t.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  iconWrap: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cardBody: { flex: 1 },
  cardTitle: { fontFamily: AppFonts.displayMedium, fontSize: 19 },
  cardDetail: { fontFamily: AppFonts.body, fontSize: 14, color: t.textMuted, marginTop: 1 },
  footnote: {
    fontFamily: AppFonts.bodyItalic,
    fontSize: 14,
    color: t.textMuted,
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
});
