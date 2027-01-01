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
import { AMAN_MOMENTS, AMAN_PLACES, AMAN_RATIO, BEYOND } from '@/data/aman';
import { PAINTINGS } from '@/data/paintings';
import { getRegion } from '@/theme/regions';

const LAST = AMAN_PLACES.filter((p) => p.id === 'tol-eressea');

export default function AmanScreen() {
  const router = useRouter();
  const [at, setAt] = useState(0);
  const beyond = at === BEYOND;

  return (
    <TimedMap
      theme={getRegion('aman')}
      ground="#15163a"
      painting={PAINTINGS.aman}
      ratio={AMAN_RATIO}
      start={0.45}
      title="Aman"
      subtitle={beyond ? 'beyond the circles of the world' : 'the Blessed Realm'}
      moments={AMAN_MOMENTS}
      at={at}
      onChange={setAt}
      ends={['the Trees', 'the Straight Road']}
      places={beyond ? LAST : AMAN_PLACES}
      age="first"
      alsoIn="second"
      onReady={() => fetchArt([...AMAN_ART, PAINTINGS.beleriand.image])}
      scene={(width, height) => <AmanSky at={at} width={width} height={height} />}
      aside={<SailButton to="Beleriand" way="east" onPress={() => router.replace('/first-age')} />}
    />
  );
}
