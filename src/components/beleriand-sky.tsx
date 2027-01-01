/**
 * What there is to see in Beleriand through the war: the ring around Angband and how
 * it broke, the cities burning one by one, the Silmaril on its way, and the sea that
 * takes it all. Fills the chart; everything follows from the moment, `at`.
 */
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';

import { AWAY, Battle, Host, Hosts, Spot } from '@/components/hosts';
import {
  BELERIAND,
  BELERIAND_MOMENTS,
  DORIATH,
  DRAGON,
  EOL,
  FLAME,
  GONDOLIN,
  HAVENS,
  HIDDEN,
  JEWEL,
  NARGOTHROND,
  SIEGE,
  SUNK,
  TEARS,
  WRATH,
} from '@/data/beleriand';

const GLOW = require('../../assets/glow.png') as number;
/** The sea, higher each time. */
const SEAS = [
  require('../../assets/first-age/sea/low.webp') as number,
  require('../../assets/first-age/sea/half.webp') as number,
  require('../../assets/first-age/sea/deep.webp') as number,
];
export const BELERIAND_ART = SEAS;

const GATE: Spot = [800, 405];
/** Where you can still be seen, below the name of the place. */
const BEFORE_GATE: Spot = [752, 492];
const CITY: Spot = [598, 605];
const CAVES: Spot = [812, 835];
const NAROG: Spot = [428, 1020];
const MOUTH: Spot = [255, 1185];
const PINES: Spot = [430, 405];
const MITHRIM: Spot = [255, 470];

