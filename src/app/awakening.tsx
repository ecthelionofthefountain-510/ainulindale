/**
 * The Awakening — how the Dwarves, the Elves and Men came into Middle-earth, and why
 * they all went west. It runs beside Aman's own years, and ends where Beleriand begins.
 */
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { AWAKENING_ART, AwakeningSky } from '@/components/awakening-sky';
import { NextButton } from '@/components/next-button';
import { fetchArt } from '@/components/painting';
import { SailButton } from '@/components/sail-button';
import { TimedMap } from '@/components/timed-map';
import { AWAKENINGS, BEOR, EAST_PLACES, EAST_RATIO, FERRY, MEN } from '@/data/awakening';
import { EOL } from '@/data/beleriand';
import { PAINTINGS } from '@/data/paintings';
import { takeRoad } from '@/state/age';
import { getRegion } from '@/theme/regions';

export default function AwakeningScreen() {
  const router = useRouter();
  const [at, setAt] = useState(0);

  return (
    <TimedMap
      theme={getRegion('awakening')}
      ground="#0e1a30"
      painting={PAINTINGS.awakening}
      ratio={EAST_RATIO}
      start={0.5}
      look={AWAKENINGS[at].look}
      title="The Awakening"
      subtitle={at >= MEN ? 'in the first sunlight' : 'Middle-earth under the stars'}
      moments={AWAKENINGS}
      at={at}
      onChange={setAt}
      ends={['the Dwarves', 'the coming of Men']}
      places={EAST_PLACES.filter((p) => at >= (p.since ?? 0) && at <= (p.until ?? BEOR))}
      onReady={() => fetchArt([...AWAKENING_ART, PAINTINGS.beleriand.image])}
      scene={(width, height) => <AwakeningSky at={at} width={width} height={height} />}
      aside={
        at === FERRY ? (
          <SailButton
            to="Aman"
            way="west"
            onPress={() => {
              takeRoad(false);
              router.replace('/aman');
            }}
          />
        ) : at === BEOR ? (
          <NextButton to="Beleriand" onPress={() => router.replace(`/first-age?at=${EOL}`)} />
        ) : null
      }
    />
  );
}
