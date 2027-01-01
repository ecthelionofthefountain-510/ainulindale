/**
 * The Valaquenta — the Valar, the Maiar and the Enemies, each a light in a sky of
 * its own. Press one and it tells who it is.
 */
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { NextButton } from '@/components/next-button';
import { fetchArt } from '@/components/painting';
import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { SoundCorner } from '@/components/sound-button';
import { WorldButton } from '@/components/world-button';
import { PAINTINGS } from '@/data/paintings';
import { Order, Power, SKIES, Sky } from '@/data/valar';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const GLOW = require('../../assets/glow.png') as number;
const t = getRegion('ainur');
const GROUND = '#0b1029';

/** Far stars: x, y and size. */
const STARS = Array.from({ length: 110 }, (_, i) => [(i * 0.6180339) % 1, (i * 0.7548776) % 1, 0.8 + ((i * 7) % 5) * 0.35]);

export default function ValarScreen() {
  const router = useRouter();
  const still = useReducedMotion();
  const [order, setOrder] = useState<Order>('valar');
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);
  // `power` outlives `open` so the sheet keeps its words while it falls away.
  const [power, setPower] = useState<Power>(SKIES[0].powers[0]);
  const [open, setOpen] = useState(false);
  const sky = SKIES.find((s) => s.id === order) ?? SKIES[0];

  const beat = useSharedValue(0);
  const dread = useSharedValue(0);
  useEffect(() => {
    fetchArt([PAINTINGS.lamps.image]);
    if (!still) beat.value = withRepeat(withTiming(1, { duration: 6000, easing: Easing.linear }), -1, false);
  }, [beat, still]);
  useEffect(() => {
    dread.value = withTiming(order === 'enemies' ? 1 : 0, { duration: 1100 });
  }, [dread, order]);
  const dreadStyle = useAnimatedStyle(() => ({ opacity: dread.value }));

  return (
    <View style={styles.root}>
      <StatusBar style="light" animated />
      <LinearGradient colors={['#04050f', '#0c1434', '#142050', '#070a1c']} locations={[0, 0.35, 0.65, 1]} style={StyleSheet.absoluteFill} />
      <Animated.View style={[StyleSheet.absoluteFill, styles.quiet, dreadStyle]}>
        <LinearGradient colors={['#050308', '#1c0a10', '#35110c', '#0a0508']} locations={[0, 0.35, 0.7, 1]} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <View style={[StyleSheet.absoluteFill, styles.quiet]}>
        {STARS.map(([x, y, size]) => (
          <View key={x} style={[styles.star, { left: `${x * 100}%`, top: `${y * 100}%`, width: size, height: size }]} />
        ))}
      </View>

      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>Valaquenta</Text>
        <Text style={styles.subtitle}>{sky.note}</Text>
      </SafeAreaView>

      <View style={styles.sky} onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
        {box ? (
          <Constellation
            key={sky.id}
            sky={sky}
            width={box.width}
            height={box.height}
            beat={beat}
            onOpen={(p) => {
              setPower(p);
              setOpen(true);
            }}
          />
        ) : null}
      </View>

      <SafeAreaView edges={['bottom']} style={styles.foot}>
        <View style={styles.bar} accessibilityRole="tablist">
          {SKIES.map((s) => {
            const here = s.id === order;
            return (
              <Pressable
                key={s.id}
                onPress={() => setOrder(s.id)}
                style={({ pressed }) => [styles.tab, here && styles.here, pressed && { opacity: 0.7 }]}
                accessibilityRole="tab"
                accessibilityState={{ selected: here }}
                aria-selected={here}>
                <Text style={[styles.tabText, here && styles.tabHere]}>{s.name}</Text>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.ways}>
          <WorldButton />
          <NextButton to="The Lamps" onPress={() => router.replace('/lamps')} />
        </View>
      </SafeAreaView>
      <SoundCorner />

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        closeLabel="Back to the sky"
        heightRatio={power.art ? 0.76 : 0.56}
        style={regionSheetStyle(t, GROUND)}
        header={<SheetHeader theme={t} title={power.name} tagline={power.tagline} accent={power.glow} onClose={() => setOpen(false)} spacing={12} />}>
        <ScrollView key={power.id} contentContainerStyle={styles.lore} showsVerticalScrollIndicator={false}>
          {power.art ? <Image source={power.art} style={styles.art} contentFit="cover" transition={250} /> : null}
          {power.lore.map((text) => (
            <Text key={text} style={styles.loreText}>
              {text}
            </Text>
          ))}
        </ScrollView>
      </Sheet>
    </View>
  );
}

/** One of the three skies, its lights coming out one by one. */
function Constellation({
  sky,
  width: full,
  height,
  beat,
  onOpen,
}: {
  sky: Sky;
  width: number;
  height: number;
  beat: SharedValue<number>;
  onOpen: (power: Power) => void;
}) {
  const appear = useSharedValue(0);
  useEffect(() => {
    appear.value = withTiming(1, { duration: 1500, easing: Easing.out(Easing.quad) });
  }, [appear]);
  const bonds = useAnimatedStyle(() => ({ opacity: interpolate(appear.value, [0, 0.6, 1], [0, 0, 1]) }));

  // On a wide screen the lights keep together in the middle.
  const width = Math.min(full, height * 1.25);
  const left = (full - width) / 2;
  const of = (id: string) => sky.powers.find((p) => p.id === id) as Power;
  return (
    <View style={{ position: 'absolute', left, width, height }}>
      <Animated.View style={[StyleSheet.absoluteFill, styles.quiet, bonds]}>
        {sky.bonds.map(([a, b]) => {
          const from = of(a);
          const to = of(b);
          const dx = (to.x - from.x) * width;
          const dy = (to.y - from.y) * height;
          const long = Math.hypot(dx, dy);
          return (
            <LinearGradient
              key={a + b}
              colors={[from.glow, to.glow]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                position: 'absolute',
                left: ((from.x + to.x) / 2) * width - long / 2,
                top: ((from.y + to.y) / 2) * height - 0.5,
                width: long,
                height: 1,
                opacity: 0.5,
                transform: [{ rotate: `${Math.atan2(dy, dx)}rad` }],
              }}
            />
          );
        })}
      </Animated.View>
      {sky.powers.map((p, i) => (
        <Star key={p.id} power={p} order={i} x={p.x * width} y={p.y * height} beat={beat} onPress={() => onOpen(p)} />
      ))}
    </View>
  );
}

function Star({ power, order, x, y, beat, onPress }: { power: Power; order: number; x: number; y: number; beat: SharedValue<number>; onPress: () => void }) {
  const size = 92 * (power.size ?? 1);
  // From faint to full, and never from nothing: it must be there even if nothing moves.
  const kindle = useSharedValue(0.25);
  useEffect(() => {
    kindle.value = withDelay(order * 70, withTiming(1, { duration: 900, easing: Easing.out(Easing.quad) }));
  }, [kindle, order]);
  const glow = useAnimatedStyle(() => {
    const turn = (beat.value + order * 0.37) * Math.PI * 2;
    return { opacity: kindle.value * (0.85 + 0.15 * Math.sin(turn)), transform: [{ scale: kindle.value * (1 + 0.07 * Math.sin(turn)) }] };
  });
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.power, { left: x - 42, top: y - 24 }, pressed && { opacity: 0.7 }]}
      accessibilityRole="button"
      accessibilityLabel={`${power.name}, ${power.tagline}`}>
      <Animated.View style={[{ position: 'absolute', left: 42 - size / 2, top: 24 - size / 2, width: size, height: size }, styles.quiet, glow]}>
        <Image source={GLOW} style={StyleSheet.absoluteFill} contentFit="fill" tintColor={power.glow} />
        <Image source={GLOW} style={styles.core} contentFit="fill" tintColor="#ffffff" />
      </Animated.View>
      <Text style={styles.name}>{power.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#04050f', overflow: 'hidden' },
  quiet: { pointerEvents: 'none' },
  star: { position: 'absolute', borderRadius: 2, backgroundColor: 'rgba(222,232,255,0.55)' },

  header: { alignItems: 'center', paddingTop: 10, pointerEvents: 'none' },
  title: { fontFamily: AppFonts.displayItalic, fontSize: 34, color: '#fdf3dc', letterSpacing: 0.5 },
  subtitle: {
    fontFamily: AppFonts.bodyItalic,
    fontSize: 15,
    lineHeight: 20,
    // The same for all three, or the sky would jump.
    minHeight: 60,
    color: '#cfd6ee',
    textAlign: 'center',
    maxWidth: 440,
    paddingHorizontal: 24,
    marginTop: 2,
  },

  sky: { flex: 1 },
  power: { position: 'absolute', width: 84, minHeight: 58, alignItems: 'center' },
  core: { position: 'absolute', left: '32%', top: '32%', width: '36%', height: '36%' },
  name: {
    marginTop: 37,
    fontFamily: AppFonts.displayMedium,
    fontSize: 17,
    lineHeight: 20,
    color: '#f6efdc',
    textShadowColor: 'rgba(3,4,12,0.95)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },

  foot: { alignItems: 'center', gap: 12, paddingBottom: 16, paddingTop: 6 },
  bar: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 26,
    backgroundColor: 'rgba(20,26,58,0.9)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#8fa0dc',
  },
  tab: { minHeight: 44, minWidth: 104, paddingHorizontal: 12, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  here: { backgroundColor: '#dbe4fb' },
  tabText: { fontFamily: AppFonts.displayMedium, fontSize: 17, color: '#dbe4fb' },
  tabHere: { color: '#141a3a' },
  ways: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },

  lore: { gap: 14, paddingBottom: 40, width: '100%', maxWidth: 560, alignSelf: 'center' },
  art: { width: '100%', aspectRatio: 1.75, borderRadius: 14, borderWidth: 1, borderColor: t.border },
  loreText: { fontFamily: AppFonts.body, fontSize: 17, lineHeight: 25, color: t.text },
});
