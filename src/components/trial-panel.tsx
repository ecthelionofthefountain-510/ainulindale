/**
 * The Trial — Mordor's quiz, revealed when you pass the great gate. Choose how
 * deep to go, then one question at a time; the fire marks the true answer, and a line of
 * lore goes with it. Slides up like the Shire's Bookshelf
 * and Rivendell's Compendium, so every region shares one shape. Real state: score
 * and progress, with a judgement at the end.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { dealTrials, ROUND_LENGTH, TIERS, Trial, TrialTier } from '@/data/trials';
import { useTrials } from '@/state/trials';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('mordor');
const SHEET = regionSheetStyle(t, '#200d09');

const RIGHT = '#4a7a3a';
const RIGHT_BORDER = '#6fa03c';
const WRONG = '#7a2a22';
const WRONG_BORDER = '#a3402f';

function judgement(score: number, total: number): string {
  const pct = score / total;
  if (pct === 1) return 'The fire finds no fault in you.';
  if (pct >= 0.6) return 'You pass through the gate — for now.';
  if (pct > 0) return 'The shadows are not yet done with you.';
  return 'You are cast back into the dark.';
}

export function TrialPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  // No tier chosen yet = the descent (the list of tiers) is showing.
  const [tier, setTier] = useState<TrialTier | null>(null);
  const [deck, setDeck] = useState<Trial[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const { streak, best, recordAnswer, recordRound } = useTrials();
  const question = useRef<ScrollView>(null);

  // A fresh deal each time: questions and their answers in a new order.
  const begin = (chosen: TrialTier) => {
    setTier(chosen);
    setDeck(dealTrials(chosen));
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  useEffect(() => {
    if (open) setTier(null);
  }, [open]);

  const trial = deck[index];
  const answered = selected !== null;
  const isLast = index === deck.length - 1;

  const choose = (i: number) => {
    if (answered) return;
    const right = i === trial.answer;
    setSelected(i);
    recordAnswer(right);
    if (right) setScore((s) => s + 1);
  };

  const next = () => {
    if (isLast) {
      if (tier) recordRound(tier.id, score);
      setDone(true);
    } else {
      setIndex((n) => n + 1);
      setSelected(null);
    }
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the trial"
      dim={0.55}
      style={SHEET}
      header={
        <SheetHeader
          theme={t}
          title="The Trial"
          tagline={
            tier ? (
              <>
                {tier.name} · {done ? 'Judged' : `Question ${index + 1} of ${deck.length}`} · {score} kept
              </>
            ) : (
              'Choose how deep you dare to go'
            )
          }
          onClose={onClose}
          accent={t.accentSoft}
          spacing={18}
        />
      }>
      {!tier ? (
        <ScrollView contentContainerStyle={styles.tiers} showsVerticalScrollIndicator={false}>
          {TIERS.map((it) => {
            const total = Math.min(it.trials.length, ROUND_LENGTH);
            const kept = best[it.id];
            return (
              <Pressable
                key={it.id}
                onPress={() => begin(it)}
                style={styles.tier}
                accessibilityRole="button"
                accessibilityLabel={`${it.name}, ${it.level}, ${kept === undefined ? 'not yet faced' : `best ${kept} of ${total}`}`}>
                <View style={styles.tierText}>
                  <Text style={styles.tierName}>{it.name}</Text>
                  <Text style={styles.tierLevel}>
                    {it.level} · {total} questions
                  </Text>
                </View>
                {kept === total ? <MaterialCommunityIcons name="fire" size={20} color={t.accentSoft} /> : null}
                <View style={styles.tierBest}>
                  <Text style={[styles.tierScore, kept === undefined && { color: t.textMuted }]}>
                    {kept === undefined ? '–' : `${kept} / ${total}`}
                  </Text>
                  <Text style={styles.tierBestWord}>{kept === undefined ? 'not faced' : 'your best'}</Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={22} color={t.accentSoft} />
              </Pressable>
            );
          })}
        </ScrollView>
      ) : done ? (
        <View style={styles.result}>
          <MaterialCommunityIcons name="fire" size={40} color={t.accent} />
          <Text style={styles.resultScore}>
            {score} / {deck.length}
          </Text>
          <Text style={styles.resultText}>{judgement(score, deck.length)}</Text>
          <Text style={styles.resultBest}>
            Your best at this depth: {Math.max(best[tier.id] ?? 0, score)} / {deck.length}
          </Text>
          {streak > 0 ? <Text style={styles.resultStreak}>The torch burns: {streak} right in a row</Text> : null}
          <Pressable onPress={() => begin(tier)} style={styles.primaryBtn} accessibilityRole="button">
            <MaterialCommunityIcons name="restart" size={18} color="#f2ddd4" />
            <Text style={styles.primaryText}>Face it again</Text>
          </Pressable>
          <Pressable onPress={() => setTier(null)} style={styles.secondaryBtn} accessibilityRole="button">
            <Text style={styles.secondaryText}>Choose another depth</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          ref={question}
          contentContainerStyle={styles.body}
          showsVerticalScrollIndicator={false}
          // The lore and the way on come below the answers: bring them into view.
          onContentSizeChange={() => {
            if (answered) question.current?.scrollToEnd({ animated: true });
          }}>
          <Text style={styles.question}>{trial.question}</Text>
          <View style={styles.options}>
            {trial.options.map((opt, i) => {
              const isAnswer = i === trial.answer;
              const isPicked = i === selected;
              let bg = t.surfaceAlt;
              let border = t.border;
              let color = t.text;
              if (answered && isAnswer) {
                bg = RIGHT;
                border = RIGHT_BORDER;
                color = '#eafbe0';
              } else if (answered && isPicked && !isAnswer) {
                bg = WRONG;
                border = WRONG_BORDER;
                color = '#fbe0da';
              } else if (answered) {
                color = t.textMuted;
              }
              return (
                <Pressable
                  key={opt}
                  onPress={() => choose(i)}
                  disabled={answered}
                  style={[styles.option, { backgroundColor: bg, borderColor: border }]}
                  accessibilityRole="button"
                  accessibilityLabel={opt}>
                  <Text style={[styles.optionText, { color }]}>{opt}</Text>
                  {answered && isAnswer ? (
                    <MaterialCommunityIcons name="check" size={18} color="#eafbe0" />
                  ) : answered && isPicked ? (
                    <MaterialCommunityIcons name="close" size={18} color="#fbe0da" />
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          {answered ? <Text style={styles.why}>{trial.why}</Text> : null}

          {answered ? (
            <View style={styles.torch}>
              <MaterialCommunityIcons name="fire" size={18} color={streak > 0 ? t.accentSoft : t.textMuted} />
              <Text style={[styles.torchText, streak === 0 && { color: t.textMuted }]}>
                {streak > 0 ? `${streak} right in a row` : 'The torch burns low'}
              </Text>
            </View>
          ) : null}

          {answered ? (
            <Pressable onPress={next} style={styles.primaryBtn} accessibilityRole="button">
              <Text style={styles.primaryText}>{isLast ? 'See your judgement' : 'Next trial'}</Text>
              <MaterialCommunityIcons name="arrow-right" size={18} color="#f2ddd4" />
            </Pressable>
          ) : null}
        </ScrollView>
      )}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  tiers: { gap: 10, paddingBottom: 40 },
  tier: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: t.surfaceAlt,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  tierText: { flex: 1 },
  tierName: { fontFamily: AppFonts.displayMedium, fontSize: 21, color: t.text },
  tierLevel: { fontFamily: AppFonts.body, fontSize: 14, color: t.accentSoft },

  tierBest: { alignItems: 'flex-end' },
  tierScore: { fontFamily: AppFonts.displayMedium, fontSize: 19, color: t.text },
  tierBestWord: { fontFamily: AppFonts.body, fontSize: 13, color: t.textMuted },

  body: { paddingBottom: 40 },
  question: { fontFamily: AppFonts.displayMedium, fontSize: 24, color: t.text, lineHeight: 30, marginBottom: 18 },
  options: { gap: 10 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  optionText: { fontFamily: AppFonts.body, fontSize: 17, flex: 1 },

  why: {
    marginTop: 16,
    paddingLeft: 14,
    borderLeftWidth: 2,
    borderLeftColor: t.accent,
    fontFamily: AppFonts.bodyItalic,
    fontSize: 17,
    lineHeight: 23,
    color: t.text,
  },

  torch: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 16 },
  torchText: { fontFamily: AppFonts.bodyItalic, fontSize: 16, color: t.accentSoft },

  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: t.accent,
  },
  primaryText: { fontFamily: AppFonts.bodyMedium, fontSize: 16, color: '#f2ddd4' },
  secondaryBtn: { paddingVertical: 10, paddingHorizontal: 16 },
  secondaryText: { fontFamily: AppFonts.bodyMedium, fontSize: 15, color: t.accentSoft },

  result: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingBottom: 40 },
  resultScore: { fontFamily: AppFonts.display, fontSize: 52, color: t.accentSoft },
  resultBest: { fontFamily: AppFonts.body, fontSize: 16, color: t.textMuted },
  resultStreak: { fontFamily: AppFonts.bodyMedium, fontSize: 16, color: t.accentSoft },
  resultText: { fontFamily: AppFonts.bodyItalic, fontSize: 17, color: t.text, textAlign: 'center', paddingHorizontal: 20 },
});
