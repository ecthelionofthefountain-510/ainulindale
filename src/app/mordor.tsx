/**
 * Mordor — a descent into the dark. You stand deep in a stone fortress: torches
 * gutter on the walls, a forge-glow seeps up from below, and a great iron gate
 * bars the way down. The gate opens the Trial, with its deepening tiers; the far
 * tower is a climb against the clock, under the Eye; the wall torch burns higher with true answers in a row.
 */
import { useEffect, useRef, useState } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';

import { Embers } from '@/components/embers';
import { HearthGlow } from '@/components/scene/hearth-glow';
import { Hotspot, SceneOverlay, SceneView } from '@/components/scene/scene-view';
import { MORDOR_RATIO, TorchFire } from '@/components/torch-fire';
import { TorchPanel } from '@/components/torch-panel';
import { TowerEye } from '@/components/tower-eye';
import { TowerPanel } from '@/components/tower-panel';
import { TrialPanel } from '@/components/trial-panel';
import { PAINTINGS } from '@/data/paintings';
import { CLIMB_FLOORS } from '@/data/trials';
import { whenHistorySettles } from '@/hooks/use-back-guard';
import { useTrials } from '@/state/trials';

export default function MordorScene() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [torchOpen, setTorchOpen] = useState(false);
  const [towerOpen, setTowerOpen] = useState(false);
  const { streak, tower } = useTrials();

  // The Eye wakes with your first floor, and opens wider the higher you have been.
  const gaze = useSharedValue(0);
  useEffect(() => {
    gaze.value = withTiming(tower > 0 ? 0.4 + (0.6 * tower) / CLIMB_FLOORS : 0, { duration: 1200 });
  }, [tower, gaze]);

  // From the torch to the Trial: one sheet has to be gone before the next opens.
  const toTrial = useRef(false);
  useEffect(() => {
    if (torchOpen || !toTrial.current) return;
    toTrial.current = false;
    whenHistorySettles(() => setPanelOpen(true));
  }, [torchOpen]);

  // Tuned to the real art: the forge-lit iron gate fills the centre, the wall
  // torch is on the left, the dark tower stands in the archway upper-right.
  const hotspots: Hotspot[] = [
    { id: 'gate', x: 0.26, y: 0.5, w: 0.48, h: 0.36, name: 'The iron gate', detail: 'The Trial', onPress: () => setPanelOpen(true) },
    { id: 'brazier', x: 0.02, y: 0.36, w: 0.24, h: 0.2, name: 'The torch', detail: streak > 0 ? `${streak} in a row` : 'Your streak', onPress: () => setTorchOpen(true) },
    { id: 'tower', x: 0.62, y: 0.07, w: 0.36, h: 0.36, name: 'The dark tower', detail: tower > 0 ? `Floor ${tower} of ${CLIMB_FLOORS}` : 'The climb', onPress: () => setTowerOpen(true) },
  ];

  return (
    <SceneView
      region="mordor"
      image={PAINTINGS.mordor}
      title="Mordor"
      subtitle="prove your lore in the fire"
      hotspots={hotspots}
      zoomed={panelOpen || torchOpen || towerOpen}
      onImage={{
        ratio: MORDOR_RATIO,
        children: (
          <>
            <TorchFire streak={streak} />
            <TowerEye gaze={gaze} />
          </>
        ),
      }}
      overlays={
        <SceneOverlay>
          <HearthGlow left="40%" top="78%" size={200} color="#ff5a1e" />
          <HearthGlow left="6%" top="37%" size={80} color="#ff8a2e" />
          <Embers count={22} color="#ff6a3f" />
        </SceneOverlay>
      }>
      <TrialPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
      <TowerPanel open={towerOpen} onClose={() => setTowerOpen(false)} />
      <TorchPanel
        open={torchOpen}
        onClose={() => setTorchOpen(false)}
        onEnterTrial={() => {
          toTrial.current = true;
          setTorchOpen(false);
        }}
      />
    </SceneView>
  );
}
