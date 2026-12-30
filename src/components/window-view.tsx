/**
 * What the hour does to the view from Bag End's window: dusk and night painted
 * over the panes, and the moon as it stands tonight. Lay it over the painting of
 * the room, in a box of the painting's shape.
 */
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { lightAt, moonAt } from '@/data/sky';

const DUSK = require('../../assets/scenes/window-dusk.webp');
const NIGHT = require('../../assets/scenes/window-night.webp');
const MOON = require('../../assets/scenes/moon.webp');

/** The painting's own pixels. */
const ROOM = { w: 768, h: 1376 };
export const BAG_END_RATIO = ROOM.w / ROOM.h;

const on = (x: number, y: number, w: number, h: number) =>
  ({
    position: 'absolute',
    left: `${(x / ROOM.w) * 100}%`,
    top: `${(y / ROOM.h) * 100}%`,
    width: `${(w / ROOM.w) * 100}%`,
    height: `${(h / ROOM.h) * 100}%`,
  }) as const;

/** The pictures the window needs at this hour. */
export function windowArt(now: Date): number[] {
  const light = lightAt(now);
  return light === 'night' ? [NIGHT, MOON] : light === 'dusk' ? [DUSK] : [];
}

export function WindowView({ now }: { now: Date | null }) {
  const light = now ? lightAt(now) : 'day';
  if (!now || light === 'day') return null;
  const { phase } = moonAt(now);
  return (
    <>
      <Image source={light === 'night' ? NIGHT : DUSK} style={on(420, 310, 348, 380)} contentFit="fill" loading="eager" transition={250} />
      {/* In the left pane: a tall screen cuts off the right one. */}
      {light === 'night' && phase > 0 ? (
        <View style={[on(536, 370, 56, 56), styles.moon]}>
          <Image source={MOON} style={[styles.phases, { left: `${-phase * 100}%` }]} contentFit="fill" loading="eager" />
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  moon: { overflow: 'hidden' },
  // All eight phases in a row; the box shows one.
  phases: { position: 'absolute', top: 0, width: '800%', height: '100%' },
});
