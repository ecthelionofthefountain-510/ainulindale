/**
 * The reading chair: the book you are in the middle of, and the road it carries
 * you along. Every page read is a mile from Bag End toward Mount Doom.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { RoadMap } from '@/components/road-map';
import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { ROAD_LENGTH, whereabouts } from '@/data/road';
import { CATEGORIES, WORKS } from '@/data/works';
import { useJournal } from '@/state/journal';
import { useReading } from '@/state/reading';
import { useReadingDays } from '@/state/reading-days';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('shire');
const SHEET = regionSheetStyle(t, '#f3e9cf');
const STRIDES = [1, 10, 25];

const miles = (n: number) => `${n.toLocaleString('en')} ${n === 1 ? 'mile' : 'miles'}`;

export function ChairPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { current, pages } = useJournal();
  const [choosing, setChoosing] = useState(false);
  const close = () => {
    setChoosing(false);
    onClose();
  };

  return (
    <Sheet
      open={open}
      onClose={close}
      closeLabel="Leave the reading chair"
      style={SHEET}
      heightRatio={0.88}
      header={
        <SheetHeader
          theme={t}
          title="The Reading Chair"
          tagline="Every page is a mile along the road"
          onClose={close}
          spacing={12}
        />
      }>
      <ScrollView
        key={choosing ? 'choose' : 'chair'}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {choosing ? (
          <Chooser onDone={() => setChoosing(false)} />
        ) : (
          <>
            {current ? (
              <Book key={current} id={current} onChange={() => setChoosing(true)} />
            ) : (
              <View style={styles.card}>
                <Text style={styles.empty}>The chair is empty, and the lamp is lit.</Text>
                <Pressable
                  onPress={() => setChoosing(true)}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.primary, pressed && styles.pressed]}>
                  <MaterialCommunityIcons name="book-open-page-variant" size={19} color="#fbf5e2" />
                  <Text style={styles.primaryText}>Choose a book</Text>
                </Pressable>
              </View>
            )}
            <Road pages={pages} />
          </>
        )}
      </ScrollView>
    </Sheet>
  );
}

function Book({ id, onChange }: { id: string; onChange: () => void }) {
  const { bookmarks, setPage, setTotal, finish } = useJournal();
  const { markRead } = useReading();
  const { markToday } = useReadingDays();
  const work = WORKS.find((w) => w.id === id);
  const { page, total } = bookmarks[id];
  const atEnd = total !== null && page >= total;
  // Finishing walks every page that is left, so short of the end it asks again.
  const [sure, setSure] = useState(false);

  // Pages turned are a day read: the White Tree hears of it too.
  const turnTo = (to: number) => {
    if (Math.min(to, total ?? to) > page) markToday();
    setPage(to);
    setSure(false);
  };

  return (
    <View style={styles.card}>
      <View style={styles.bookHead}>
        <View style={{ flex: 1 }}>
          <Text style={styles.overline}>Now reading</Text>
          <Text style={styles.bookTitle}>{work?.title}</Text>
        </View>
        <Pressable onPress={onChange} accessibilityRole="button" hitSlop={8} style={styles.change}>
          <Text style={styles.changeText}>Change</Text>
        </Pressable>
      </View>

      <View style={styles.pageRow}>
        <Text style={styles.pageWord}>Page</Text>
        <NumberField value={page} label="The page you are on" onCommit={(n) => n !== null && turnTo(n)} />
        <Text style={styles.pageWord}>of</Text>
        <NumberField value={total} label="Pages in your copy" onCommit={setTotal} />
      </View>

      {total ? (
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${Math.round((page / total) * 100)}%` }]} />
        </View>
      ) : (
        <Text style={styles.hint}>Tell the chair how many pages your copy has.</Text>
      )}

      <View style={styles.strides}>
        {STRIDES.map((n) => (
          <Pressable
            key={n}
            onPress={() => turnTo(page + n)}
            disabled={atEnd}
            accessibilityRole="button"
            accessibilityLabel={`Read ${n} more ${n === 1 ? 'page' : 'pages'}`}
            style={({ pressed }) => [styles.stride, pressed && styles.pressed, atEnd && { opacity: 0.4 }]}>
            <Text style={styles.strideText}>+{n}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={() => {
          if (!atEnd && !sure) {
            setSure(true);
            return;
          }
          if (!atEnd) markToday();
          markRead(id);
          finish();
        }}
        accessibilityRole="button"
        style={({ pressed }) => [atEnd ? styles.primary : styles.quiet, pressed && styles.pressed]}>
        <MaterialCommunityIcons name="check" size={18} color={atEnd ? '#fbf5e2' : t.accent} />
        <Text style={atEnd ? styles.primaryText : styles.quietText}>
          {sure && !atEnd ? 'Finished to the last page? Tap again' : 'I have finished it'}
        </Text>
      </Pressable>
    </View>
  );
}

/** A number you can write over; it takes effect when you leave the field. */
function NumberField({
  value,
  label,
  onCommit,
}: {
  value: number | null;
  label: string;
  onCommit: (n: number | null) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    onCommit(draft === '' ? null : Number(draft));
    setDraft(null);
  };
  return (
    <TextInput
      value={draft ?? (value === null ? '' : String(value))}
      onChangeText={(text) => setDraft(text.replace(/\D/g, '').slice(0, 4))}
      onBlur={commit}
      onSubmitEditing={commit}
      placeholder="?"
      placeholderTextColor={t.textMuted}
      inputMode="numeric"
      returnKeyType="done"
      selectTextOnFocus
      accessibilityLabel={label}
      style={styles.field}
    />
  );
}

