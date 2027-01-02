/**
 * The Music of the Ainur where there is no canvas to draw it on: a single light in
 * the dark. The web has the whole of it, in music-sky.web.tsx.
 */
import type { RefObject } from 'react';
import { StyleSheet, View } from 'react-native';

import { Glow } from '@/components/glow';

export const MUSIC_ART = [require('../../assets/music/arda.webp') as number];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function MusicSky(_: { clock: RefObject<number>; still: boolean }) {
  return (
    <View style={[StyleSheet.absoluteFill, { alignItems: 'center', pointerEvents: 'none' }]}>
      <Glow style={{ width: 420, height: 420, marginTop: -60 }} color="#ffe9b4" />
    </View>
  );
}
