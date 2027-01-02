/**
 * Aman — the Blessed Realm, over the sea from Beleriand. Its line of years runs
 * from the light of the Two Trees until it was taken out of the world.
 */
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { AMAN_ART, AmanSky } from '@/components/aman-sky';
import { fetchArt } from '@/components/painting';
import { SailButton } from '@/components/sail-button';
import { TimedMap } from '@/components/timed-map';
import { AMAN_MOMENTS, AMAN_PLACES, AMAN_RATIO, BEYOND, FLIGHT } from '@/data/aman';
import { PAINTINGS } from '@/data/paintings';
import { cameByRoad } from '@/state/age';
import { getRegion } from '@/theme/regions';

const LAST = AMAN_PLACES.filter((p) => p.id === 'tol-eressea');

const THE_ICE = { x: 0.68, y: 0.1, near: 1.6, drop: 0.33 };

export default function AmanScreen() {
  const router = useRouter();
  // By the Straight Road you come to Aman as it is now; otherwise you begin in its light.
  const [byRoad] = useState(cameByRoad);
  const [at, setAt] = useState(byRoad ? BEYOND : 0);
  const beyond = at === BEYOND;

  return (
    <TimedMap
      theme={getRegion('aman')}
      ground="#15163a"
      painting={PAINTINGS.aman}
      ratio={AMAN_RATIO}
      start={0.45}
      // Up to the strait in the north, where the last of them go over on foot.
      look={at === FLIGHT ? 1 : undefined}
      close={at === FLIGHT ? THE_ICE : undefined}
      title="Aman"
      subtitle={beyond ? 'beyond the circles of the world' : 'the Blessed Realm'}
      moments={AMAN_MOMENTS}
      at={at}
      onChange={setAt}
      ends={['the Trees', 'the Straight Road']}
      places={beyond ? LAST : AMAN_PLACES.filter((p) => at >= (p.since ?? 0))}
      age="first"
      alsoIn={byRoad ? 'third' : 'second'}
      onReady={() => fetchArt([...AMAN_ART, PAINTINGS.beleriand.image])}
      scene={(width, height) => <AmanSky at={at} width={width} height={height} />}
      // Beyond the world there is no Beleriand left to sail to.
      aside={beyond ? null : <SailButton to="Beleriand" way="east" onPress={() => router.replace('/first-age')} />}
    />
  );
}
