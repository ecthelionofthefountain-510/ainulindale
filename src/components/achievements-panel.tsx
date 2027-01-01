/**
 * Deeds of Renown — Minas Tirith's achievements, revealed when you enter the
 * halls of the kings. Deeds are earned by reading, in the
 * tales of the First Age, in the trials of Mordor and at the Doors of Durin. Slides up like
 * the other regions' sheets so Gondor belongs to the same app.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { CLIMB_FLOORS } from '@/data/trials';
import { RIVENDELL_MILE, ROAD_LENGTH } from '@/data/road';
import { TOTAL_WORKS } from '@/data/works';
import { FULL_BLOOM } from '@/data/white-tree';
import { HERO_IDS, HeroId, TALES } from '@/data/tales';
import { useJournal } from '@/state/journal';
import { useMoria } from '@/state/moria';
import { useReading } from '@/state/reading';
import { useReadingDays } from '@/state/reading-days';
import { useTales } from '@/state/tales';
import { FULL_FIRE, useTrials } from '@/state/trials';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('minas-tirith');
const SHEET = regionSheetStyle(t, '#141c30');

interface Deeds {
  readCount: number;
  /** Longest run of reading days. */
  longest: number;
  /** Longest run of true answers in the trials. */
  answers: number;
  /** Highest floor of the Dark Tower. */
  tower: number;
  /** Pages read in the chair, and so miles walked. */
  pages: number;
  finished: HeroId[];
  won: HeroId[];
  /** The Doors of Durin have opened to you. */
  spoken: boolean;
}

interface Achievement {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  title: string;
  detail: string;
  unlocked: (deeds: Deeds) => boolean;
}

const BATTLES = HERO_IDS.filter((id) => TALES[id].battle);
const includesAll = (have: HeroId[], need: HeroId[]) => need.every((id) => have.includes(id));

const ACHIEVEMENTS: Achievement[] = [
  { icon: 'ring', title: 'There and Back Again', detail: 'Read your first work', unlocked: ({ readCount }) => readCount >= 1 },
  { icon: 'bookshelf', title: 'A Well-Stocked Hobbit-hole', detail: 'Read five works', unlocked: ({ readCount }) => readCount >= 5 },
  { icon: 'book-multiple', title: 'Halfway Through the Ages', detail: 'Read half the legendarium', unlocked: ({ readCount }) => readCount >= Math.ceil(TOTAL_WORKS / 2) },
  { icon: 'crown', title: 'Master of the Lore', detail: 'Read every work', unlocked: ({ readCount }) => readCount >= TOTAL_WORKS },
  { icon: 'walk', title: 'The Last Homely House', detail: `Read ${RIVENDELL_MILE} pages, and reach Rivendell`, unlocked: ({ pages }) => pages >= RIVENDELL_MILE },
  { icon: 'image-filter-hdr', title: 'To the Cracks of Doom', detail: `Read ${ROAD_LENGTH.toLocaleString('en')} pages, and reach Mount Doom`, unlocked: ({ pages }) => pages >= ROAD_LENGTH },
  { icon: 'sprout', title: 'The Sapling on Mindolluin', detail: 'Read seven days in a row', unlocked: ({ longest }) => longest >= 7 },
  { icon: 'tree', title: 'The White Tree Blooms', detail: `Read ${FULL_BLOOM} days in a row`, unlocked: ({ longest }) => longest >= FULL_BLOOM },
  { icon: 'candle', title: 'A Light in Dark Places', detail: 'Answer ten trials right in a row', unlocked: ({ answers }) => answers >= 10 },
  { icon: 'fire-circle', title: 'The Undying Flame', detail: `Answer ${FULL_FIRE} trials right in a row`, unlocked: ({ answers }) => answers >= FULL_FIRE },
  { icon: 'eye', title: 'Under the Eye', detail: `Climb ${CLIMB_FLOORS / 2} floors of the Dark Tower`, unlocked: ({ tower }) => tower >= CLIMB_FLOORS / 2 },
  { icon: 'chess-rook', title: 'The Topmost Tower', detail: `Climb all ${CLIMB_FLOORS} floors of the Dark Tower`, unlocked: ({ tower }) => tower >= CLIMB_FLOORS },
  { icon: 'door-open', title: 'Elf-friend', detail: 'Open the Doors of Durin', unlocked: ({ spoken }) => spoken },
  { icon: 'star-four-points', title: 'Into the Elder Days', detail: 'Finish a tale of the First Age', unlocked: ({ finished }) => finished.length >= 1 },
  { icon: 'sword-cross', title: 'Day Shall Come Again', detail: 'Win a battle of the First Age', unlocked: ({ won }) => won.length >= 1 },
  { icon: 'fire', title: 'The Doom of the Noldor', detail: 'Finish the tales of Fëanor and Fingolfin', unlocked: ({ finished }) => includesAll(finished, ['feanor', 'fingolfin']) },
  { icon: 'flower', title: 'The Great Tales', detail: 'Finish Beren, Lúthien, Túrin and Tuor', unlocked: ({ finished }) => includesAll(finished, ['beren', 'luthien', 'turin', 'tuor']) },
  { icon: 'shield-star', title: 'Unconquered', detail: `Win all ${BATTLES.length} battles`, unlocked: ({ won }) => includesAll(won, BATTLES) },
  { icon: 'book-open-page-variant', title: 'Keeper of the Elder Days', detail: `Finish all ${HERO_IDS.length} tales`, unlocked: ({ finished }) => includesAll(finished, HERO_IDS) },
];

export function AchievementsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { readCount } = useReading();
  const { longest } = useReadingDays();
  const { finished, won } = useTales();
  const { longest: answers, tower } = useTrials();
  const { pages } = useJournal();
  const { spoken } = useMoria();
  const deeds: Deeds = { readCount, pages, longest, answers, tower, finished, won, spoken };

  const earned = ACHIEVEMENTS.filter((a) => a.unlocked(deeds)).length;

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
          const done = a.unlocked(deeds);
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
        <Text style={styles.footnote}>What is graven in this stone, no age of the world shall wear away.</Text>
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
