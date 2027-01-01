/** The voyage from the Grey Havens; it ends in Aman, as Aman is now. */
import { useRouter } from 'expo-router';
import { useCallback, useRef } from 'react';

import { StraightRoad } from '@/components/straight-road';
import { takeRoad } from '@/state/age';

export default function StraightRoadScreen() {
  const router = useRouter();
  const landed = useRef(false);
  const land = useCallback(() => {
    if (landed.current) return;
    landed.current = true;
    takeRoad(true);
    router.replace('/aman');
  }, [router]);
  return <StraightRoad onArrive={land} />;
}