const HOSTS: Host[] = [
  // The ring around Angband.
  {
    id: 'fingolfin',
    color: '#8fbcff',
    count: 8,
    size: 24,
    wide: 16,
    stages: [
      { from: SIEGE, to: [630, 470], via: [420, 500] },
      { from: FLAME, to: MITHRIM, wait: 1800 },
      { from: TEARS, to: [690, 470], via: [460, 500] },
      AWAY(NARGOTHROND, [690, 470]),
    ],
  },
  {
    id: 'maedhros',
    color: '#ff9a5a',
    count: 7,
    size: 24,
    wide: 15,
    stages: [
      { from: SIEGE, to: [880, 480] },
      { from: FLAME, to: [875, 520] },
      { from: TEARS, to: [850, 470], wait: 800 },
      { from: NARGOTHROND, to: [985, 1060] },
      { from: DORIATH, to: [850, 850], wait: 2600 },
      { from: GONDOLIN, to: [985, 1060] },
      { from: HAVENS, to: [300, 1165], via: [640, 1200] },
      AWAY(WRATH, [300, 1165]),
    ],
  },
  {
    id: 'finarfin',
    color: '#ffe08a',
    count: 5,
    size: 24,
    wide: 15,
    stages: [{ from: SIEGE, to: [520, 430] }, AWAY(FLAME, [520, 430], undefined, 1500)],
  },
  // To the cities that no one is to find.
  {
    id: 'turgon',
    color: '#ffffff',
    count: 9,
    size: 22,
    wide: 10,
    stages: [
      { from: SIEGE, to: [135, 585] },
      { from: HIDDEN, to: CITY, via: [330, 720] },
      { from: TEARS, to: [690, 520], via: [700, 640], wait: 1600 },
      { from: NARGOTHROND, to: CITY },
      { from: GONDOLIN, to: [420, 860], wait: 3000 },
      { from: HAVENS, to: MOUTH },
      AWAY(WRATH, MOUTH),
    ],
  },
  {
    id: 'finrod',
    color: '#d8b0ff',
    count: 6,
    size: 22,
    wide: 10,
    stages: [AWAY(SIEGE, [560, 500]), { from: HIDDEN, to: NAROG, via: [470, 760] }, AWAY(NARGOTHROND, NAROG, undefined, 3200)],
  },
  // Eöl's wood: the mother, the son, and he who came after them.
  {
    id: 'eol',
    color: '#c090ff',
    count: 3,
    size: 30,
    wide: 16,
    stages: [AWAY(SIEGE, [1003, 660]), { from: DRAGON, to: [1003, 660] }, { from: EOL, to: CITY, via: [860, 540] }, AWAY(FLAME, CITY)],
  },
  {
    id: 'hador',
    color: '#ffc040',
    count: 6,
    size: 22,
    wide: 12,
    stages: [
      AWAY(SIEGE, [1060, 1150]),
      { from: EOL, to: [215, 500], via: [560, 1000] },
      { from: TEARS, to: [610, 500] },
      AWAY(NARGOTHROND, [610, 500]),
    ],
  },
  {
    id: 'dwarves',
    color: '#ffa030',
    count: 6,
    size: 24,
    wide: 12,
    stages: [
      AWAY(SIEGE, [1025, 965]),
      { from: TEARS, to: [800, 500], via: [930, 640] },
      AWAY(NARGOTHROND, [1025, 965]),
      { from: DORIATH, to: CAVES },
      AWAY(GONDOLIN, [1025, 965]),
    ],
  },
  // What comes out of Angband.
  {
    id: 'orcs',
    color: '#ff3c1e',
    count: 16,
    size: 28,
    wide: 17,
    stages: [
      AWAY(SIEGE, [770, 440], undefined, 2600),
      AWAY(HIDDEN, GATE),
      { from: FLAME, to: [560, 460] },
      { from: TEARS, to: [750, 445] },
      { from: NARGOTHROND, to: [470, 960], via: [330, 620] },
      { from: DORIATH, to: [560, 760] },
      { from: GONDOLIN, to: [610, 620], wait: 400 },
      { from: HAVENS, to: [560, 840] },
      { from: WRATH, to: [800, 430] },
      AWAY(SUNK, GATE),
    ],
  },
  {
    id: 'fire',
    color: '#ff8a1a',
    count: 10,
    size: 62,
    wide: 46,
    stages: [AWAY(SIEGE, GATE), { from: FLAME, to: [570, 450] }, AWAY(JEWEL, [570, 450])],
  },
  {
    id: 'glaurung',
    color: '#ffb400',
    count: 1,
    size: 84,
    wide: 0,
    stages: [
      AWAY(SIEGE, GATE),
      { from: DRAGON, to: [690, 500] },
      AWAY(EOL, GATE),
      { from: FLAME, to: [640, 480], wait: 900 },
      AWAY(JEWEL, GATE),
      { from: TEARS, to: [815, 480], wait: 1500 },
      { from: NARGOTHROND, to: NAROG, via: [330, 620], wait: 700 },
      AWAY(DORIATH, [500, 900]),
    ],
  },
  {
    id: 'dragons',
    color: '#ff5a10',
    count: 6,
    size: 52,
    wide: 34,
    stages: [AWAY(SIEGE, GATE), { from: GONDOLIN, to: [590, 570], wait: 200 }, AWAY(HAVENS, GATE), { from: WRATH, to: [720, 500], wait: 2200 }, AWAY(SUNK, GATE)],
  },
  // He rides alone.
  { id: 'king', color: '#bfe0ff', count: 1, size: 56, wide: 0, stages: [AWAY(SIEGE, MITHRIM), { from: FLAME, to: BEFORE_GATE, via: [520, 560], wait: 4200 }, AWAY(JEWEL, BEFORE_GATE)] },
  {
    id: 'lovers',
    color: '#ffd0e4',
    count: 2,
    size: 34,
    wide: 14,
    stages: [AWAY(SIEGE, CAVES), { from: JEWEL, to: BEFORE_GATE, via: [560, 620], wait: 300 }, { from: TEARS, to: [930, 1120] }, AWAY(DORIATH, [930, 1120])],
  },
  {
    id: 'silmaril',
    color: '#fffbe8',
    count: 1,
    size: 76,
    wide: 0,
    stages: [
      AWAY(SIEGE, BEFORE_GATE),
      { from: JEWEL, to: CAVES, wait: 5600 },
      { from: DORIATH, to: MOUTH, via: [560, 1150], wait: 3600 },
      { from: HAVENS, to: [-60, 1010], wait: 3200 },
      { from: WRATH, to: [800, 265], via: [300, 180], wait: 4200 },
      // The evening star.
      { from: SUNK, to: [520, 640], via: [500, 250], wait: 5200 },
    ],
  },
  {
    id: 'valinor',
    color: '#fff0b0',
    count: 16,
    size: 30,
    wide: 17,
    stages: [AWAY(SIEGE, [-90, 820]), { from: WRATH, to: [690, 470], via: [330, 620] }, AWAY(SUNK, [-90, 820])],
  },
];

/** Where there is fighting, and when. */
const BATTLES: { spot: Spot; when: number; size: number; wait: number }[] = [
  { spot: [740, 455], when: SIEGE, size: 220, wait: 1500 },
  { spot: [560, 440], when: FLAME, size: 460, wait: 900 },
  { spot: [720, 480], when: TEARS, size: 330, wait: 3200 },
  { spot: NAROG, when: NARGOTHROND, size: 260, wait: 3600 },
  { spot: CAVES, when: DORIATH, size: 260, wait: 2800 },
  { spot: CITY, when: GONDOLIN, size: 330, wait: 2600 },
  { spot: [262, 1165], when: HAVENS, size: 200, wait: 3000 },
  { spot: [770, 400], when: WRATH, size: 520, wait: 3200 },
];

