/**
 * A tale of the First Age, read chapter by chapter. Each choice walks on to
 * another chapter, into the tale's battle, or to an ending. The trail is kept, so
 * you can step back, or leave and take the tale up again where you were.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ReactNode, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DuelView } from '@/components/duel-view';
import { fetchArt } from '@/components/painting';
import { SoundButton } from '@/components/sound-button';
import { ArtKey, TALE_ART } from '@/data/tale-art';
import { HERO_IDS, HeroId, isHeroId, Next, TALES } from '@/data/tales';
import { useBackGuard } from '@/hooks/use-back-guard';
import { useTales } from '@/state/tales';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('beleriand');

/** Every tale gets its own page in the static web build. */
export function generateStaticParams() {
  return HERO_IDS.map((hero) => ({ hero }));
}

export default function TaleScreen() {
  const { hero } = useLocalSearchParams<{ hero: string }>();
  const { ready } = useTales();
  if (!isHeroId(hero)) return <Redirect href="/first-age" />;
  // Wait for the saved trail, so an old chapter doesn't flash past first.
  if (!ready) return <View style={styles.root} />;
  return <TaleReader key={hero} hero={hero} />;
}

type Scene = { kind: 'chapter' } | { kind: 'battle' } | { kind: 'ending'; id: string };

function TaleReader({ hero }: { hero: HeroId }) {
  const router = useRouter();
  const { progressOf, goTo, stepBack, restart, recordVictory, finish } = useTales();
  const [scene, setScene] = useState<Scene>({ kind: 'chapter' });
  const tale = TALES[hero];
  const { trail } = progressOf(hero);
  const at = trail[trail.length - 1];
  const chapter = tale.chapters[at];

  // While you read, bring the pictures the next step could lead to.
  useEffect(() => {
    const arts = chapter.choices.flatMap(({ next }): ArtKey[] => {
      if (typeof next === 'number') return [tale.chapters[next].art];
      if (next === 'battle') return tale.battle ? [tale.battle.player, tale.battle.foe] : [];
      return [tale.endings[next.slice('end:'.length)].art];
    });
    fetchArt(arts.map((a) => TALE_ART[a]));
  }, [tale, chapter]);

  const leave = () => (router.canGoBack() ? router.back() : router.replace('/first-age'));

  // In battle, back means stepping away from the fight, not out of the tale.
  useBackGuard(scene.kind === 'battle', () => setScene({ kind: 'chapter' }));

  const follow = (next: Next) => {
    if (typeof next === 'number') {
      goTo(hero, next);
      setScene({ kind: 'chapter' });
    } else if (next === 'battle') {
      setScene({ kind: 'battle' });
    } else {
      finish(hero);
      setScene({ kind: 'ending', id: next.slice('end:'.length) });
    }
  };

  if (scene.kind === 'battle' && tale.battle) {
    const { battle } = tale;
    return (
      <DuelView
        hero={tale.name}
        battle={battle}
        onRetreat={() => setScene({ kind: 'chapter' })}
        onOver={(won) => {
          if (won) recordVictory(hero);
          follow(won ? battle.win : battle.lose);
        }}
      />
    );
  }

  if (scene.kind === 'ending') {
    const ending = tale.endings[scene.id];
    return (
      <Page key="ending" art={ending.art} kicker={tale.name} title={ending.title} onLeave={leave}>
        {ending.paragraphs.map((p) => (
          <Text key={p} style={styles.text}>
            {p}
          </Text>
        ))}
        <View style={styles.choices}>
          <Choice text="Return to Beleriand" onPress={leave} />
          <Choice text="Hear the tale again" quiet onPress={() => setScene({ kind: 'chapter' })} />
        </View>
      </Page>
    );
  }

  return (
    <Page
      key={trail.length}
      art={chapter.art}
      kicker={`The tale of ${tale.name}`}
      title={chapter.place}
      onLeave={leave}
      tools={
        trail.length > 1 ? (
          <>
            <Tool icon="arrow-u-left-top" label="Step back" onPress={() => stepBack(hero)} />
            <Tool icon="restart" label="Start over" onPress={() => restart(hero)} />
          </>
        ) : null
      }>
      <Text style={styles.text}>{chapter.text}</Text>
      <View style={styles.choices}>
        {chapter.choices.map((c) => (
          <Choice key={c.text} text={c.text} battle={c.next === 'battle'} onPress={() => follow(c.next)} />
        ))}
      </View>
    </Page>
  );
}

