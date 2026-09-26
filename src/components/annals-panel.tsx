/**
 * The Annals of Arda — Rivendell's timeline, revealed when you tap the great
 * stained window (which Elrond has watched the Ages through). Slides up like the
 * Compendium, but instead of cards it draws a glowing vertical rail: era markers
 * and event nodes threaded down through the Ages of the World. The lineages of
 * the Houses live apart, on the reading desk — see the LineagePanel.
 */
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { ANNALS } from '@/data/annals';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('rivendell');
const SHEET = regionSheetStyle(t, '#12282d');
const EVENT_COUNT = ANNALS.reduce((n, era) => n + era.events.length, 0);

export function AnnalsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Close the annals"
      heightRatio={0.86}
      style={SHEET}
      header={
        <SheetHeader
          theme={t}
          title="Annals of Arda"
          tagline={<>The Ages of the World · {EVENT_COUNT} entries</>}
          onClose={onClose}
        />
      }>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {ANNALS.map((era, ei) => (
          <View key={era.id}>
            <View style={styles.row}>
              <View style={styles.rail}>
                {ei > 0 ? <View style={styles.railLineTop} /> : null}
                <View style={styles.railLineBottom} />
                <View style={styles.eraNode} />
              </View>
              <View style={styles.eraHead}>
                <Text style={styles.eraName}>{era.name}</Text>
                <Text style={styles.eraSpan}>{era.span}</Text>
                <Text style={styles.eraNote}>{era.note}</Text>
              </View>
            </View>

            {era.events.map((ev, evi) => {
              const last = ei === ANNALS.length - 1 && evi === era.events.length - 1;
              return (
                <View key={`${era.id}-${evi}`} style={styles.row}>
                  <View style={styles.rail}>
                    <View style={styles.railLineTop} />
                    {last ? null : <View style={styles.railLineBottom} />}
                    <View style={styles.node} />
                  </View>
                  <View style={styles.event}>
                    <View style={styles.yearChip}>
                      <Text style={styles.yearText}>{ev.year}</Text>
                    </View>
                    <Text style={styles.eventTitle}>{ev.title}</Text>
                    <Text style={styles.eventBody}>{ev.body}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </Sheet>
  );
}

const RAIL_W = 34;
const RAIL_CENTER = 16; // where the line/nodes sit within the gutter
const NODE_TOP = 7; // vertical offset so nodes line up with the year/era heading

const styles = StyleSheet.create({

  scroll: { paddingTop: 12, paddingBottom: 48 },

  row: { flexDirection: 'row' },
  rail: { width: RAIL_W },
  railLineTop: {
    position: 'absolute',
    left: RAIL_CENTER - 1,
    top: 0,
    height: NODE_TOP,
    width: 2,
    backgroundColor: t.border,
  },
  railLineBottom: {
    position: 'absolute',
    left: RAIL_CENTER - 1,
    top: NODE_TOP,
    bottom: 0,
    width: 2,
    backgroundColor: t.border,
  },
  node: {
    position: 'absolute',
    left: RAIL_CENTER - 5,
    top: NODE_TOP - 4,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: t.accent,
    borderWidth: 2,
    borderColor: '#12282d',
    shadowColor: t.glow,
    shadowOpacity: 0.9,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
  },
  eraNode: {
    position: 'absolute',
    left: RAIL_CENTER - 7,
    top: NODE_TOP - 6,
    width: 14,
    height: 14,
    borderRadius: 3,
    backgroundColor: t.accentSoft,
    borderWidth: 2,
    borderColor: '#12282d',
    transform: [{ rotate: '45deg' }],
    shadowColor: t.glow,
    shadowOpacity: 0.9,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 0 },
  },

  eraHead: { flex: 1, paddingTop: 0, paddingBottom: 14 },
  eraName: { fontFamily: AppFonts.display, fontSize: 23, color: t.accent, marginTop: -4 },
  eraSpan: {
    fontFamily: AppFonts.bodyMedium,
    fontSize: 11,
    color: t.accentSoft,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginTop: 1,
  },
  eraNote: { fontFamily: AppFonts.bodyItalic, fontSize: 13.5, color: t.textMuted, marginTop: 4 },

  event: { flex: 1, paddingBottom: 18 },
  yearChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
    backgroundColor: t.surface,
    marginBottom: 5,
  },
  yearText: { fontFamily: AppFonts.bodyMedium, fontSize: 11, color: t.accent, letterSpacing: 0.6 },
  eventTitle: { fontFamily: AppFonts.displayMedium, fontSize: 19, color: t.text, marginBottom: 3 },
  eventBody: { fontFamily: AppFonts.body, fontSize: 14.5, color: t.text, lineHeight: 22, opacity: 0.9 },
});