function Road({ pages }: { pages: number }) {
  const { mile, journey, last, next } = whereabouts(pages);
  return (
    <View style={styles.road}>
      <View style={styles.roadHead}>
        <Text style={styles.roadTitle}>
          {next ? (mile === 0 ? 'At your own front door' : mile === last.mile ? `At ${last.name}` : `Past ${last.name}`) : 'You stand at Mount Doom'}
        </Text>
        {journey > 1 ? <Text style={styles.roadJourney}>Journey {journey}</Text> : null}
      </View>
      <Text style={styles.roadText}>
        {next
          ? `${miles(mile)} walked · ${miles(next.mile - mile)} to ${next.name}`
          : `All ${miles(ROAD_LENGTH)} walked. The next page sets out from Bag End again.`}
      </Text>
      <RoadMap mile={mile} />
      <Text style={styles.footnote}>{pages.toLocaleString('en')} {pages === 1 ? 'page' : 'pages'} read in this chair</Text>
    </View>
  );
}

function Chooser({ onDone }: { onDone: () => void }) {
  const { current, bookmarks, begin } = useJournal();
  const { isRead } = useReading();
  return (
    <View>
      <Pressable onPress={onDone} accessibilityRole="button" hitSlop={8} style={styles.back}>
        <MaterialCommunityIcons name="chevron-left" size={20} color={t.accent} />
        <Text style={styles.changeText}>Back to the chair</Text>
      </Pressable>
      {CATEGORIES.map((c) => (
        <View key={c.key} style={styles.shelf}>
          <Text style={styles.shelfName}>{c.label}</Text>
          {WORKS.filter((w) => w.category === c.key).map((w) => {
            const mark = bookmarks[w.id];
            const begun = mark && !mark.finished && mark.page > 0;
            const note = w.id === current ? 'in the chair' : begun ? `page ${mark.page}` : isRead(w.id) ? 'read' : '';
            return (
              <Pressable
                key={w.id}
                onPress={() => {
                  if (w.id !== current) begin(w.id);
                  onDone();
                }}
                accessibilityRole="button"
                accessibilityLabel={note ? `${w.title}, ${note}` : w.title}
                style={({ pressed }) => [styles.work, pressed && styles.pressed]}>
                <Text style={styles.workTitle}>{w.title}</Text>
                <Text style={styles.workNote}>{note}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingTop: 4, paddingBottom: 40, gap: 18, width: '100%', maxWidth: 460, alignSelf: 'center' },
  pressed: { opacity: 0.7 },

  card: {
    backgroundColor: '#fbf5e2',
    borderRadius: 16,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: t.border,
  },
  empty: { fontFamily: AppFonts.bodyItalic, fontSize: 17, color: t.text, textAlign: 'center' },
  bookHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  overline: { fontFamily: AppFonts.bodyItalic, fontSize: 14, color: '#75602f' },
  bookTitle: { fontFamily: AppFonts.display, fontSize: 25, lineHeight: 28, color: t.text },
  change: { paddingVertical: 4 },
  changeText: { fontFamily: AppFonts.bodyMedium, fontSize: 15, color: t.accent },

  pageRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pageWord: { fontFamily: AppFonts.body, fontSize: 17, color: t.text },
  field: {
    width: 76,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: t.border,
    backgroundColor: '#fffdf4',
    textAlign: 'center',
    fontFamily: AppFonts.displayMedium,
    fontSize: 22,
    color: t.text,
  },
  hint: { fontFamily: AppFonts.bodyItalic, fontSize: 14.5, color: '#75602f' },
  track: { height: 8, borderRadius: 4, backgroundColor: t.surfaceAlt, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4, backgroundColor: t.accent },

  strides: { flexDirection: 'row', gap: 10 },
  stride: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: t.surface,
    borderWidth: 1,
    borderColor: t.border,
  },
  strideText: { fontFamily: AppFonts.displayMedium, fontSize: 20, color: t.text },

  primary: {
    minHeight: 48,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: t.accent,
  },
  primaryText: { fontFamily: AppFonts.displayMedium, fontSize: 19, color: '#fbf5e2' },
  quiet: { minHeight: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  quietText: { fontFamily: AppFonts.bodyMedium, fontSize: 16, color: t.accent },

  road: { gap: 8 },
  roadHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 },
  roadTitle: { flex: 1, fontFamily: AppFonts.display, fontSize: 24, color: t.text },
  roadJourney: { fontFamily: AppFonts.displayMedium, fontSize: 17, color: t.accent },
  roadText: { fontFamily: AppFonts.body, fontSize: 15.5, lineHeight: 21, color: '#75602f', marginBottom: 4 },
  footnote: { fontFamily: AppFonts.bodyItalic, fontSize: 14, color: '#75602f', textAlign: 'center', marginTop: 4 },

  back: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, marginLeft: -5 },
  shelf: { marginTop: 14 },
  shelfName: { fontFamily: AppFonts.display, fontSize: 21, color: t.text, marginBottom: 2 },
  work: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  workTitle: { flex: 1, fontFamily: AppFonts.body, fontSize: 17, color: t.text },
  workNote: { fontFamily: AppFonts.bodyItalic, fontSize: 14, color: t.accent },
});
