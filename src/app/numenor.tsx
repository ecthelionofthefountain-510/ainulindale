/**
 * Númenor — the map of the Second Age. Draw the line of years along and the shadow
 * grows over the isle, until the wave comes.
 */
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { Downfall, DOWNFALL_ART, NineShips } from '@/components/downfall';
import { NextButton } from '@/components/next-button';
import { fetchArt } from '@/components/painting';
import { TimedMap } from '@/components/timed-map';
import { DOWNFALL, ISLE_PLACES, ISLE_RATIO, MOMENTS, SUMMIT, TEMPLE } from '@/data/numenor';
import { PAINTINGS } from '@/data/paintings';
import { REALMS } from '@/data/rings';
import { getRegion } from '@/theme/regions';

const GLOW = require('../../assets/glow.png') as number;
/** Armenelos by the light of its temple. */
const BURNING = ISLE_PLACES.map((p) => (p.id === 'armenelos' ? { ...p, glow: '#ff5a2a' } : p));

export default function NumenorScreen() {
  const router = useRouter();
  const [at, setAt] = useState(0);
  /** The wave has passed and there is only sea. */
  const [gone, setGone] = useState(false);
  const fallen = at === DOWNFALL;

  const dark = useSharedValue(0);
  const fire = useSharedValue(0);
  const tide = useSharedValue(0);
  const away = useSharedValue(0);

  const goTo = (next: number) => {
    setAt(next);
    const falls = next === DOWNFALL;
    dark.value = withTiming(MOMENTS[next].shadow, { duration: 900 });
    fire.value = withTiming(next >= TEMPLE && !falls ? 1 : 0, { duration: 900 });
    if (falls === fallen) return;
    if (falls) {
      tide.value = withTiming(1, { duration: 6000, easing: Easing.inOut(Easing.quad) }, (done) => {
        if (done) runOnJS(setGone)(true);
      });
      away.value = withDelay(4600, withTiming(1, { duration: 5000, easing: Easing.out(Easing.quad) }));
    } else {
      setGone(false);
      tide.value = withTiming(0, { duration: 1100, easing: Easing.inOut(Easing.quad) });
      away.value = withTiming(0, { duration: 300 });
    }
  };

  const darkStyle = useAnimatedStyle(() => ({ opacity: dark.value }));
  const fireStyle = useAnimatedStyle(() => ({ opacity: 0.85 * fire.value }));

  return (
    <TimedMap
      theme={getRegion('numenor')}
      ground="#0d2230"
      painting={PAINTINGS.numenor}
      ratio={ISLE_RATIO}
      // A little to the west, so that all the places are in sight.
      start={0.16}
      title={gone ? 'Akallabêth' : 'Númenor'}
      subtitle={gone ? 'the Downfallen' : 'the Land of Gift'}
      moments={MOMENTS}
      at={at}
      onChange={goTo}
      ends={['the gift', 'the wave']}
      places={fallen ? (gone ? [SUMMIT] : []) : at >= TEMPLE ? BURNING : ISLE_PLACES}
      age="second"
      // Where the nine ships came ashore.
      aside={gone ? <NextButton to="Middle-earth" onPress={() => router.replace(`/rings?at=${REALMS}`)} /> : null}
      onReady={() => fetchArt(DOWNFALL_ART)}
      scene={(width, height) => (
        <>
          <Animated.View style={[styles.temple, { width: width * 0.3, height: width * 0.3 }, fireStyle]}>
            <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#ff4a12" />
          </Animated.View>
          <Downfall tide={tide} width={width} height={height} />
          <NineShips away={away} width={width} height={height} />
          <Animated.View style={[styles.dark, darkStyle]} />
        </>
      )}
    />
  );
}

const styles = StyleSheet.create({
  temple: { position: 'absolute', left: '43.3%', top: '41.2%', pointerEvents: 'none' },
  dark: { ...StyleSheet.absoluteFill, backgroundColor: '#0c0612', pointerEvents: 'none' },
});
