/**
 * The Shire — Bag End as a living room you stand inside. Tilt to look around;
 * the hearth breathes and dust drifts in the window light. Tap the bookshelf to
 * open your reading log. The window shows the day by the Shire's calendar, and the
 * sky as it is outside; the chair holds the book you are reading now, and the
 * hearth points the way to Mordor's trials.
 */
import { useCallback, useState } from 'react';

import { BookshelfPanel } from '@/components/bookshelf-panel';
import { ChairPanel } from '@/components/chair-panel';
import { Embers } from '@/components/embers';
import { HearthGlow } from '@/components/scene/hearth-glow';
import { SceneToast, Toast } from '@/components/scene/scene-toast';
import { Hotspot, SceneOverlay, SceneView } from '@/components/scene/scene-view';
import { WindowBreeze } from '@/components/scene/window-breeze';
import { WindowPanel } from '@/components/window-panel';
import { BAG_END_RATIO, WindowView } from '@/components/window-view';
import { shireDate } from '@/data/shire-calendar';
import { lightAt } from '@/data/sky';
import { WORKS } from '@/data/works';
import { useNow } from '@/hooks/use-now';
import { useJournal } from '@/state/journal';
import { dayOf } from '@/state/reading-days';

const BAG_END = require('../../assets/scenes/bag-end.webp');

export default function ShireScene() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [chairOpen, setChairOpen] = useState(false);
  const [windowOpen, setWindowOpen] = useState(false);
  const { current } = useJournal();
  const now = useNow();
  const today = now ? dayOf(now) : null;
  const [toast, setToast] = useState<Toast | null>(null);

  const say = useCallback((text: string) => setToast({ text, at: Date.now() }), []);

  // Coordinates tuned to the real Bag End art: shelves left, round window upper
  // right (a touch lower/centred), stone hearth lower left, armchair centre-right.
  const hotspots: Hotspot[] = [
    { id: 'bookshelf', x: 0.02, y: 0.13, w: 0.38, h: 0.39, name: 'The bookshelf', detail: 'Your reading log', onPress: () => setPanelOpen(true) },
    { id: 'window', x: 0.54, y: 0.24, w: 0.42, h: 0.26, name: 'The round window', detail: today ? shireDate(today) : 'The day in the Shire', onPress: () => setWindowOpen(true) },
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
      zoomed={panelOpen || chairOpen || windowOpen}
      onImage={{ ratio: BAG_END_RATIO, children: <WindowView now={now} /> }}
      overlays={
        <SceneOverlay>
          {!now || lightAt(now) === 'day' ? <WindowBreeze left="55%" top="33%" width="40%" /> : null}
          <HearthGlow left="-7%" top="62%" size={130} />
          <HearthGlow left="37%" top="53%" size={40} color="#ffd98a" />
          <Embers count={10} color="rgba(255,238,200,0.5)" />
        </SceneOverlay>
      }>
      <SceneToast toast={toast} onDone={() => setToast(null)} />
      <BookshelfPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
      <WindowPanel open={windowOpen} onClose={() => setWindowOpen(false)} now={now} today={today ?? '2000-01-01'} />
      <ChairPanel open={chairOpen} onClose={() => setChairOpen(false)} />
    </SceneView>
  );
}
