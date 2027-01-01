/**
 * The Years of the Lamps — Arda while it was whole. Its line of years runs from the
 * first war to the fall of the Lamps, and ends where Aman's begins.
 */
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { LAMPS_ART, LampsSky } from '@/components/lamps-sky';
import { NextButton } from '@/components/next-button';
import { fetchArt } from '@/components/painting';
import { SailButton } from '@/components/sail-button';
import { TimedMap } from '@/components/timed-map';
import { FALL, LAMPS_MOMENTS, LAMPS_PLACES, LAMPS_RATIO, WEST } from '@/data/lamps';
import { PAINTINGS } from '@/data/paintings';
import { takeRoad } from '@/state/age';
import { getRegion } from '@/theme/regions';

export default function LampsScreen() {
  const router = useRouter();
  const [at, setAt] = useState(0);

  return (
    <TimedMap
      theme={getRegion('lamps')}
      ground="#10241c"
      painting={PAINTINGS.lamps}
      ratio={LAMPS_RATIO}
      start={0.5}
      title={at >= FALL ? 'Arda Marred' : 'The Lamps'}
      subtitle={at >= FALL ? 'the world is broken' : 'before the Sun and the Moon'}
      moments={LAMPS_MOMENTS}
      at={at}
      onChange={setAt}
      ends={['the first war', 'into the West']}
      places={LAMPS_PLACES.filter((p) => at >= (p.since ?? 0) && at <= (p.until ?? WEST))}
      onReady={() => fetchArt([...LAMPS_ART, PAINTINGS.aman.image])}
      scene={(width, height) => <LampsSky at={at} width={width} height={height} />}
      aside={
        at === WEST ? (
          <View style={{ alignItems: 'flex-end', gap: 8 }}>
            <SailButton
              to="Aman"
              way="west"
              onPress={() => {
                // Over the seas of old, to the light of the Trees.
                takeRoad(false);
                router.replace('/aman');
              }}
            />
            <NextButton to="Awakening" onPress={() => router.replace('/awakening')} />
          </View>
        ) : null
      }
    />
  );
}
