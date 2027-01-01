/**
 * A battle of the First Age. The enemy shows its next move; you answer with a
 * blow, a guard, or one of the hero's two great moves. The rules live in
 * data/duel.ts, this only shows them.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { beginDuel, Duel, fight, FULL, Intent, isReady, Move } from '@/data/duel';
import { ArtKey, TALE_ART } from '@/data/tale-art';
import type { Battle } from '@/data/tales';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('beleriand');

const INTENTS: Record<Intent, { icon: 'sword' | 'hammer' | 'shield-off-outline'; text: string; hint: string; color: string }> = {
  strike: { icon: 'sword', text: 'readies a blow', hint: 'An ordinary attack', color: '#e0b070' },
  heavy: { icon: 'hammer', text: 'gathers for a crushing blow', hint: 'Guard now, and it will be left open', color: '#ff7a55' },
  open: { icon: 'shield-off-outline', text: 'is off balance', hint: 'It cannot strike, and every blow bites deeper', color: '#9fdc9a' },
};

function account(duel: Duel, hero: string, battle: Battle): string {
  const { last } = duel;
  if (!last) return `${hero} faces ${battle.enemy}.`;
  const names: Record<Move, string> = {
    strike: `${hero} strikes for ${last.dealt}.`,
    guard: `${hero} stands on guard.`,
    first: `${battle.specials[0]}! ${last.dealt} damage.`,
    second: `${battle.specials[1]}! ${last.dealt} damage.`,
  };
  const answer = last.taken > 0 ? ` ${hero} takes ${last.taken}.` : duel.result === 'won' ? '' : ' No blow comes back.';
  return names[last.move] + answer;
}

export function DuelView({
  hero,
  battle,
  onOver,
  onRetreat,
}: {
  hero: string;
  battle: Battle;
  onOver: (won: boolean) => void;
  onRetreat: () => void;
}) {
  const [duel, setDuel] = useState(() => beginDuel());
  const act = (move: Move) => setDuel((d) => fight(d, move, battle));
  const intent = INTENTS[duel.intent];

  return (
    <View style={styles.root}>
      <StatusBar style="light" animated />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
          <Fighter name={battle.enemy} art={battle.foe} life={duel.foe} hurt={duel.last?.dealt ?? 0} round={duel.round} foe />

          <View style={styles.middle} accessibilityLiveRegion="polite">
            {duel.result ? (
              <Text style={styles.verdict}>{duel.result === 'won' ? 'Victory' : `${hero} falls`}</Text>
            ) : (
              <>
                <View style={styles.intentRow}>
                  <MaterialCommunityIcons name={intent.icon} size={20} color={intent.color} />
                  <Text style={[styles.intent, { color: intent.color }]}>
                    {battle.tells?.[duel.intent] ?? `The enemy ${intent.text}`}
                  </Text>
                </View>
                <Text style={styles.hint}>{intent.hint}</Text>
              </>
            )}
            <Text style={styles.log}>{account(duel, hero, battle)}</Text>
          </View>

          <Fighter name={hero} art={battle.player} life={duel.hero} hurt={duel.last?.taken ?? 0} round={duel.round} />

          {duel.result ? (
            <Pressable onPress={() => onOver(duel.result === 'won')} style={styles.onward} accessibilityRole="button">
              <Text style={styles.onwardText}>See what follows</Text>
              <MaterialCommunityIcons name="arrow-right" size={18} color="#241a13" />
            </Pressable>
          ) : (
            <>
              <View style={styles.moves}>
                <MoveButton icon="sword" label="Strike" onPress={() => act('strike')} />
                <MoveButton icon="shield" label="Guard" onPress={() => act('guard')} />
                <MoveButton
                  icon="flash"
                  label={battle.specials[0]}
                  great
                  rest={duel.rest.first}
                  ready={isReady(duel, 'first')}
                  onPress={() => act('first')}
                />
                <MoveButton
                  icon="fire"
                  label={battle.specials[1]}
                  great
                  rest={duel.rest.second}
                  ready={isReady(duel, 'second')}
                  onPress={() => act('second')}
                />
              </View>
              <Pressable onPress={onRetreat} hitSlop={8} style={styles.retreat} accessibilityRole="button">
                <Text style={styles.retreatText}>Step back from the battle</Text>
              </Pressable>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Fighter({
  name,
  art,
  life,
  hurt,
  round,
  foe = false,
}: {
  name: string;
  art: ArtKey;
  life: number;
  hurt: number;
  round: number;
  foe?: boolean;
}) {
  const shake = useSharedValue(0);
  const bar = useSharedValue(life);

  useEffect(() => {
    bar.value = withTiming(life, { duration: 350 });
    if (round > 1 && hurt > 0) {
      const far = hurt >= 20 ? 12 : 6;
      shake.value = withSequence(
        withTiming(-far, { duration: 50 }),
        withTiming(far, { duration: 80 }),
        withTiming(0, { duration: 90 }),
      );
    }
  }, [round, life, hurt, bar, shake]);

  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));
  const barStyle = useAnimatedStyle(() => ({ width: `${(bar.value / FULL) * 100}%` }));

  return (
    <Animated.View style={[styles.fighter, foe && styles.fighterFoe, shakeStyle]}>
      <Image source={TALE_ART[art]} style={styles.face} contentFit="cover" />
      <View style={styles.fighterBody}>
        <Text style={styles.name}>{name}</Text>
        <View
          style={styles.barTrack}
          accessibilityRole="progressbar"
          accessibilityLabel={`${name}, strength`}
          accessibilityValue={{ min: 0, max: FULL, now: life }}>
          <Animated.View style={[styles.barFill, { backgroundColor: foe ? '#c2452d' : '#7fae58' }, barStyle]} />
        </View>
        <Text style={styles.life}>
          {life} / {FULL}
        </Text>
      </View>
    </Animated.View>
  );
}

function MoveButton({
  icon,
  label,
  onPress,
  great = false,
  ready = true,
  rest = 0,
}: {
  icon: 'sword' | 'shield' | 'flash' | 'fire';
  label: string;
  onPress: () => void;
  great?: boolean;
  ready?: boolean;
  rest?: number;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!ready}
      style={({ pressed }) => [styles.move, great && styles.moveGreat, !ready && styles.moveResting, pressed && styles.movePressed]}
      accessibilityRole="button"
      accessibilityState={{ disabled: !ready }}>
      <MaterialCommunityIcons name={icon} size={20} color={great ? '#ffdf9a' : t.accentSoft} />
      <View style={styles.moveBody}>
        <Text style={styles.moveText}>{label}</Text>
        {great ? <Text style={styles.moveRest}>{ready ? 'Ready' : `Ready in ${rest}`}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#160c08' },
  safe: { flex: 1 },
  page: { flexGrow: 1, justifyContent: 'center', gap: 16, padding: 18, width: '100%', maxWidth: 620, alignSelf: 'center' },

  fighter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 10,
    borderRadius: 18,
    backgroundColor: t.surface,
    borderWidth: 1,
    borderColor: t.border,
  },
  fighterFoe: { flexDirection: 'row-reverse', backgroundColor: '#2c130d', borderColor: '#6e2a1c' },
  face: { width: 116, height: 116, borderRadius: 12 },
  fighterBody: { flex: 1, gap: 6 },
  name: { fontFamily: AppFonts.display, fontSize: 24, color: t.text },
  barTrack: { height: 10, borderRadius: 5, backgroundColor: 'rgba(0,0,0,0.45)', overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 5 },
  life: { fontFamily: AppFonts.body, fontSize: 14, color: t.textMuted },

  middle: { alignItems: 'center', minHeight: 100, justifyContent: 'center', gap: 2 },
  intentRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  intent: { flexShrink: 1, fontFamily: AppFonts.displayMedium, fontSize: 20, textAlign: 'center' },
  hint: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: t.textMuted, textAlign: 'center' },
  verdict: { fontFamily: AppFonts.display, fontSize: 34, color: t.accent, textAlign: 'center' },
  log: { fontFamily: AppFonts.body, fontSize: 16, color: t.text, textAlign: 'center', marginTop: 8 },

  moves: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  move: {
    flexGrow: 1,
    flexBasis: '45%',
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: t.surfaceAlt,
    borderWidth: 1,
    borderColor: t.border,
  },
  moveGreat: { backgroundColor: '#4a2414', borderColor: '#a8703a' },
  moveResting: { opacity: 0.45 },
  movePressed: { borderColor: t.accent },
  moveBody: { flex: 1 },
  moveText: { fontFamily: AppFonts.bodyMedium, fontSize: 16, lineHeight: 19, color: t.text },
  moveRest: { fontFamily: AppFonts.body, fontSize: 13, color: t.textMuted },

  onward: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 54,
    borderRadius: 12,
    backgroundColor: t.accent,
  },
  onwardText: { fontFamily: AppFonts.bodyMedium, fontSize: 18, color: '#241a13' },
  retreat: { alignSelf: 'center', paddingVertical: 6 },
  retreatText: { fontFamily: AppFonts.body, fontSize: 15, color: t.textMuted },
});