/** What has burned, and from when it lies in ashes. */
const ASHES: { spot: Spot; from: number; w: number; h: number }[] = [
  { spot: [650, 455], from: FLAME, w: 560, h: 190 },
  { spot: PINES, from: FLAME, w: 460, h: 330 },
  { spot: [150, 820], from: NARGOTHROND, w: 280, h: 200 },
  { spot: NAROG, from: NARGOTHROND, w: 300, h: 240 },
  { spot: CAVES, from: DORIATH, w: 380, h: 280 },
  { spot: CITY, from: GONDOLIN, w: 380, h: 280 },
  { spot: [800, 360], from: WRATH, w: 520, h: 300 },
];

export function BeleriandSky({ at, width, height }: { at: number; width: number; height: number }) {
  const still = useReducedMotion();
  const beat = useSharedValue(0.2);
  const shadow = useSharedValue(BELERIAND_MOMENTS[at].shadow);

  useEffect(() => {
    if (!still) beat.value = withRepeat(withTiming(1.2, { duration: 9000, easing: Easing.linear }), -1, false);
  }, [beat, still]);
  useEffect(() => {
    shadow.value = withTiming(BELERIAND_MOMENTS[at].shadow, { duration: still ? 300 : 2400 });
  }, [at, still, shadow]);

  const scale = width / BELERIAND.w;
  const reach = 2500 * scale;
  const shadowStyle = useAnimatedStyle(() => ({ opacity: Math.min(1, shadow.value * 1.1), transform: [{ scale: 0.3 + 0.7 * shadow.value }] }));
  // Always a little dusk, or the lights would be lost on the bright parchment.
  const dimStyle = useAnimatedStyle(() => ({ opacity: 0.16 + shadow.value * 0.22 }));

  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', pointerEvents: 'none' }]}>
      {ASHES.map((a) => (
        <Ashes key={`${a.spot}`} here={at >= a.from && at < SUNK} late={at === a.from}
          box={{ left: (a.spot[0] - a.w / 2) * scale, top: (a.spot[1] - a.h / 2) * scale, width: a.w * scale, height: a.h * scale }} />
      ))}
      {SEAS.map((sea, i) => (
        <Sea key={sea} art={sea} up={at === SUNK} wait={still ? 0 : i * 2300} />
      ))}

      <Animated.View style={[styles.dim, dimStyle]} />
      <Animated.View
        style={[{ position: 'absolute', left: GATE[0] * scale - reach / 2, top: GATE[1] * scale - reach / 2, width: reach, height: reach }, shadowStyle]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#14060a" />
      </Animated.View>

      {BATTLES.map((b) => (
        <Battle key={b.when} on={at === b.when} wait={still ? 0 : b.wait} beat={beat} x={b.spot[0] * scale} y={b.spot[1] * scale} size={b.size * scale} />
      ))}
      <Hosts hosts={HOSTS} at={at} beat={beat} scale={scale} still={still} />
    </View>
  );
}

function Ashes({ here, late, box }: { here: boolean; late: boolean; box: { left: number; top: number; width: number; height: number } }) {
  const burnt = useSharedValue(here ? 1 : 0);
  useEffect(() => {
    burnt.value = withDelay(late ? 3800 : 0, withTiming(here ? 1 : 0, { duration: 1800 }));
  }, [here, late, burnt]);
  const style = useAnimatedStyle(() => ({ opacity: 0.85 * burnt.value }));
  return (
    <Animated.View style={[{ position: 'absolute', ...box }, style]}>
      <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor="#170d09" />
    </Animated.View>
  );
}

function Sea({ art, up, wait }: { art: number; up: boolean; wait: number }) {
  const tide = useSharedValue(up ? 1 : 0);
  useEffect(() => {
    // It comes slowly, one shore at a time, and is gone at once if you turn back the years.
    tide.value = up ? withDelay(wait, withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.quad) })) : withTiming(0, { duration: 700 });
  }, [up, wait, tide]);
  const style = useAnimatedStyle(() => ({ opacity: tide.value }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, style]}>
      <Image source={art} style={StyleSheet.absoluteFill} contentFit="fill" />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dim: { ...StyleSheet.absoluteFill, backgroundColor: '#12060c' },
});
