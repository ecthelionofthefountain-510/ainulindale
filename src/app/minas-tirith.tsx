/**
 * Minas Tirith — the White City of Gondor, seven tiers of stone climbing to the
 * Tower of Ecthelion. You look up at the citadel at dawn; enter the great hall to
 * see your deeds graven in stone, or look up to the Tower of Ecthelion for the
 * Archives — your reading tallied. The White Tree in the fountain flowers with
 * the days you read in a row.
 */
import { useState } from 'react';

import { AchievementsPanel } from '@/components/achievements-panel';
import { ArchivesPanel } from '@/components/archives-panel';
import { Blossoms, MINAS_TIRITH_RATIO } from '@/components/blossoms';
import { Embers } from '@/components/embers';
import { HearthGlow } from '@/components/scene/hearth-glow';
import { Hotspot, SceneOverlay, SceneView } from '@/components/scene/scene-view';
import { WhiteTreePanel } from '@/components/white-tree-panel';
import { PAINTINGS } from '@/data/paintings';
import { useReadingDays } from '@/state/reading-days';

export default function MinasTirithScene() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [archivesOpen, setArchivesOpen] = useState(false);
  const [treeOpen, setTreeOpen] = useState(false);
  const { streak } = useReadingDays();

  // Tuned to the real art: the Hall of the Kings entrance is centre, the Tower of
  // Ecthelion rises upper-centre, the White Tree stands in the fountain lower-left.
  const hotspots: Hotspot[] = [
    { id: 'hall', x: 0.3, y: 0.46, w: 0.44, h: 0.32, name: 'The great hall', detail: 'Your deeds', onPress: () => setPanelOpen(true) },
    { id: 'tower', x: 0.37, y: 0.05, w: 0.22, h: 0.4, name: 'The Tower of Ecthelion', detail: 'Your reading, tallied', onPress: () => setArchivesOpen(true) },
    { id: 'tree', x: 0.14, y: 0.54, w: 0.27, h: 0.34, name: 'The White Tree', detail: streak > 0 ? `${streak} ${streak === 1 ? 'day' : 'days'} in flower` : 'Your reading days', onPress: () => setTreeOpen(true) },
  ];

  return (
    <SceneView
      region="minas-tirith"
      image={PAINTINGS.minasTirith}
      title="Minas Tirith"
      subtitle="the deeds you are remembered by"
      hotspots={hotspots}
      zoomed={panelOpen || archivesOpen || treeOpen}
      onImage={{ ratio: MINAS_TIRITH_RATIO, children: <Blossoms count={streak} /> }}
      overlays={
        <SceneOverlay>
          <HearthGlow left="76%" top="24%" size={150} color="#ffe6b0" />
          <Embers count={10} color="rgba(240,244,255,0.7)" />
        </SceneOverlay>
      }>
      <AchievementsPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
      <ArchivesPanel open={archivesOpen} onClose={() => setArchivesOpen(false)} />
      <WhiteTreePanel open={treeOpen} onClose={() => setTreeOpen(false)} />
    </SceneView>
  );
}
