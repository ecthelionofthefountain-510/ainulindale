/**
 * The round window: the day by the Shire's calendar, what befell on it, and the
 * sky as it stands outside. Look back or ahead a day at a time.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { BAG_END_RATIO, WindowView } from '@/components/window-view';
import { eventsOn, ourDate, shireDate, shireWeekday } from '@/data/shire-calendar';
import { lightAt, moonAt } from '@/data/sky';
import { shiftDay } from '@/state/reading-days';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('shire');
const SHEET = regionSheetStyle(t, '#f1e8d0');
const BAG_END = require('../../assets/scenes/bag-end.webp');

const SKY = { day: 'Daylight over the Shire', dusk: 'Twilight over the Shire', night: 'Night over the Shire' };

/** The next days after `from` with a story to them. */
function daysAhead(from: string, count: number) {
  const out: { key: string; away: number }[] = [];
  for (let away = 1; away < 366 && out.length < count; away++) {
    const key = shiftDay(from, away);
    if (eventsOn(key).length > 0) out.push({ key, away });
  }
  return out;
}

export function WindowPanel({ open, onClose, now, today }: { open: boolean; onClose: () => void; now: Date | null; today: string }) {
  // Days from today; back to today whenever the window is closed.
  const [offset, setOffset] = useState(0);
  const close = () => {
    onClose();
    setOffset(0);
  };

  return (
    <Sheet
      open={open}
      onClose={close}
      closeLabel="Step back from the window"
      style={SHEET}
      heightRatio={0.88}
      header={<SheetHeader theme={t} title="The Round Window" tagline="The day in the Shire" onClose={close} spacing={12} />}>
      {now ? <Day now={now} day={shiftDay(today, offset)} offset={offset} onMove={setOffset} /> : null}
    </Sheet>
  );
}

function Day({ now, day, offset, onMove }: { now: Date; day: string; offset: number; onMove: (offset: number) => void }) {
  const events = eventsOn(day);
  const light = lightAt(now);
  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.frame}>
        <View style={styles.painting}>
          <Image source={BAG_END} style={StyleSheet.absoluteFill} contentFit="fill" />
          <WindowView now={now} />
        </View>
      </View>
      <Text style={styles.sky}>{light === 'night' ? `${SKY.night} · ${moonAt(now).name}` : SKY[light]}</Text>

      <View style={styles.date}>
        <Turn icon="chevron-left" label="The day before" onPress={() => onMove(offset - 1)} />
        <View style={styles.dateWords}>
          <Text style={styles.weekday}>{shireWeekday(day)}</Text>
          <Text style={styles.shire}>{shireDate(day)}</Text>
          <Text style={styles.ours}>{ourDate(day)}</Text>
        </View>
        <Turn icon="chevron-right" label="The day after" onPress={() => onMove(offset + 1)} />
      </View>
      {offset !== 0 ? (
        <Pressable onPress={() => onMove(0)} hitSlop={8} style={styles.back} accessibilityRole="button">
          <Text style={styles.backText}>Back to today</Text>
        </Pressable>
      ) : null}

      {events.length > 0 ? (
        events.map((e) => (
          <View key={e.text} style={styles.event}>
            <Text style={styles.year}>{e.year}</Text>
            <Text style={styles.text}>{e.text}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.quiet}>Nothing is written of this day, which is just how a hobbit likes it.</Text>
      )}

      <Text style={styles.heading}>Days to come</Text>
      <View style={styles.ahead}>
        {daysAhead(day, 3).map(({ key, away }, i) => (
          <Pressable
            key={key}
            onPress={() => onMove(offset + away)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.row, i > 0 && styles.rowLine, pressed && { opacity: 0.6 }]}>
            <View style={styles.rowWords}>
              <Text style={styles.rowDate}>{shireDate(key)}</Text>
              <Text style={styles.rowText} numberOfLines={1}>
                {eventsOn(key)[0].text}
              </Text>
            </View>
            <Text style={styles.rowAway}>{away === 1 ? '1 day' : `${away} days`}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

function Turn({ icon, label, onPress }: { icon: 'chevron-left' | 'chevron-right'; label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.turn, pressed && { opacity: 0.6 }]}>
      <MaterialCommunityIcons name={icon} size={26} color={t.accent} />
    </Pressable>
  );
}

// The part of the painting shown, in its own pixels (768 x 1376).
const CROP = { x: 400, y: 285, w: 368, h: 400 };

const styles = StyleSheet.create({
  scroll: { paddingTop: 2, paddingBottom: 40, gap: 12, width: '100%', maxWidth: 460, alignSelf: 'center' },
  frame: {
    width: '78%',
    alignSelf: 'center',
    aspectRatio: CROP.w / CROP.h,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#8a6a3a',
  },
  painting: {
    position: 'absolute',
    left: `${(-CROP.x / CROP.w) * 100}%`,
    top: `${(-CROP.y / CROP.h) * 100}%`,
    width: `${(768 / CROP.w) * 100}%`,
    aspectRatio: BAG_END_RATIO,
  },
  sky: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#75602f', textAlign: 'center', marginTop: -4 },

  date: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateWords: { flex: 1, alignItems: 'center' },
  shire: { fontFamily: AppFonts.display, fontSize: 30, lineHeight: 35, color: t.text, textAlign: 'center' },
  weekday: { fontFamily: AppFonts.displayMedium, fontSize: 18, lineHeight: 22, color: t.accent },
  ours: { fontFamily: AppFonts.body, fontSize: 15, lineHeight: 20, color: '#75602f' },
  turn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: t.surfaceAlt,
  },
  back: { alignSelf: 'center', paddingVertical: 2 },
  backText: { fontFamily: AppFonts.bodyMedium, fontSize: 15, color: t.accent },

  event: {
    padding: 16,
    borderRadius: 14,
    gap: 4,
    backgroundColor: '#fbf5e4',
    borderWidth: 1,
    borderColor: t.border,
  },
  year: { fontFamily: AppFonts.displayMedium, fontSize: 17, color: t.accent },
  text: { fontFamily: AppFonts.body, fontSize: 18, lineHeight: 26, color: t.text },
  quiet: {
    fontFamily: AppFonts.bodyItalic,
    fontSize: 17,
    lineHeight: 24,
    color: t.text,
    textAlign: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  heading: { fontFamily: AppFonts.display, fontSize: 22, color: t.text, marginTop: 8, marginBottom: -4 },
  ahead: { borderRadius: 14, backgroundColor: t.surface, paddingHorizontal: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 58, paddingVertical: 8 },
  rowLine: { borderTopWidth: 1, borderTopColor: t.border },
  rowWords: { flex: 1 },
  rowDate: { fontFamily: AppFonts.displayMedium, fontSize: 18, color: t.text },
  rowText: { fontFamily: AppFonts.body, fontSize: 15, color: '#75602f' },
  rowAway: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#75602f' },
});
