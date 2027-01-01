/**
 * Rivendell — the Last Homely House as a hall you stand inside. A great stained
 * window pours pale light over ivy and tall shelves; a chandelier of candles
 * glimmers overhead. Three objects answer: the shelves hold eight books of
 * lore, the stained window the Annals of Arda (the timeline), and the reading
 * desk unrolls the Houses — the genealogies of Middle-earth.
 */
import { useState } from 'react';

import { AnnalsPanel } from '@/components/annals-panel';
import { Embers } from '@/components/embers';
import { LineagePanel } from '@/components/lineage-panel';
import { LorePanel } from '@/components/lore-panel';
import { HearthGlow } from '@/components/scene/hearth-glow';
import { Hotspot, SceneOverlay, SceneView } from '@/components/scene/scene-view';
import { PAINTINGS } from '@/data/paintings';

export default function RivendellScene() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [annalsOpen, setAnnalsOpen] = useState(false);
  const [lineageOpen, setLineageOpen] = useState(false);

  // Tuned to the real art: shelves fill the left wall, the tall stained window is
  // centre-right, the reading desk sits lower-right under the candle.
  const hotspots: Hotspot[] = [
    { id: 'shelves', x: 0.0, y: 0.22, w: 0.42, h: 0.55, name: 'The great shelves', detail: 'Lore of Arda', onPress: () => setPanelOpen(true) },
    { id: 'window', x: 0.46, y: 0.05, w: 0.37, h: 0.62, name: 'The stained window', detail: 'The Annals of Arda', onPress: () => setAnnalsOpen(true) },
    { id: 'desk', x: 0.55, y: 0.72, w: 0.44, h: 0.26, name: 'The reading desk', detail: 'The great Houses', onPress: () => setLineageOpen(true) },
  ];

  return (
    <SceneView
      region="rivendell"
      image={PAINTINGS.rivendell}
      title="Rivendell"
      subtitle="the Last Homely House"
      hotspots={hotspots}
      zoomed={panelOpen || annalsOpen || lineageOpen}
      overlays={
        <SceneOverlay>
          <HearthGlow left="45%" top="5%" size={110} color="#ffe6a8" />
          <HearthGlow left="84%" top="61%" size={62} color="#ffcf7a" />
          <Embers count={12} color="rgba(220,240,235,0.55)" />
        </SceneOverlay>
      }>
      <LorePanel open={panelOpen} onClose={() => setPanelOpen(false)} />
      <AnnalsPanel open={annalsOpen} onClose={() => setAnnalsOpen(false)} />
      <LineagePanel open={lineageOpen} onClose={() => setLineageOpen(false)} />
    </SceneView>
  );
}
