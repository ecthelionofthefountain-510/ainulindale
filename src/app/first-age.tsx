/**
 * Beleriand — the map of the First Age, and the way into its tales. Draw the line of
 * years along and the war goes over the land, until the sea does. A place opens a
 * sheet with what it has come to, and the heroes whose tales begin there.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BELERIAND_ART, BeleriandSky } from '@/components/beleriand-sky';
import { NextButton } from '@/components/next-button';
import { fetchArt } from '@/components/painting';
import { SailButton } from '@/components/sail-button';
import { TimedMap } from '@/components/timed-map';
import { BELERIAND_MOMENTS, CHART_RATIO, EOL, PLACES, SUNK, WRATH } from '@/data/beleriand';
import { PAINTINGS } from '@/data/paintings';
import { PORTRAITS, TALE_ART } from '@/data/tale-art';
import { HERO_IDS, HeroId, TALES } from '@/data/tales';
import { takeRoad } from '@/state/age';
import { useTales } from '@/state/tales';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('beleriand');

/** The moment you left for a tale, to come back to; the map may have been put away meanwhile. */
let leftAt: number | null = null;

export default function FirstAgeScreen() {
  const router = useRouter();
  const { finished, progressOf } = useTales();
  // Those who come over the mountains with the first Men come in the middle of the tale.
  const from = Number(useLocalSearchParams<{ at?: string }>().at);
  const [at, setAt] = useState(() => leftAt ?? (from === EOL ? EOL : 0));
  useFocusEffect(
    useCallback(() => {
      leftAt = null;
    }, []),
  );

  return (
    <TimedMap
      theme={t}
      ground="#1a120d"
      painting={PAINTINGS.beleriand}
      ratio={CHART_RATIO}
      start={0.5}
      look={BELERIAND_MOMENTS[at].look}
      title="Beleriand"
      subtitle={`Tales of the First Age · ${finished.length} of ${HERO_IDS.length} told`}
      moments={BELERIAND_MOMENTS}
      at={at}
      onChange={setAt}
      ends={['Morgoth’s cry', 'the sea']}
      places={PLACES.filter((p) => at >= (p.since ?? 0) && at <= (p.until ?? (p.since === SUNK ? SUNK : WRATH)))}
      age="first"
      onReady={() => fetchArt([...BELERIAND_ART, PAINTINGS.rings.image])}
      // The picture each of these tales would open on.
      onPlace={(p) => fetchArt(p.heroes.map((id) => TALE_ART[TALES[id].chapters[progressOf(id).trail.at(-1) ?? 0].art]))}
      scene={(width, height) => <BeleriandSky at={at} width={width} height={height} />}
      more={(place, leave) =>
        place.heroes.map((id) => (
          <HeroCard
            key={id}
            hero={id}
            onPress={() =>
              leave(() => {
                leftAt = at;
                router.navigate({ pathname: '/tale/[hero]', params: { hero: id } });
              })
            }
          />
        ))
      }
      aside={
        at === SUNK ? (
          <NextButton to="The Second Age" onPress={() => router.replace('/rings')} />
        ) : (
          <SailButton
            to="Aman"
            way="west"
            onPress={() => {
              takeRoad(false);
              router.replace('/aman');
            }}
          />
        )
      }
    />
  );
}

function HeroCard({ hero, onPress }: { hero: HeroId; onPress: () => void }) {
  const { progressOf } = useTales();
  const { trail, finished, won } = progressOf(hero);
  const tale = TALES[hero];
  const status = trail.length > 1 ? `Continue at ${tale.chapters[trail[trail.length - 1]].place}` : finished ? 'Told · hear it again' : 'Begin the tale';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, finished && { borderColor: t.accent }, pressed && { opacity: 0.7 }]}
      accessibilityRole="button"
      accessibilityLabel={`${tale.name}, ${tale.epithet}. ${status}`}>
      <Image source={PORTRAITS[hero]} style={styles.portrait} contentFit="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{tale.name}</Text>
        <Text style={styles.cardEpithet}>{tale.epithet}</Text>
        <Text style={styles.cardStatus}>{status}</Text>
      </View>
      {won ? <MaterialCommunityIcons name="sword-cross" size={18} color={t.accent} /> : null}
      {finished ? <MaterialCommunityIcons name="check-decagram" size={20} color={t.accent} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    borderRadius: 16,
    backgroundColor: t.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: t.border,
  },
  portrait: { width: 68, height: 68, borderRadius: 34 },
  cardBody: { flex: 1 },
  cardName: { fontFamily: AppFonts.display, fontSize: 24, color: t.text },
  cardEpithet: { fontFamily: AppFonts.bodyItalic, fontSize: 14, color: t.textMuted, marginTop: -2 },
  cardStatus: { fontFamily: AppFonts.bodyMedium, fontSize: 14, color: t.accent, marginTop: 4 },
});
