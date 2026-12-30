/**
 * The hearth, where the Red Book is kept: save a copy of all you have done here,
 * send it somewhere safe, or read one in again.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { HearthGlow } from '@/components/scene/hearth-glow';
import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { BAG_END_RATIO } from '@/components/window-view';
import { TOTAL_WORKS } from '@/data/works';
import { bookBefore, Contents, contentsOf, lastKept, markKept, putBack, RedBook, restoreBook, writeBook } from '@/state/red-book';
import { CAN_KEEP, canSend, download, pick, send } from '@/state/red-book-file';
import { dayOf, shiftDay } from '@/state/reading-days';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('shire');
const SHEET = regionSheetStyle(t, '#f1e8d0');
const BAG_END = require('../../assets/scenes/bag-end.webp');
const RED = '#8c2415';

function keptWords(day: string | null): string {
  if (!day) return 'No copy has been saved from here yet.';
  const today = dayOf(new Date());
  if (day >= today) return 'Last copy saved today.';
  if (day === shiftDay(today, -1)) return 'Last copy saved yesterday.';
  return `Last copy saved ${dated(day)}.`;
}

/** "30 December 2026" */
function dated(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** A change to all that is stored, made once the panel has closed. */
export type Rewrite = () => Promise<void>;

export function HearthPanel({
  open,
  onClose,
  onRewrite,
}: {
  open: boolean;
  onClose: () => void;
  onRewrite: (rewrite: Rewrite, message: string) => void;
}) {
  const [now, setNow] = useState<RedBook | null>(null);
  const [kept, setKept] = useState<string | null>(null);
  const [before, setBefore] = useState<RedBook | null>(null);
  /** A copy that has been opened, and waits for your word. */
  const [found, setFound] = useState<RedBook | null>(null);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    let here = true;
    setFound(null);
    setNote(null);
    Promise.all([writeBook(), lastKept(), bookBefore()])
      .then(([book, day, old]) => {
        if (!here) return;
        setNow(book);
        setKept(day);
        setBefore(old);
      })
      .catch(() => here && setNote('The Red Book could not be opened.'));
    return () => {
      here = false;
    };
  }, [open]);

  const save = async (how: 'download' | 'send') => {
    if (!now) return;
    try {
      if (how === 'download') download(now);
      else if (!(await send(now))) return;
      await markKept();
      setKept(dayOf(new Date()));
      setNote(how === 'download' ? 'Saved among your downloads. Keep it somewhere other than this phone, too.' : 'Sent on its way.');
    } catch {
      setNote('The copy could not be made. Please try again.');
    }
  };

  const read = () =>
    pick((opened) => {
      setNote('problem' in opened ? opened.problem : null);
      setFound('book' in opened ? opened.book : null);
    });

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the hearth"
      style={SHEET}
      heightRatio={0.88}
      header={<SheetHeader theme={t} title="The Red Book" tagline="All you have done here, kept by the fire" onClose={onClose} spacing={12} />}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.frame}>
          <View style={styles.painting}>
            <Image source={BAG_END} style={StyleSheet.absoluteFill} contentFit="fill" />
          </View>
          <HearthGlow left="2%" top="26%" size={170} />
        </View>

        {found && now ? (
          <View style={styles.found}>
            <Text style={styles.foundTitle}>Read this copy in?</Text>
            <Text style={styles.text}>{found.savedAt ? `It was saved ${dated(dayOf(new Date(found.savedAt)))}, and takes` : 'It takes'} the place of what is here now.</Text>
            <Compare here={contentsOf(now)} there={contentsOf(found)} />
            <Button
              label="Read it in"
              icon="book-open-page-variant"
              strong
              onPress={() => onRewrite(() => restoreBook(found), 'Your Red Book is open where you left it')}
            />
            <Button label="Leave things as they are" onPress={() => setFound(null)} />
          </View>
        ) : (
          <>
            {now ? <Written contents={contentsOf(now)} /> : null}
            {CAN_KEEP ? (
              <>
                <Text style={styles.text}>
                  This is written only on the device you hold. Save a copy, and you can read it in again on another one.
                </Text>
                {/* Above the buttons, so that the answer to a tap is never below the fold. */}
                <Text style={note ? styles.note : styles.kept} accessibilityLiveRegion="polite">
                  {note ?? keptWords(kept)}
                </Text>
                <Button label="Save a copy" icon="content-save-outline" strong onPress={() => save('download')} />
                {canSend() ? <Button label="Send a copy" icon="send-outline" onPress={() => save('send')} /> : null}
                <Button label="Read a copy in" icon="book-arrow-down-outline" onPress={read} />
              </>
            ) : (
              <Text style={styles.text}>Copies can be saved and read in where Arda runs in a browser.</Text>
            )}
          </>
        )}

        {before && !found ? (
          <View style={styles.before}>
            <Text style={styles.beforeText}>You have read a copy in here. What it replaced is still kept.</Text>
            <Pressable
              onPress={() => onRewrite(() => putBack(before), 'What was here before is back')}
              accessibilityRole="button"
              style={({ pressed }) => [styles.link, pressed && { opacity: 0.6 }]}>
              <Text style={styles.linkText}>Put it back</Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
    </Sheet>
  );
}

