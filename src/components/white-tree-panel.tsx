/**
 * The White Tree: your reading days. Each day in a row brings another spray of
 * flowers to the tree in the Court of the Fountain; miss a day and it stands
 * bare again, though the longest flowering is remembered.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Blossoms, MINAS_TIRITH_RATIO } from '@/components/blossoms';
import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { FULL_BLOOM } from '@/data/white-tree';
import { shiftDay, useReadingDays } from '@/state/reading-days';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('minas-tirith');
const BASE = '#141c30';
const SHEET = regionSheetStyle(t, BASE);
const MINAS_TIRITH = require('../../assets/scenes/minas-tirith.webp');
const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function words(streak: number, readToday: boolean): string {
  if (streak === 0) return 'The tree stands bare. Read today, and the first flowers will open.';
  if (!readToday) return 'Read today to keep the tree in flower.';
  if (streak >= FULL_BLOOM) return 'The White Tree stands in full flower.';
  const left = FULL_BLOOM - streak;
  return `${left} more ${left === 1 ? 'day' : 'days'} to full flower.`;
}

function weekdayOf(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  return WEEKDAYS[new Date(y, m - 1, d).getDay()];
}

export function WhiteTreePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { today, days, readToday, streak, longest, toggleToday } = useReadingDays();
  const week = [-6, -5, -4, -3, -2, -1, 0].map((n) => shiftDay(today, n));

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the White Tree"
      style={SHEET}
      heightRatio={0.88}
      header={
        <SheetHeader theme={t} title="The White Tree" tagline="It flowers while you read" onClose={onClose} spacing={12} />
      }>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.frame}>
          <View style={styles.painting}>
            <Image source={MINAS_TIRITH} style={StyleSheet.absoluteFill} contentFit="fill" />
            <Blossoms count={streak} />
          </View>
          <LinearGradient colors={['rgba(12,17,32,0)', 'rgba(12,17,32,0.92)']} style={styles.fade} />
          <View style={styles.count}>
            <Text style={styles.countNum}>{streak}</Text>
            <Text style={styles.countWord}>{streak === 1 ? 'day' : 'days'} in a row</Text>
          </View>
        </View>

        <Text style={styles.words}>{words(streak, readToday)}</Text>

        <Pressable
          onPress={toggleToday}
          accessibilityRole="button"
          accessibilityState={{ selected: readToday }}
          accessibilityLabel={readToday ? 'Read today. Tap to undo' : 'I have read today'}
          style={({ pressed }) => [styles.button, readToday && styles.buttonDone, pressed && { opacity: 0.75 }]}>
          <MaterialCommunityIcons
            name={readToday ? 'check' : 'book-open-page-variant'}
            size={20}
            color={readToday ? t.accent : '#1a2036'}
          />
          <Text style={[styles.buttonText, readToday && { color: t.accent }]}>
            {readToday ? 'Read today' : 'I have read today'}
          </Text>
          {readToday ? <Text style={styles.undo}>tap to undo</Text> : null}
        </Pressable>

        <View style={styles.week}>
          {week.map((day) => {
            const read = days.has(day);
            return (
              <View
                key={day}
                style={styles.day}
                accessible
                accessibilityLabel={`${day === today ? 'Today' : day}: ${read ? 'read' : 'not read'}`}>
                <View style={[styles.dayDot, read && styles.dayRead, day === today && styles.dayToday]}>
                  {read ? <MaterialCommunityIcons name="flower" size={18} color={t.accent} /> : null}
                </View>
                <Text style={[styles.dayName, day === today && { color: t.text }]}>{weekdayOf(day)}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.tallies}>
          <Tally value={longest} label="longest flowering" />
          <Tally value={days.size} label={days.size === 1 ? 'day read in all' : 'days read in all'} />
        </View>
      </ScrollView>
    </Sheet>
  );
}

function Tally({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.tally}>
      <Text style={styles.tallyNum}>{value}</Text>
      <Text style={styles.tallyLabel}>{label}</Text>
    </View>
  );
}

// The part of the painting the panel shows, in its own pixels (768 x 1376).
const CROP = { x: 40, y: 600, w: 400, h: 400 };

const styles = StyleSheet.create({
  scroll: { paddingTop: 6, paddingBottom: 40, gap: 14, width: '100%', maxWidth: 460, alignSelf: 'center' },
  frame: {
    width: '100%',
    aspectRatio: CROP.w / CROP.h,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  painting: {
    position: 'absolute',
    left: `${(-CROP.x / CROP.w) * 100}%`,
    top: `${(-CROP.y / CROP.h) * 100}%`,
    width: `${(768 / CROP.w) * 100}%`,
    aspectRatio: MINAS_TIRITH_RATIO,
  },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '34%' },
  count: { position: 'absolute', left: 18, bottom: 10, flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  countNum: { fontFamily: AppFonts.display, fontSize: 50, lineHeight: 54, color: t.text },
  countWord: { fontFamily: AppFonts.displayMedium, fontSize: 21, color: t.accent },

  words: { fontFamily: AppFonts.bodyItalic, fontSize: 16, lineHeight: 22, color: t.accentSoft, textAlign: 'center' },

  button: {
    minHeight: 52,
    borderRadius: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: t.accent,
    borderWidth: 1,
    borderColor: t.accent,
  },
  buttonDone: { backgroundColor: 'transparent' },
  buttonText: { fontFamily: AppFonts.displayMedium, fontSize: 20, color: '#1a2036' },
  undo: { fontFamily: AppFonts.bodyItalic, fontSize: 14, color: t.textMuted },

  week: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 },
  day: { alignItems: 'center', gap: 5 },
  dayDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.26)',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  dayRead: { backgroundColor: `${t.accent}22` },
  dayToday: { borderColor: t.accent },
  dayName: { fontFamily: AppFonts.bodyMedium, fontSize: 13, color: t.textMuted },

  tallies: { flexDirection: 'row', gap: 12 },
  tally: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: t.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  tallyNum: { fontFamily: AppFonts.display, fontSize: 28, lineHeight: 32, color: t.text },
  tallyLabel: { fontFamily: AppFonts.body, fontSize: 14, color: t.textMuted },
});
