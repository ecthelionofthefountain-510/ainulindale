/**
 * The big paintings, and having them there in time. A painting shows its sketch
 * until it arrives; `Summon` asks for it in the page's own head, before any script
 * has run; and `fetchArt` brings pictures home before they are needed.
 */
import { Image } from 'expo-image';
import Head from 'expo-router/head';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, View, ViewStyle } from 'react-native';

import { Painted } from '@/data/paintings';

/** On the web an asset is an object with its address in it. */
function addressOf(image: number): string | null {
  const asset = image as unknown as { uri?: string };
  return Platform.OS === 'web' && typeof asset === 'object' ? (asset.uri ?? null) : null;
}

/** Belongs at the top of a screen, not inside anything that waits for a measurement. */
export function Summon({ of }: { of: Painted }) {
  const address = addressOf(of.image);
  if (!address) return null;
  return (
    <Head>
      <link rel="preload" as="image" href={address} fetchPriority="high" />
    </Head>
  );
}

/** One of the big paintings, filling its parent. */
export function Painting({ of, fit, onReady }: { of: Painted; fit: 'cover' | 'fill'; onReady?: () => void }) {
  const [arrived, setArrived] = useState(false);
  // The sketch is only in the way once the painting has faded in over it.
  const [covered, setCovered] = useState(false);
  useEffect(() => {
    if (!arrived) return;
    const timer = setTimeout(() => setCovered(true), FADE + 150);
    return () => clearTimeout(timer);
  }, [arrived]);

  return (
    <View style={[StyleSheet.absoluteFill, styles.frame]}>
      {Platform.OS === 'web' && !covered ? <View style={[styles.sketch, sketchStyle(of.sketch, fit)]} /> : null}
      <Image
        source={of.image}
        style={StyleSheet.absoluteFill}
        contentFit={fit}
        loading="eager"
        priority="high"
        transition={FADE}
        onLoad={() => {
          setArrived(true);
          onReady?.();
        }}
      />
    </View>
  );
}

/** How long the painting takes to come out of the mist, in ms. */
const FADE = 250;

const styles = StyleSheet.create({
  frame: { overflow: 'hidden' },
  // A little larger than the frame, for the blur would let the edges fade.
  sketch: { position: 'absolute', left: -24, right: -24, top: -24, bottom: -24 },
});

const sketchStyle = (sketch: string, fit: 'cover' | 'fill') =>
  ({
    backgroundImage: `url(${sketch})`,
    backgroundSize: fit === 'cover' ? 'cover' : '100% 100%',
    backgroundPosition: 'center',
    filter: 'blur(12px)',
  }) as unknown as ViewStyle;

const fetched = new Set<number>();

/** Brings pictures home ahead of time, each once. */
export function fetchArt(images: number[]) {
  if (Platform.OS !== 'web') return;
  // Not for someone who has asked their browser to spare their data.
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const wanted = images.filter((i) => !fetched.has(i));
  wanted.forEach((i) => fetched.add(i));
  const addresses = wanted.map(addressOf).filter((a) => a !== null);
  if (addresses.length > 0) Image.prefetch(addresses);
}
