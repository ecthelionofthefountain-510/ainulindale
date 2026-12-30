/**
 * The Shire — Bag End as a living room you stand inside. Tilt to look around;
 * the hearth breathes and dust drifts in the window light. Tap the bookshelf to
 * open your reading log. The window shows the day by the Shire's calendar, and the
 * sky as it is outside; the chair holds the book you are reading now, and the
 * Red Book by the hearth keeps a copy of it all.
 */
import { useCallback, useEffect, useState } from 'react';

import { BookshelfPanel } from '@/components/bookshelf-panel';
import { ChairPanel } from '@/components/chair-panel';
import { Embers } from '@/components/embers';
import { HearthPanel, Rewrite } from '@/components/hearth-panel';
import { HearthGlow } from '@/components/scene/hearth-glow';
import { SceneToast, Toast } from '@/components/scene/scene-toast';
import { Hotspot, SceneOverlay, SceneView } from '@/components/scene/scene-view';
import { WindowBreeze } from '@/components/scene/window-breeze';
import { WindowPanel } from '@/components/window-panel';
import { BAG_END_RATIO, WindowView } from '@/components/window-view';
import { shireDate } from '@/data/shire-calendar';
import { lightAt } from '@/data/sky';
import { WORKS } from '@/data/works';
import { whenHistorySettles } from '@/hooks/use-back-guard';
import { useNow } from '@/hooks/use-now';
import { useJournal } from '@/state/journal';
import { dayOf } from '@/state/reading-days';

const BAG_END = require('../../assets/scenes/bag-end.webp');
/** What to say when the page has come back from a rewrite of the Red Book. */
const WORD = 'arda.word';

export default function ShireScene() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [chairOpen, setChairOpen] = useState(false);
  const [windowOpen, setWindowOpen] = useState(false);
  const { current } = useJournal();
  const now = useNow();
  const today = now ? dayOf(now) : null;
  const [toast, setToast] = useState<Toast | null>(null);

  const [hearthOpen, setHearthOpen] = useState(false);
  const say = useCallback((text: string) => setToast({ text, at: Date.now() }), []);

  // Reading a copy in changes every store at once, so the page is loaded anew. The
  // panel must be gone from the history first, or it would leave a step behind.
  const [rewrite, setRewrite] = useState<{ run: Rewrite; message: string } | null>(null);
  useEffect(() => {
    if (hearthOpen || !rewrite) return;
    whenHistorySettles(() => {
      setRewrite(null);
      rewrite.run().then(
        () => {
          sessionStorage.setItem(WORD, rewrite.message);
          window.location.reload();
        },
        () => say('The Red Book could not be read in. Nothing has been lost'),
      );
    });
  }, [hearthOpen, rewrite, say]);

  useEffect(() => {
    if (typeof sessionStorage === 'undefined') return;
    const word = sessionStorage.getItem(WORD);
    if (!word) return;
    sessionStorage.removeItem(WORD);
    say(word);
  }, [say]);

  // Coordinates tuned to the real Bag End art: shelves left, round window upper
  // right (a touch lower/centred), stone hearth lower left, armchair centre-right.
  const hotspots: Hotspot[] = [
    { id: 'bookshelf', x: 0.02, y: 0.13, w: 0.38, h: 0.39, name: 'The bookshelf', detail: 'Your reading log', onPress: () => setPanelOpen(true) },
    { id: 'window', x: 0.54, y: 0.24, w: 0.42, h: 0.26, name: 'The round window', detail: today ? shireDate(today) : 'The day in the Shire', onPress: () => setWindowOpen(true) },
    { id: 'hearth', x: 0.0, y: 0.53, w: 0.28, h: 0.29, name: 'The hearth', detail: 'The Red Book', onPress: () => setHearthOpen(true) },
    { id: 'chair', x: 0.42, y: 0.52, w: 0.55, h: 0.36, name: 'The reading chair', detail: WORKS.find((w) => w.id === current)?.title ?? 'What are you reading?', onPress: () => setChairOpen(true) },
  ];

  return (
    <SceneView
      region="shire"
      image={BAG_END}
      title="Bag End"
      subtitle="the Shire"
      hotspots={hotspots}
      zoomed={panelOpen || chairOpen || windowOpen || hearthOpen}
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
      <HearthPanel
        open={hearthOpen}
        onClose={() => setHearthOpen(false)}
        onRewrite={(run, message) => {
          setRewrite({ run, message });
          setHearthOpen(false);
        }}
      />
      <WindowPanel open={windowOpen} onClose={() => setWindowOpen(false)} now={now} today={today ?? '2000-01-01'} />
      <ChairPanel open={chairOpen} onClose={() => setChairOpen(false)} />
    </SceneView>
  );
}
