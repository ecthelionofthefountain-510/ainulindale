/**
 * The Ainulindalë — how the world was sung. It tells itself, verse by verse; press to
 * go on sooner. At its end it opens onto the Valar, and the lands they came down to.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, useReducedMotion } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MUSIC_ART, MusicSky } from '@/components/music-sky';
import { NextButton } from '@/components/next-button';
import { fetchArt } from '@/components/painting';
import { SoundCorner } from '@/components/sound-button';
import { WorldButton } from '@/components/world-button';
import { BEGINS, MUSIC_ENDS, stillOf, VERSES } from '@/data/music';
import { playCue } from '@/state/sound';
import { AppFonts } from '@/theme/fonts';

const LAST = VERSES.length - 1;
/** How much faster the tale runs when you have pressed on. */
const HASTE = 16;

export default function MusicScreen() {
  const router = useRouter();
  const still = useReducedMotion();
  const [verse, setVerse] = useState(0);
  const [over, setOver] = useState(false);
  /** The seconds of the tale, and where it is hurrying to, if it is. */
  const clock = useRef(0);
  const goal = useRef<number | null>(null);
  const told = useRef(0);

  useEffect(() => fetchArt(MUSIC_ART), []);

  useEffect(() => {
    let frame = 0;
    let before = 0;
    const tell = (ms: number) => {
      // A page that has been asleep goes on from where it was.
      const passed = before ? Math.min(0.05, (ms - before) / 1000) : 0;
      before = ms;
      if (still) {
        clock.current = stillOf(told.current);
      } else if (goal.current !== null) {
        const left = goal.current - clock.current;
        const stride = passed * HASTE;
        if (Math.abs(left) <= stride) {
          clock.current = goal.current;
          goal.current = null;
        } else clock.current += Math.sign(left) * stride;
      } else {
        clock.current = Math.min(MUSIC_ENDS, clock.current + passed);
        const now = BEGINS.findLastIndex((at, i) => i <= LAST && at <= clock.current);
        if (now !== told.current) {
          told.current = now;
          setVerse(now);
        }
        if (clock.current >= MUSIC_ENDS - 3) setOver(true);
      }
      frame = requestAnimationFrame(tell);
    };
    frame = requestAnimationFrame(tell);
    return () => cancelAnimationFrame(frame);
  }, [still]);

  const { text, cue, loud } = VERSES[verse];
  useEffect(() => {
    if (cue) playCue(cue);
  }, [cue]);

  const turnTo = (next: number) => {
    if (next < 0) return;
    if (next > LAST) {
      goal.current = MUSIC_ENDS;
      setOver(true);
      return;
    }
    told.current = next;
    goal.current = BEGINS[next];
    setVerse(next);
    setOver(still && next === LAST);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" animated />
      <MusicSky clock={clock} still={still} />
      {/* The whole sky is the button; the arrows below say the same aloud. */}
      <Pressable style={StyleSheet.absoluteFill} onPress={() => turnTo(verse + 1)} accessible={false} tabIndex={-1} />

      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>Ainulindalë</Text>
        <Text style={styles.subtitle}>the Music of the Ainur</Text>
      </SafeAreaView>
      <SoundCorner />

      <SafeAreaView edges={['bottom']} style={styles.foot}>
        <View style={styles.words} accessibilityLiveRegion="polite">
          <Animated.View
            key={verse}
            entering={FadeIn.duration(900).delay(250).easing(Easing.out(Easing.quad))}
            exiting={FadeOut.duration(250)}
            style={styles.verse}>
            <Text style={[styles.line, loud && styles.loud]}>{text}</Text>
          </Animated.View>
        </View>

        <View style={styles.row}>
          <Arrow icon="chevron-left" label="Earlier" off={verse === 0} onPress={() => turnTo(verse - 1)} />
          <View style={styles.dots}>
            {VERSES.map((v, i) => (
              <View key={v.text} style={[styles.dot, i <= verse && styles.dotTold, i === verse && styles.dotNow]} />
            ))}
          </View>
          <Arrow icon="chevron-right" label="Later" off={verse === LAST && over} onPress={() => turnTo(verse + 1)} />
        </View>

        <View style={styles.ways}>
          <WorldButton />
          {over ? <NextButton to="The Valar" onPress={() => router.replace('/valar')} /> : null}
        </View>
      </SafeAreaView>
    </View>
  );
}

function Arrow({ icon, label, off, onPress }: { icon: 'chevron-left' | 'chevron-right'; label: string; off: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={off}
      style={[styles.arrow, off && { opacity: 0.25 }]}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: off }}>
      <MaterialCommunityIcons name={icon} size={28} color="#f2dc9c" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#03040c', overflow: 'hidden' },
  header: { alignItems: 'center', paddingTop: 10, pointerEvents: 'none' },
  title: { fontFamily: AppFonts.displayItalic, fontSize: 34, color: '#fdf3dc', letterSpacing: 0.5, textShadowColor: 'rgba(3,4,12,0.9)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 12 },
  subtitle: { fontFamily: AppFonts.bodyItalic, fontSize: 15, color: '#e6dcc2', textShadowColor: 'rgba(3,4,12,0.9)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 10 },

  foot: { position: 'absolute', left: 0, right: 0, bottom: 0, alignItems: 'center', paddingBottom: 16, pointerEvents: 'box-none' },
  words: { width: '88%', maxWidth: 480, height: 138, pointerEvents: 'none' },
  // Stands on the arrows, however many lines there are.
  verse: { position: 'absolute', left: 0, right: 0, bottom: 8 },
  line: {
    textAlign: 'center',
    fontFamily: AppFonts.displayItalic,
    fontSize: 24,
    lineHeight: 30,
    color: '#fdf3dc',
    textShadowColor: 'rgba(3,4,12,0.95)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  loud: { fontSize: 44, lineHeight: 54 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  arrow: { width: 48, height: 44, alignItems: 'center', justifyContent: 'center' },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 9, pointerEvents: 'none' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(195,213,251,0.35)' },
  dotTold: { backgroundColor: '#f2dc9c' },
  dotNow: { width: 10, height: 10, borderRadius: 5 },
  ways: { minHeight: 46, marginTop: 8, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, pointerEvents: 'box-none' },
});