const LINES: { key: keyof Contents; one: string; many: string }[] = [
  { key: 'works', one: 'work read', many: `works read, of ${TOTAL_WORKS}` },
  { key: 'pages', one: 'page in the chair', many: 'pages in the chair' },
  { key: 'days', one: 'reading day', many: 'reading days' },
  { key: 'tales', one: 'tale of the First Age', many: 'tales of the First Age' },
  { key: 'answers', one: 'true answer in Mordor', many: 'true answers in Mordor' },
];

const num = (n: number) => n.toLocaleString('en-GB');

function Written({ contents }: { contents: Contents }) {
  return (
    <View style={styles.page}>
      {LINES.map(({ key, one, many }) => (
        <View key={key} style={styles.line}>
          <Text style={styles.lineNum}>{num(contents[key])}</Text>
          <Text style={styles.lineText}>{contents[key] === 1 ? one : many}</Text>
        </View>
      ))}
    </View>
  );
}

function Compare({ here, there }: { here: Contents; there: Contents }) {
  return (
    <View style={styles.page}>
      <View style={styles.line}>
        <Text style={[styles.lineText, styles.head]} />
        <Text style={[styles.col, styles.head]}>Here now</Text>
        <Text style={[styles.col, styles.head]}>The copy</Text>
      </View>
      {LINES.map(({ key, many }) => (
        <View key={key} style={styles.line}>
          <Text style={styles.lineText}>{many.split(',')[0]}</Text>
          <Text style={styles.col}>{num(here[key])}</Text>
          <Text style={[styles.col, { color: RED }]}>{num(there[key])}</Text>
        </View>
      ))}
    </View>
  );
}

function Button({
  label,
  icon,
  strong = false,
  onPress,
}: {
  label: string;
  icon?: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  strong?: boolean;
  onPress: () => void;
}) {
  const color = strong ? '#fff6e2' : t.text;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, strong && styles.buttonStrong, pressed && { opacity: 0.75 }]}>
      {icon ? <MaterialCommunityIcons name={icon} size={20} color={color} /> : null}
      <Text style={[styles.buttonText, { color }]}>{label}</Text>
    </Pressable>
  );
}

// The part of the painting shown, in its own pixels (768 x 1376).
const CROP = { x: 0, y: 735, w: 400, h: 330 };

const styles = StyleSheet.create({
  scroll: { paddingTop: 2, paddingBottom: 40, gap: 12, width: '100%', maxWidth: 460, alignSelf: 'center' },
  frame: {
    width: '100%',
    aspectRatio: 1.75,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#8a6a3a',
  },
  painting: {
    position: 'absolute',
    left: `${(-CROP.x / CROP.w) * 100}%`,
    top: `${(-CROP.y / (CROP.w / 1.75)) * 100}%`,
    width: `${(768 / CROP.w) * 100}%`,
    aspectRatio: BAG_END_RATIO,
  },

  page: { backgroundColor: '#fbf5e4', borderRadius: 14, borderWidth: 1, borderColor: t.border, paddingHorizontal: 16, paddingVertical: 10 },
  line: { flexDirection: 'row', alignItems: 'baseline', gap: 10, minHeight: 32 },
  lineNum: { minWidth: 48, textAlign: 'right', fontFamily: AppFonts.display, fontSize: 23, lineHeight: 30, color: RED },
  lineText: { flex: 1, fontFamily: AppFonts.body, fontSize: 17, lineHeight: 24, color: t.text },
  col: { width: 74, textAlign: 'right', fontFamily: AppFonts.displayMedium, fontSize: 19, lineHeight: 24, color: t.text },
  head: { fontFamily: AppFonts.bodyItalic, fontSize: 14, color: '#75602f' },

  text: { fontFamily: AppFonts.body, fontSize: 16, lineHeight: 23, color: t.text },
  kept: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#75602f', textAlign: 'center' },
  note: { fontFamily: AppFonts.bodyMedium, fontSize: 16, lineHeight: 22, color: RED, textAlign: 'center' },

  button: {
    minHeight: 50,
    borderRadius: 25,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#b59a5e',
  },
  buttonStrong: { backgroundColor: RED, borderColor: RED },
  buttonText: { fontFamily: AppFonts.displayMedium, fontSize: 20 },

  found: { gap: 12 },
  foundTitle: { fontFamily: AppFonts.display, fontSize: 24, color: t.text },

  before: { marginTop: 6, paddingTop: 14, borderTopWidth: 1, borderTopColor: t.border, alignItems: 'center', gap: 2 },
  beforeText: { fontFamily: AppFonts.body, fontSize: 15, lineHeight: 21, color: '#75602f', textAlign: 'center' },
  link: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16 },
  linkText: { fontFamily: AppFonts.displayMedium, fontSize: 19, color: t.accent },
});
