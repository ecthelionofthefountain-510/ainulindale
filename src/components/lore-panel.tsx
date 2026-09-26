/**
 * The Compendium — Rivendell's lore, revealed when you tap the great bookshelves.
 * Slides up over the hall as a moonlit sheet of "did you know" cards. Mirrors the
 * Shire's Bookshelf panel so the two regions feel like one app.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { LORE } from '@/data/lore';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('rivendell');
const SHEET = regionSheetStyle(t, '#12282d');

export function LorePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Close the compendium"
      style={SHEET}
      header={
        <SheetHeader
          theme={t}
          title="The Compendium"
          tagline={<>Lore of Arda · {LORE.length} entries</>}
          onClose={onClose}
        />
      }>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {LORE.map((entry) => (
          <View key={entry.id} style={styles.card}>
            <View style={styles.cardHead}>
              <MaterialCommunityIcons name="book-open-variant" size={16} color={t.accent} />
              <Text style={styles.cardKicker}>Did you know</Text>
            </View>
            <Text style={styles.cardTitle}>{entry.title}</Text>
            <Text style={styles.cardBody}>{entry.body}</Text>
          </View>
        ))}
      </ScrollView>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingTop: 8, paddingBottom: 40, gap: 12 },
  card: {
    backgroundColor: t.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  cardKicker: {
    fontFamily: AppFonts.bodyMedium,
    fontSize: 11,
    color: t.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  cardTitle: { fontFamily: AppFonts.displayMedium, fontSize: 20, color: t.text, marginBottom: 6 },
  cardBody: { fontFamily: AppFonts.body, fontSize: 15, color: t.text, lineHeight: 23, opacity: 0.92 },
});
