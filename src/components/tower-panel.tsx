/**
 * The Dark Tower: a climb against the clock. Each true answer is a floor, the
 * questions darken as you rise, and the Eye opens while you think. One false
 * answer, or its full gaze, and you fall.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { TowerEye } from '@/components/tower-eye';
import { CLIMB_FLOORS, ClimbTrial, dealClimb } from '@/data/trials';
import { useTrials } from '@/state/trials';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('mordor');
const SHEET = regionSheetStyle(t, '#200d09');
const MORDOR = require('../../assets/scenes/mordor.webp');

/** Seconds before the Eye finds you. */
const SECONDS = 20;
/** How long a true answer stands before the next floor. */
const STEP_MS = 900;

type Phase = 'foot' | 'asking' | 'right' | 'fallen' | 'top';

export function TowerPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { tower, recordFloor } = useTrials();
  const [phase, setPhase] = useState<Phase>('foot');
  const [deck, setDeck] = useState<ClimbTrial[]>([]);
  /** Floors climbed, and so the question you are on. */
  const [floor, setFloor] = useState(0);
  /** The answer picked; null while asking, or if the Eye was quicker. */
  const [picked, setPicked] = useState<number | null>(null);
  const [left, setLeft] = useState(SECONDS);
  const gaze = useSharedValue(0.3);

  const climb = () => {
    setDeck(dealClimb());
    setFloor(0);
    setPicked(null);
    setLeft(SECONDS);
    setPhase('asking');
  };

  // Leaving the tower ends the climb.
  useEffect(() => {
    if (!open) setPhase('foot');
  }, [open]);

  // The Eye opens over the time you have. The clock itself runs on real time, so
  // a screen put away does not stop it.
  useEffect(() => {
    if (phase !== 'asking') {
      cancelAnimation(gaze);
      const rest = phase === 'fallen' ? 1 : phase === 'top' ? 0 : phase === 'foot' ? 0.45 : 0.15;
      gaze.value = withTiming(rest, { duration: 500 });
      return;
    }
    const end = Date.now() + SECONDS * 1000;
    gaze.value = 0.12;
    gaze.value = withTiming(1, { duration: SECONDS * 1000, easing: Easing.linear });
    const timer = setInterval(() => {
      const ms = end - Date.now();
      setLeft(Math.max(0, Math.ceil(ms / 1000)));
      if (ms <= 0) {
        clearInterval(timer);
        setPhase('fallen');
      }
    }, 200);
    return () => clearInterval(timer);
  }, [phase, floor, gaze]);

  // A floor gained: let the answer stand a moment, then on (or out at the top).
  useEffect(() => {
    if (phase !== 'right') return;
    const timer = setTimeout(() => {
      if (floor >= CLIMB_FLOORS) {
        setPhase('top');
        return;
      }
      setPicked(null);
      setLeft(SECONDS);
      setPhase('asking');
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [phase, floor]);

  // While the answer stands, the question is still the one just answered.
  const trial = deck[phase === 'right' ? floor - 1 : floor];

  const answer = useCallback(
    (i: number) => {
      if (phase !== 'asking' || !trial) return;
      setPicked(i);
      if (i === trial.answer) {
        recordFloor(floor + 1);
        setFloor(floor + 1);
        setPhase('right');
      } else {
        setPhase('fallen');
      }
    },
    [phase, trial, floor, recordFloor],
  );

  const climbing = phase === 'asking' || phase === 'right';
  const tagline = climbing
    ? `Floor ${floor} of ${CLIMB_FLOORS} · ${trial?.tier ?? ''}`
    : tower > 0
      ? `Your highest floor: ${tower} of ${CLIMB_FLOORS}`
      : 'Climb while the Eye is turned away';

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the tower"
      dim={0.55}
      style={SHEET}
      heightRatio={0.88}
      header={
        <SheetHeader theme={t} title="The Dark Tower" tagline={tagline} onClose={onClose} accent={t.accentSoft} spacing={12} />
      }>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {climbing && trial ? (
          <>
            <View style={styles.climb}>
              <TowerView crop={STRIP} style={styles.strip} gaze={gaze} floor={floor} best={tower} />
              <View style={styles.ask}>
                <View style={styles.clock}>
                  <MaterialCommunityIcons name="eye" size={18} color={left <= 5 ? '#ff7a4a' : t.accentSoft} />
                  <Text style={[styles.clockText, left <= 5 && { color: '#ff7a4a' }]}>
                    {phase === 'right' ? 'Unseen' : left <= 5 ? `It turns to you · ${left}` : `${left} seconds`}
                  </Text>
                </View>
                <Text style={styles.question}>{trial.question}</Text>
              </View>
            </View>
            <View style={styles.options}>
              {trial.options.map((opt, i) => {
                const right = phase === 'right' && i === picked;
                return (
                  <Pressable
                    key={`${trial.id}-${opt}`}
                    onPress={() => answer(i)}
                    disabled={phase !== 'asking'}
                    accessibilityRole="button"
                    accessibilityLabel={opt}
                    style={[styles.option, right && styles.optionRight]}>
                    <Text style={[styles.optionText, right && { color: '#eafbe0' }]}>{opt}</Text>
                    {right ? <MaterialCommunityIcons name="chevron-double-up" size={20} color="#eafbe0" /> : null}
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : (
          <>
            <TowerView
              crop={WIDE}
              style={styles.wide}
              gaze={gaze}
              floor={phase === 'foot' ? null : floor}
              best={tower}
            />
            {phase === 'fallen' && trial ? (
              <View style={styles.told}>
                <Text style={styles.verdict}>{picked === null ? 'The Eye has found you' : 'You fall'}</Text>
                <Text style={styles.words}>
                  {floor === 0 ? 'You never left the ground.' : `You had climbed ${floor} ${floor === 1 ? 'floor' : 'floors'}.`}
                </Text>
                <View style={styles.truth}>
                  <Text style={styles.truthQuestion}>{trial.question}</Text>
                  <Text style={styles.truthAnswer}>{trial.options[trial.answer]}</Text>
                  <Text style={styles.truthWhy}>{trial.why}</Text>
                </View>
              </View>
            ) : phase === 'top' ? (
              <View style={styles.told}>
                <Text style={styles.verdict}>The topmost tower</Text>
                <Text style={styles.words}>All {CLIMB_FLOORS} floors, and the Eye never saw you.</Text>
              </View>
            ) : (
              <Text style={styles.words}>
                {CLIMB_FLOORS} floors, one question to each, and they darken as you rise. You have {SECONDS} seconds before
                the Eye finds you. One false answer and you fall.
              </Text>
            )}
            <Pressable
              onPress={climb}
              accessibilityRole="button"
              style={({ pressed }) => [styles.button, pressed && { opacity: 0.75 }]}>
              <MaterialCommunityIcons name="stairs-up" size={20} color="#fff1ea" />
              <Text style={styles.buttonText}>{phase === 'foot' ? 'Begin the climb' : 'Climb again'}</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </Sheet>
  );
}

interface Crop {
  x: number;
  y: number;
  w: number;
  h: number;
}
// Parts of the painting, in its own pixels (768 x 1376).
const STRIP: Crop = { x: 508, y: 84, w: 142, h: 340 };
const WIDE: Crop = { x: 410, y: 84, w: 338, h: 340 };
/** The stair: up the middle of the tower, from its foot to under the Eye. */
const STAIR = { x: 582, foot: 402, top: 186 };
const floorY = (n: number) => STAIR.foot + ((STAIR.top - STAIR.foot) * n) / CLIMB_FLOORS;

/** The tower, the Eye above it, your best height as a line, and you as a light on the stair. */
function TowerView({
  crop,
  style,
  gaze,
  floor,
  best,
}: {
  crop: Crop;
  style: object;
  gaze: SharedValue<number>;
  floor: number | null;
  best: number;
}) {
  const height = useSharedValue(floor ?? 0);
  useEffect(() => {
    height.value = withTiming(floor ?? 0, { duration: 700, easing: Easing.inOut(Easing.cubic) });
  }, [floor, height]);
  const you = useAnimatedStyle(() => ({
    top: `${((STAIR.foot + ((STAIR.top - STAIR.foot) * height.value) / CLIMB_FLOORS) / 1376) * 100}%`,
  }));

  return (
    <View style={[styles.frame, style, { aspectRatio: crop.w / crop.h }]}>
      <View
        style={{
          position: 'absolute',
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
          width: `${(768 / crop.w) * 100}%`,
          aspectRatio: 768 / 1376,
        }}>
        <Image source={MORDOR} style={StyleSheet.absoluteFill} contentFit="fill" />
        <TowerEye gaze={gaze} />
        {best > 0 ? (
          <View style={[styles.best, { left: `${((STAIR.x - 36) / 768) * 100}%`, width: `${(72 / 768) * 100}%`, top: `${(floorY(best) / 1376) * 100}%` }]} />
        ) : null}
        {floor !== null ? (
          <Animated.View style={[styles.you, { left: `${(STAIR.x / 768) * 100}%` }, you]}>
            <View style={styles.youLight} />
          </Animated.View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingTop: 6, paddingBottom: 40, gap: 16, width: '100%', maxWidth: 460, alignSelf: 'center' },
  frame: { borderRadius: 16, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: t.border },
  wide: { width: '100%' },
  strip: { width: 96 },
  best: { position: 'absolute', height: 0, borderTopWidth: 1.5, borderStyle: 'dashed', borderColor: 'rgba(255,214,150,0.85)' },
  you: { position: 'absolute', width: 0, height: 0, alignItems: 'center', justifyContent: 'center' },
  youLight: {
    position: 'absolute',
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#eaf6ff',
    boxShadow: '0 0 10px 4px rgba(190,226,255,0.75)',
  },

  climb: { flexDirection: 'row', gap: 14 },
  ask: { flex: 1, gap: 10 },
  clock: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  clockText: { fontFamily: AppFonts.bodyMedium, fontSize: 16, color: t.accentSoft },
  question: { fontFamily: AppFonts.displayMedium, fontSize: 22, lineHeight: 27, color: t.text },

  options: { gap: 10 },
  option: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: t.surfaceAlt,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  optionRight: { backgroundColor: '#4a7a3a', borderColor: '#6fa03c' },
  optionText: { flex: 1, fontFamily: AppFonts.body, fontSize: 17, color: t.text },

  told: { gap: 6 },
  verdict: { fontFamily: AppFonts.display, fontSize: 28, color: t.accentSoft, textAlign: 'center' },
  words: { fontFamily: AppFonts.bodyItalic, fontSize: 16, lineHeight: 22, color: t.text, textAlign: 'center' },
  truth: { marginTop: 6, padding: 14, gap: 4, borderRadius: 12, backgroundColor: t.surfaceAlt },
  truthQuestion: { fontFamily: AppFonts.body, fontSize: 15.5, lineHeight: 20, color: t.text },
  truthWhy: { fontFamily: AppFonts.bodyItalic, fontSize: 15.5, lineHeight: 21, color: t.text },
  truthAnswer: { fontFamily: AppFonts.displayMedium, fontSize: 20, color: '#a9d08a' },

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
});