/** The shape of every page: the picture above, fading into the words below. */
function Page({
  art,
  kicker,
  title,
  tools,
  onLeave,
  children,
}: {
  art: ArtKey;
  kicker: string;
  title: string;
  tools?: ReactNode;
  onLeave: () => void;
  children: ReactNode;
}) {
  const { height } = useWindowDimensions();
  return (
    <View style={styles.root}>
      <StatusBar style="light" animated />
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <View style={[styles.picture, { height: height * 0.46 }]}>
          <Image source={TALE_ART[art]} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top" loading="eager" transition={300} />
          <LinearGradient
            colors={['rgba(18,13,10,0.55)', 'rgba(18,13,10,0)', 'rgba(18,13,10,0)', t.sky[0]]}
            locations={[0, 0.25, 0.62, 1]}
            style={StyleSheet.absoluteFill}
          />
        </View>
        <View style={styles.words}>
          <Text style={styles.kicker}>{kicker}</Text>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          {children}
          {tools ? <View style={styles.tools}>{tools}</View> : null}
        </View>
      </ScrollView>
      <SafeAreaView edges={['top']} style={styles.chrome}>
        <SoundButton />
        <Pressable
          onPress={onLeave}
          style={styles.leave}
          accessibilityRole="button"
          accessibilityLabel="Back to the map of Beleriand">
          <MaterialCommunityIcons name="map-outline" size={15} color="#e9dcbc" />
          <Text style={styles.leaveText}>Beleriand</Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

function Choice({ text, onPress, battle, quiet }: { text: string; onPress: () => void; battle?: boolean; quiet?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.choice,
        battle && styles.choiceBattle,
        quiet && styles.choiceQuiet,
        pressed && styles.choicePressed,
      ]}
      accessibilityRole="button">
      {battle ? <MaterialCommunityIcons name="sword-cross" size={18} color="#ffd9c2" /> : null}
      <Text style={styles.choiceText}>{text}</Text>
    </Pressable>
  );
}

function Tool({ icon, label, onPress }: { icon: 'arrow-u-left-top' | 'restart'; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={8} style={styles.tool} accessibilityRole="button">
      <MaterialCommunityIcons name={icon} size={16} color={t.textMuted} />
      <Text style={styles.toolText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: t.sky[0] },
  page: { width: '100%', maxWidth: 720, alignSelf: 'center', paddingBottom: 48 },
  picture: { minHeight: 240 },
  words: { paddingHorizontal: 22, marginTop: -26 },
  kicker: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: t.accent },
  title: { fontFamily: AppFonts.display, fontSize: 32, lineHeight: 36, color: t.text, marginBottom: 12 },
  text: { fontFamily: AppFonts.body, fontSize: 18, lineHeight: 27, color: t.text, marginBottom: 12 },

  choices: { gap: 10, marginTop: 10 },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: t.surfaceAlt,
    borderWidth: 1,
    borderColor: t.border,
  },
  choiceBattle: { backgroundColor: '#5a2016', borderColor: '#a3482f' },
  choiceQuiet: { backgroundColor: 'transparent' },
  choicePressed: { borderColor: t.accent, opacity: 0.85 },
  choiceText: { flex: 1, fontFamily: AppFonts.bodyMedium, fontSize: 17, color: t.accentSoft },

  tools: { flexDirection: 'row', justifyContent: 'center', gap: 28, marginTop: 24 },
  tool: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6 },
  toolText: { fontFamily: AppFonts.body, fontSize: 15, color: t.textMuted },

  chrome: { position: 'absolute', top: 0, right: 0, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  leave: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(20,12,7,0.65)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(233,220,188,0.3)',
  },
  leaveText: { fontFamily: AppFonts.bodyMedium, fontSize: 13, color: '#e9dcbc', letterSpacing: 0.3 },
});
