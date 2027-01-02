/**
 * The Fading Years — Middle-earth in the Third Age, from the day the Ring was lost
 * until it was known for what it is. After that the Quest begins, on a map of its own.
 */
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { FADING_ART, FadingSky } from '@/components/fading-sky';
import { NextButton } from '@/components/next-button';
import { fetchArt } from '@/components/painting';
import { TimedMap } from '@/components/timed-map';
import { FADING_MOMENTS, FADING_PLACES, PARTY } from '@/data/fading';
import { PAINTINGS } from '@/data/paintings';
import { RINGS_RATIO } from '@/data/rings';
import { getRegion } from '@/theme/regions';

export default function FadingYearsScreen() {
  const router = useRouter();
  const [at, setAt] = useState(0);

  return (
    <TimedMap
      theme={getRegion('fading')}
      ground="#16191c"
      painting={PAINTINGS.rings}
      ratio={RINGS_RATIO}
      start={0.5}
      look={FADING_MOMENTS[at].look}
      title="The Fading Years"
      subtitle="Middle-earth in the Third Age"
      moments={FADING_MOMENTS}
      at={at}
      onChange={setAt}
      ends={['the Ring is lost', 'the Ring is known']}
      places={FADING_PLACES.filter((p) => at >= (p.since ?? 0) && at <= (p.until ?? PARTY))}
      age="third"
      onReady={() => fetchArt([...FADING_ART, PAINTINGS.middleEarth.image])}
      scene={(width, height) => <FadingSky at={at} width={width} height={height} />}
      aside={at === PARTY ? <NextButton to="The Quest of the Ring" onPress={() => router.replace('/middle-earth')} /> : null}
    />
  );
}
