/**
 * The Rings of Power — Middle-earth in the Second Age, from Lindon to the Last
 * Alliance. Númenor's years run beside it: you may sail there when Sauron does, and
 * come back with the nine ships.
 */
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { NextButton } from '@/components/next-button';
import { fetchArt } from '@/components/painting';
import { RINGS_ART, RingsSky } from '@/components/rings-sky';
import { SailButton } from '@/components/sail-button';
import { TimedMap } from '@/components/timed-map';
import { PAINTINGS } from '@/data/paintings';
import { CUT, REALMS, RINGS_MOMENTS, RINGS_PLACES, RINGS_RATIO, TAKEN } from '@/data/rings';
import { getRegion } from '@/theme/regions';

export default function RingsScreen() {
  const router = useRouter();
  // Those who come from the wreck of Númenor come ashore in the middle of the tale.
  const from = Number(useLocalSearchParams<{ at?: string }>().at);
  const [at, setAt] = useState(from === REALMS ? REALMS : 0);

  return (
    <TimedMap
      theme={getRegion('rings')}
      ground="#21150f"
      painting={PAINTINGS.rings}
      ratio={RINGS_RATIO}
      start={0}
      look={RINGS_MOMENTS[at].look}
      title="The Rings of Power"
      subtitle="Middle-earth in the Second Age"
      moments={RINGS_MOMENTS}
      at={at}
      onChange={setAt}
      ends={['after the flood', 'the Last Alliance']}
      places={RINGS_PLACES.filter((p) => at >= (p.since ?? 0) && at <= (p.until ?? CUT))}
      age="second"
      onReady={() => fetchArt([...RINGS_ART, PAINTINGS.numenor.image])}
      scene={(width, height) => <RingsSky at={at} width={width} height={height} />}
      aside={
        at === TAKEN ? (
          <SailButton to="Númenor" way="west" onPress={() => router.replace('/numenor')} />
        ) : at === CUT ? (
          <NextButton to="The Third Age" onPress={() => router.replace('/fading-years')} />
        ) : null
      }
    />
  );
}
