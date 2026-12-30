/**
 * The torch: how your trials stand. True answers in a row feed the fire, and one
 * false answer brings it down; below it, the best round at each depth.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { MORDOR_RATIO, TorchFire } from '@/components/torch-fire';
import { ROUND_LENGTH, TIERS } from '@/data/trials';
import { FULL_FIRE, useTrials } from '@/state/trials';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('mordor');
const SHEET = regionSheetStyle(t, '#200d09');
const MORDOR = require('../../assets/scenes/mordor.webp');

function words(streak: number): string {
  if (streak === 0) return 'The torch burns low. A true answer in the Trial will feed it.';
  if (streak >= FULL_FIRE) return 'The torch burns at its highest. One false answer will bring it down.';
  const left = FULL_FIRE - streak;
  return `${left} more true ${left === 1 ? 'answer' : 'answers'} and it burns at its highest.`;
}

export function TorchPanel({
  open,
  onClose,
  onEnterTrial,
}: {
  open: boolean;
  onClose: () => void;
  onEnterTrial: () => void;
}) {
  const { streak, longest, right, best } = useTrials();

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the torch"
      dim={0.55}
      style={SHEET}
      heightRatio={0.88}
      header={
        <SheetHeader
          theme={t}
          title="The Torch"
          tagline="Fed by true answers in a row"
          onClose={onClose}
          accent={t.accentSoft}
          spacing={12}
        />
      }>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.frame}>
          <View style={styles.painting}>
            <Image source={MORDOR} style={StyleSheet.absoluteFill} contentFit="fill" />
            <TorchFire streak={streak} />
          </View>
          <LinearGradient colors={['rgba(20,7,4,0)', 'rgba(20,7,4,0.94)']} style={styles.fade} />
          <View style={styles.count}>
            <Text style={styles.countNum}>{streak}</Text>
            <Text style={styles.countWord}>right in a row</Text>
          </View>
        </View>

        <Text style={styles.words}>{words(streak)}</Text>

        <Pressable
          onPress={onEnterTrial}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.75 }]}>
          <MaterialCommunityIcons name="fire" size={20} color="#fff1ea" />
          <Text style={styles.buttonText}>Enter the Trial</Text>
        </Pressable>

        <View style={styles.tallies}>
          <Tally value={longest} label="longest run" />
          <Tally value={right} label={right === 1 ? 'true answer in all' : 'true answers in all'} />
        </View>

        <View style={styles.depths}>
          <Text style={styles.depthsTitle}>Best at each depth</Text>
          {TIERS.map((tier) => {
            const total = Math.min(tier.trials.length, ROUND_LENGTH);
            const score = best[tier.id];
            const flawless = score === total;
            return (
              <View key={tier.id} style={styles.depth}>
                <Text style={styles.depthName}>{tier.name}</Text>
                {flawless ? <MaterialCommunityIcons name="fire" size={17} color={t.accentSoft} /> : null}
                <Text style={[styles.depthScore, score === undefined && { color: t.textMuted }]}>
                  {score === undefined ? 'not yet faced' : `${score} / ${total}`}
                </Text>
              </View>
            );
          })}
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
const CROP = { x: 12, y: 412, w: 290, h: 290 };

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
    aspectRatio: MORDOR_RATIO,
  },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '26%' },
  count: { position: 'absolute', left: 18, bottom: 8, flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  countNum: { fontFamily: AppFonts.display, fontSize: 50, lineHeight: 54, color: '#fff1ea' },
  countWord: { fontFamily: AppFonts.displayMedium, fontSize: 21, color: t.accentSoft },

  words: { fontFamily: AppFonts.bodyItalic, fontSize: 16, lineHeight: 22, color: t.text, textAlign: 'center' },

  button: {
    minHeight: 52,
    borderRadius: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#a83c20',
  },
  buttonText: { fontFamily: AppFonts.displayMedium, fontSize: 20, color: '#fff1ea' },

  tallies: { flexDirection: 'row', gap: 12 },
  tally: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: t.surfaceAlt,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  tallyNum: { fontFamily: AppFonts.display, fontSize: 28, lineHeight: 32, color: t.text },
  tallyLabel: { fontFamily: AppFonts.body, fontSize: 14, color: t.accentSoft },

  depths: { gap: 2, marginTop: 4 },
  depthsTitle: { fontFamily: AppFonts.displayMedium, fontSize: 20, color: t.accentSoft, marginBottom: 4 },
  depth: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7 },
  depthName: { flex: 1, fontFamily: AppFonts.body, fontSize: 17, color: t.text },
  depthScore: { fontFamily: AppFonts.bodyMedium, fontSize: 15, color: t.accentSoft },
});
