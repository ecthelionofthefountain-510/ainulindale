/**
 * Moria — first the West-gate by moonlight, where the Doors of Durin open to one
 * word; then the great hall behind it, with a stone to carve in runes and a well
 * that it is better not to drop things into. Once you have spoken the word the
 * doors know you, and a touch is enough.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { DurinsDoor, MORIA_RATIO, SWING } from '@/components/durins-door';
import { Embers } from '@/components/embers';
import { MoriaHall } from '@/components/moria-hall';
import { fetchArt } from '@/components/painting';
import { PasswordPanel } from '@/components/password-panel';
import { RunesPanel } from '@/components/runes-panel';
import { SceneToast, Toast } from '@/components/scene/scene-toast';
import { Hotspot, SceneOverlay, SceneView } from '@/components/scene/scene-view';
import { PAINTINGS } from '@/data/paintings';
import { hasRunes } from '@/data/runes';
import { changeMoria, useMoria } from '@/state/moria';
import { playCue } from '@/state/sound';

/** From the word until you stand inside. */
const PASSAGE = SWING + 1100;

export default function MoriaScene() {
  const { spoken, carving } = useMoria();
  const [asking, setAsking] = useState(false);
  const [opening, setOpening] = useState(false);
  const [inside, setInside] = useState(false);
  const [stoneOpen, setStoneOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [stirred, setStirred] = useState(0);
  const drops = useRef(0);
  const falling = useRef(false);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (ms: number, run: () => void) => timers.current.push(setTimeout(run, ms));
  useEffect(() => {
    const waiting = timers.current;
    fetchArt([PAINTINGS.moriaHall.image]);
    return () => waiting.forEach(clearTimeout);
  }, []);

  // The dark of the stair, between the one place and the other.
  const dark = useSharedValue(0);
  const darkStyle = useAnimatedStyle(() => ({ opacity: dark.value }));

  const openDoors = () => {
    if (opening) return;
    setAsking(false);
    setOpening(true);
    changeMoria({ spoken: true });
    playCue('doors');
    dark.value = withDelay(PASSAGE - 700, withTiming(1, { duration: 650, easing: Easing.in(Easing.quad) }));
    later(PASSAGE, () => {
      setInside(true);
      dark.value = withDelay(250, withTiming(0, { duration: 1500, easing: Easing.out(Easing.quad) }));
    });
  };

  const say = (text: string) => setToast({ text, at: Date.now() });
  const hush = useCallback(() => setToast(null), []);

  const dropStone = () => {
    if (falling.current) return;
    falling.current = true;
    const nth = ++drops.current;
    say('You let a stone fall. You count, and go on counting.');
    later(3000, () => {
      playCue('plunk');
      say('Far down, it strikes water.');
    });
    if (nth === 1) later(3200, () => (falling.current = false));
    else if (nth === 2) {
      later(6200, () => {
        playCue('knock');
        say('Tom-tap, tap-tom. Something down there is knocking.');
        falling.current = false;
      });
    } else {
      later(6000, () => {
        playCue('drums');
        setStirred((n) => n + 1);
        say('A red light moves under the arch. That was perhaps one stone too many.');
      });
      later(11500, () => (falling.current = false));
    }
  };

  const gate: Hotspot[] = opening
    ? []
    : [
        {
          id: 'doors', x: 0.2, y: 0.32, w: 0.6, h: 0.515, foot: true,
          name: 'The silver doors',
          detail: spoken ? 'They know you' : 'Speak the word',
          onPress: () => (spoken ? openDoors() : setAsking(true)),
        },
      ];
  const hall: Hotspot[] = [
    {
      id: 'stone', x: 0.1, y: 0.655, w: 0.58, h: 0.175, foot: true,
      name: 'The carving stone',
      detail: hasRunes(carving) ? 'Your runes' : 'Carve your name',
      onPress: () => setStoneOpen(true),
    },
    { id: 'well', x: 0.69, y: 0.725, w: 0.31, h: 0.15, foot: true, name: 'The well', detail: 'Drop a stone', onPress: dropStone },
  ];

  return (
    <>
      <SceneView
        region="moria"
        image={inside ? PAINTINGS.moriaHall : PAINTINGS.moriaGate}
        title={inside ? 'Moria' : 'The West-gate'}
        subtitle={inside ? 'the Black Pit' : 'the Doors of Durin, Lord of Moria'}
        hotspots={inside ? hall : gate}
        zoomed={asking || opening !== inside || stoneOpen}
        onImage={{
          ratio: MORIA_RATIO,
          children: inside ? <MoriaHall carving={carving} stirred={stirred} /> : <DurinsDoor open={opening} />,
        }}
        overlays={
          <SceneOverlay>
            <Embers count={inside ? 14 : 8} color="rgba(190,215,245,0.5)" />
          </SceneOverlay>
        }>
        <SceneToast toast={toast} onDone={hush} />
        <PasswordPanel open={asking} onClose={() => setAsking(false)} onSpoken={openDoors} />
        <RunesPanel open={stoneOpen} onClose={() => setStoneOpen(false)} />
      </SceneView>
      <Animated.View style={[StyleSheet.absoluteFill, styles.dark, darkStyle]} />
    </>
  );
}

const styles = StyleSheet.create({
  dark: { backgroundColor: '#020306', pointerEvents: 'none' },
});
