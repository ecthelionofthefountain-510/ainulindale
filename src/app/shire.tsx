/**
 * The Shire — Bag End as a living room you stand inside. Tilt to look around;
 * the hearth breathes and dust drifts in the window light. Tap the bookshelf to
 * open your reading log. The window and hearth point the way to Rivendell's lore
 * and Mordor's trials; the chair holds the book you are reading now.
 */
import { useCallback, useState } from 'react';

import { BookshelfPanel } from '@/components/bookshelf-panel';
import { ChairPanel } from '@/components/chair-panel';
import { Embers } from '@/components/embers';
import { HearthGlow } from '@/components/scene/hearth-glow';
import { SceneToast, Toast } from '@/components/scene/scene-toast';
import { Hotspot, SceneOverlay, SceneView } from '@/components/scene/scene-view';
import { WindowBreeze } from '@/components/scene/window-breeze';
import { WORKS } from '@/data/works';
import { useJournal } from '@/state/journal';

const BAG_END = require('../../assets/scenes/bag-end.webp');

export default function ShireScene() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [chairOpen, setChairOpen] = useState(false);
  const { current } = useJournal();
  const [toast, setToast] = useState<Toast | null>(null);

  const say = useCallback((text: string) => setToast({ text, at: Date.now() }), []);

  // Coordinates tuned to the real Bag End art: shelves left, round window upper
  // right (a touch lower/centred), stone hearth lower left, armchair centre-right.
  const hotspots: Hotspot[] = [
    { id: 'bookshelf', x: 0.02, y: 0.13, w: 0.38, h: 0.39, name: 'The bookshelf', detail: 'Your reading log', onPress: () => setPanelOpen(true) },
    { id: 'window', x: 0.54, y: 0.24, w: 0.42, h: 0.26, name: 'The round window', onPress: () => say('Far east past the window, Rivendell keeps the lore of Arda') },
    { id: 'hearth', x: 0.0, y: 0.53, w: 0.28, h: 0.29, name: 'The hearth', onPress: () => say('The fire in the hearth — its kin burns in Mordor, where the trials wait') },
    { id: 'chair', x: 0.42, y: 0.52, w: 0.55, h: 0.36, name: 'The reading chair', detail: WORKS.find((w) => w.id === current)?.title ?? 'What are you reading?', onPress: () => setChairOpen(true) },
  ];

  return (
    <SceneView
      region="shire"
      image={BAG_END}
      title="Bag End"
      subtitle="the Shire"
      hotspots={hotspots}
      zoomed={panelOpen || chairOpen}
      overlays={
        <SceneOverlay>
          <WindowBreeze left="55%" top="33%" width="40%" />
          <HearthGlow left="-7%" top="62%" size={130} />
          <HearthGlow left="37%" top="53%" size={40} color="#ffd98a" />
          <Embers count={10} color="rgba(255,238,200,0.5)" />
        </SceneOverlay>
      }>
      <SceneToast toast={toast} onDone={() => setToast(null)} />
      <BookshelfPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
      <ChairPanel open={chairOpen} onClose={() => setChairOpen(false)} />
    </SceneView>
  );
}
