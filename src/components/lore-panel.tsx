/**
 * The great shelves of Rivendell: a row of books on dark wood. Take one down and
 * it lies open below, or let the house choose something for you.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { LORE, LORE_COUNT, LoreBook } from '@/data/lore';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('rivendell');
const SHEET = regionSheetStyle(t, '#12282d');
const GOLD = '#d9bd7a';

/** The tallest book, and how far one slides out when it is taken down. */
const TALLEST = 138;
const LIFT = 14;

export function LorePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [at, setAt] = useState(0);
  /** An entry the house has picked out for you. */
  const [chosen, setChosen] = useState<string | null>(null);
  const book = LORE[at];

  const page = useRef<ScrollView>(null);
  const places = useRef<Record<string, number>>({});

  const take = (index: number) => {
    setAt(index);
    setChosen(null);
    page.current?.scrollTo({ y: 0, animated: false });
  };

  const choose = () => {
    const all = LORE.flatMap((b, index) => b.entries.map((e) => ({ index, id: e.id }))).filter((e) => e.id !== chosen);
    const pick = all[Math.floor(Math.random() * all.length)];
    setAt(pick.index);
    setChosen(pick.id);
  };

  // The entry may be in a book that is only now being laid open, so find its place first.
  useEffect(() => {
    if (!chosen) return;
    const timer = setTimeout(() => page.current?.scrollTo({ y: Math.max(0, (places.current[chosen] ?? 0) - 12), animated: true }), 60);
    return () => clearTimeout(timer);
  }, [chosen]);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the shelves"
      heightRatio={0.88}
      style={SHEET}
      header={
        <SheetHeader
          theme={t}
          title="The Great Shelves"
          tagline={`${LORE.length} books, ${LORE_COUNT} things worth knowing`}
          onClose={onClose}
          spacing={10}
        />
      }>
      <View style={styles.case}>
        <LinearGradient colors={['#050d0f', '#0c1b1e', '#142a2c']} style={StyleSheet.absoluteFill} />
        <View style={styles.row} accessibilityRole="tablist">
          {LORE.map((b, i) => (
            <Spine key={b.id} book={b} out={i === at} onPress={() => take(i)} />
          ))}
        </View>
        <LinearGradient colors={['#6b4a2b', '#3f2a18', '#24170d']} style={styles.board} />
      </View>

      <ScrollView ref={page} style={styles.pageScroll} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.page}>
          <View style={[styles.ribbon, { backgroundColor: book.color }]} />
          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.subtitle}>{book.subtitle}</Text>
          {book.entries.map((entry) => (
            <View
              key={entry.id}
              onLayout={(e) => {
                places.current[entry.id] = e.nativeEvent.layout.y;
              }}
              style={[styles.entry, entry.id === chosen && styles.entryChosen]}>
              <Text style={styles.entryTitle}>{entry.title}</Text>
              <Text style={styles.entryBody}>{entry.body}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.foot}>
        <Pressable
          onPress={choose}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.75 }]}>
          <MaterialCommunityIcons name="auto-fix" size={18} color="#12282d" />
          <Text style={styles.buttonText}>Choose something for me</Text>
        </Pressable>
      </View>
    </Sheet>
  );
}

function Spine({ book, out, onPress }: { book: LoreBook; out: boolean; onPress: () => void }) {
  const lift = useSharedValue(out ? 1 : 0);
  useEffect(() => {
    lift.value = withTiming(out ? 1 : 0, { duration: 240 });
  }, [out, lift]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: -LIFT * lift.value }] }));
  const height = TALLEST * book.tall;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityLabel={book.title}
      accessibilityState={{ selected: out }}
      aria-selected={out}
      style={[styles.slot, { flexGrow: book.thick, flexShrink: book.thick }]}>
      <Animated.View style={[styles.spine, { height, backgroundColor: book.color }, out && styles.spineOut, style]}>
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'rgba(255,240,210,0.16)', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.55)']}
          locations={[0, 0.3, 0.6, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.band, { top: 9 }]} />
        <View style={[styles.band, { top: 13 }]} />
        <View style={[styles.band, { bottom: 9 }]} />
        <View style={[styles.band, { bottom: 13 }]} />
        <Text numberOfLines={1} style={[styles.spineText, { minWidth: height, maxWidth: height }, out && { color: '#fff3d2' }]}>
          {book.spine}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  case: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    height: TALLEST + LIFT + 22,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#4a3420',
  },
  row: { flex: 1, flexDirection: 'row', alignItems: 'flex-end', gap: 2, paddingHorizontal: 8 },
  board: { height: 11 },
  slot: { flexBasis: 0, height: '100%', justifyContent: 'flex-end' },
  spine: { borderTopLeftRadius: 3, borderTopRightRadius: 3, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  spineOut: { boxShadow: '0 0 16px rgba(224,201,135,0.55)' },
  band: { position: 'absolute', left: 0, right: 0, height: 1.5, backgroundColor: GOLD, opacity: 0.75 },
  spineText: {
    fontFamily: AppFonts.displayMedium,
    fontSize: 17,
    lineHeight: 22,
    color: GOLD,
    textAlign: 'center',
    transform: [{ rotate: '-90deg' }],
  },

  pageScroll: { flex: 1, marginTop: 12 },
  scroll: { paddingBottom: 16, width: '100%', maxWidth: 560, alignSelf: 'center' },
  page: { backgroundColor: '#f1e6cb', borderRadius: 8, paddingHorizontal: 18, paddingTop: 18, paddingBottom: 10, overflow: 'hidden' },
  ribbon: { position: 'absolute', top: 0, right: 22, width: 14, height: 42, borderBottomLeftRadius: 7, borderBottomRightRadius: 7 },
  title: { fontFamily: AppFonts.display, fontSize: 26, lineHeight: 30, color: '#33261a', paddingRight: 40 },
  subtitle: { fontFamily: AppFonts.bodyItalic, fontSize: 16, color: '#735b37', marginBottom: 8 },
  entry: { paddingVertical: 13, borderTopWidth: 1, borderTopColor: '#d6c296' },
  entryChosen: { backgroundColor: '#e6d3a0', marginHorizontal: -18, paddingHorizontal: 18 },
  entryTitle: { fontFamily: AppFonts.display, fontSize: 20, lineHeight: 25, color: '#7a2c1c', marginBottom: 3 },
  entryBody: { fontFamily: AppFonts.body, fontSize: 17, lineHeight: 25, color: '#33261a' },

  foot: { paddingVertical: 12, alignItems: 'center' },
  button: {
    minHeight: 48,
    borderRadius: 24,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: t.accent,
  },
  buttonText: { fontFamily: AppFonts.displayMedium, fontSize: 19, color: '#12282d' },
});
