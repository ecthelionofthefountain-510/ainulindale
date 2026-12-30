/**
 * SceneView — the heart of the "living wallpaper" navigation. A region is a
 * place you stand inside: a full-bleed image (or placeholder art) with animated
 * light layers on top (a breathing hearth, drifting motes) and hotspots over
 * objects that act as the buttons, each with a quiet caption. No tab bar — you came here from
 * the map, and "the map" chip takes you back. The image is held at a slight zoom
 * so real art has bleed at the edges; the "living" feel comes from the ambient
 * light overlays, not from tilting the phone.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ReactNode, useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Painting, Summon } from '@/components/painting';
import { Painted } from '@/data/paintings';
import { useBackGuard } from '@/hooks/use-back-guard';
import { AppFonts } from '@/theme/fonts';
import { Vignette } from '@/components/vignette';
import { getRegion, RegionKey } from '@/theme/regions';

/** How much the world image is zoomed, leaving bleed room at the edges for real art. */
const WORLD_SCALE = 1.08;

/** A tappable region over an object in the scene. Coords are fractions of the stage. */
export interface Hotspot {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** The object itself, e.g. "The great hall". */
  name: string;
  /** What it opens, in a few words. */
  detail?: string;
  /** Not built yet: the caption is dimmed and says so. */
  soon?: boolean;
  onPress: () => void;
}

export function SceneView({
  region,
  image,
  placeholder,
  hotspots,
  title,
  subtitle,
  overlays,
  onImage,
  zoomed = false,
  children,
}: {
  region: RegionKey;
  image?: Painted;
  /** Stand-in art shown until `image` lands. Defaults to a Bag End style block-out. */
  placeholder?: ReactNode;
  hotspots: Hotspot[];
  title: string;
  subtitle?: string;
  overlays?: ReactNode;
  /** Something painted onto the image itself: gets a box of the image's shape, and moves with it. */
  onImage?: { ratio: number; children: ReactNode };
  /** When a panel is open, push the world in a little — "closing in" on the object. */
  zoomed?: boolean;
  children?: ReactNode;
}) {
  const t = getRegion(region);
  const router = useRouter();

  // Arriving in a place feels like rushing in: the world lands from an over-zoom
  // and the chrome settles a beat later, so you "travel into" the scene.
  const enter = useSharedValue(0);
  useEffect(() => {
    enter.value = withTiming(1, { duration: 680, easing: Easing.out(Easing.cubic) });
  }, [enter]);

  // Opening a panel leans the world in toward the object; closing eases it back.
  const push = useSharedValue(0);
  useEffect(() => {
    push.value = withTiming(zoomed ? 1 : 0, { duration: 460, easing: Easing.out(Easing.cubic) });
  }, [zoomed, push]);

  // Leaving flies back out: the room pulls away and fades into a whoosh, then the
  // map takes over (and pulls back to the chart from this same place).
  const exit = useSharedValue(0);
  const [leaving, setLeaving] = useState(false);
  // Opened straight from a link there's no map beneath to go back to — go to it.
  const goBack = useCallback(() => (router.canGoBack() ? router.back() : router.replace('/')), [router]);
  const leave = () => {
    if (leaving) return;
    setLeaving(true);
    exit.value = withTiming(1, { duration: 360, easing: Easing.in(Easing.cubic) }, (done) => {
      if (done) runOnJS(goBack)();
    });
  };

  // The system back gesture flies out the same way as "the map" (an open sheet
  // registers its own guard on top, so back closes that first).
  useBackGuard(!leaving, leave);

  // Fly in and land: the room arrives from far out with a forward pitch, then
  // decelerates level to rest. Opacity is never gated on enter (the navigator
  // cross-fades, and it must stay visible even if a frame is dropped).
  const worldStyle = useAnimatedStyle(() => ({
    opacity: interpolate(exit.value, [0, 1], [1, 0]),
    transform: [
      { perspective: 1000 },
      { rotateX: `${interpolate(enter.value, [0, 1], [7, 0])}deg` },
      {
        scale:
          interpolate(enter.value, [0, 1], [2.1, WORLD_SCALE]) *
          (1 + push.value * 0.16) *
          interpolate(exit.value, [0, 1], [1, 0.82]),
      },
    ],
  }));
  const chromeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(enter.value, [0, 0.6, 1], [0, 0.4, 1]),
    transform: [{ translateY: interpolate(enter.value, [0, 1], [-8, 0]) }],
  }));

  return (
    <View style={styles.root}>
      <StatusBar style="light" animated />
      {image ? <Summon of={image} /> : null}

      <View style={styles.stage}>
        <Animated.View style={[StyleSheet.absoluteFill, worldStyle]}>
          {image ? (
            <Painting of={image} fit="cover" />
          ) : (
            placeholder ?? <PlaceholderArt region={region} />
          )}
          {onImage ? (
            <View style={styles.onImage}>
              <View style={{ height: '100%', aspectRatio: onImage.ratio }}>{onImage.children}</View>
            </View>
          ) : null}
          {hotspots.map((h) => (
            <HotspotButton key={h.id} spec={h} accent={t.glow} quiet={zoomed} />
          ))}
        </Animated.View>

        {overlays}

        <Vignette rgb="0,0,0" strength={0.34} />
      </View>

      <SafeAreaView style={styles.chrome} edges={['top']} pointerEvents="box-none">
        <Animated.View style={[styles.topRow, chromeStyle]} pointerEvents="box-none">
          <View style={styles.titleWrap}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
          <Pressable
            onPress={leave}
            style={styles.mapBtn}
            accessibilityRole="button"
            accessibilityLabel="Back to the map of Arda">
            <MaterialCommunityIcons name="map-outline" size={15} color="#e9dcbc" />
            <Text style={styles.mapText}>the map</Text>
          </Pressable>
        </Animated.View>
      </SafeAreaView>

      {children}
    </View>
  );
}

/** A full-bleed layer for the scene's ambient light/atmosphere (hearth glow, motes). */
export function SceneOverlay({ children }: { children: ReactNode }) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {children}
    </View>
  );
}

function HotspotButton({ spec, accent, quiet }: { spec: Hotspot; accent: string; quiet: boolean }) {
  const pressed = useSharedValue(0);
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 2400, easing: Easing.out(Easing.quad) }), -1, false);
  }, [pulse]);

  const ring = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.5, 0]),
    transform: [{ scale: interpolate(pulse.value, [0, 1], [0.7, 2.1]) }],
  }));
  // The captions step aside while a panel is open.
  const hush = useSharedValue(0);
  useEffect(() => {
    hush.value = withTiming(quiet ? 1 : 0, { duration: 260 });
  }, [quiet, hush]);
  const shown = spec.soon ? 0.62 : 1;
  const caption = useAnimatedStyle(() => ({ opacity: shown * (1 - hush.value) }));

  const detail = spec.soon ? 'Soon' : spec.detail;
  const fill = useAnimatedStyle(() => ({
    backgroundColor: `rgba(255,235,180,${pressed.value * 0.14})`,
    borderColor: `rgba(255,235,180,${pressed.value * 0.6})`,
  }));

  return (
    <Pressable
      onPressIn={() => {
        pressed.value = withTiming(1, { duration: 120 });
      }}
      onPressOut={() => {
        pressed.value = withTiming(0, { duration: 260 });
      }}
      onPress={spec.onPress}
      accessibilityRole="button"
      accessibilityLabel={detail ? `${spec.name}, ${detail}` : spec.name}
      style={[
        styles.hotspot,
        { left: `${spec.x * 100}%`, top: `${spec.y * 100}%`, width: `${spec.w * 100}%`, height: `${spec.h * 100}%` },
      ]}>
      <Animated.View style={[styles.hotspotFill, fill]} />
      <View style={styles.hotspotCenter} pointerEvents="none">
        <Animated.View style={[styles.hotspotRing, { borderColor: accent }, ring]} />
        <View style={[styles.hotspotDot, { backgroundColor: accent }]} />
        <Animated.View style={[styles.caption, caption]}>
          <View style={styles.captionShade} />
          <Text style={styles.captionName}>{spec.name}</Text>
          {detail ? <Text style={styles.captionDetail}>{detail}</Text> : null}
        </Animated.View>
      </View>
    </Pressable>
  );
}

/**
 * Stand-in art until the photoreal image lands. Blocks out where the room's
 * objects sit so the hotspots line up — swap for an <Image> and delete this.
 */
function PlaceholderArt({ region }: { region: RegionKey }) {
  const t = getRegion(region);
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient colors={['#2b1c12', '#1a110a', '#100a05']} style={StyleSheet.absoluteFill} />
      <View style={styles.phBeam} />
      <View style={styles.phWindow}>
        <LinearGradient colors={['#d3e6ef', '#9fc06e', '#4f7a2f']} style={StyleSheet.absoluteFill} />
        <View style={styles.phMullionV} />
        <View style={styles.phMullionH} />
      </View>
      <View style={styles.phShelf} />
      <View style={styles.phHearth} />
      <View style={styles.phChair} />
      <View style={styles.phLabel} pointerEvents="none">
        <Text style={[styles.phLabelText, { color: t.glow }]}>Bag End · photoreal art drops in here</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0b0705', overflow: 'hidden' },
  // The scenes are painted for a phone. On anything wider the stage keeps that
  // shape, so the objects and their hotspots stay together.
  stage: { height: '100%', aspectRatio: 0.5, maxWidth: '100%', alignSelf: 'center', overflow: 'hidden' },
  // The stage is always narrower than the image, so `cover` fits its height and
  // trims the sides evenly, as centring does here.
  onImage: { ...StyleSheet.absoluteFill, alignItems: 'center', pointerEvents: 'none' },
  chrome: { ...StyleSheet.absoluteFill },
  caption: { position: 'absolute', top: '50%', marginTop: 12, width: 176, alignItems: 'center' },
  // A soft pool of shadow, so the words hold on bright stone and window light.
  captionShade: {
    position: 'absolute',
    top: 8,
    bottom: 8,
    left: 44,
    right: 44,
    borderRadius: 20,
    backgroundColor: 'rgba(8,6,4,0.4)',
    boxShadow: '0 0 20px 16px rgba(8,6,4,0.4)',
  },
  captionName: {
    fontFamily: AppFonts.displayItalic,
    fontSize: 18,
    lineHeight: 19,
    textAlign: 'center',
    color: '#fbf3dc',
    textShadowColor: 'rgba(0,0,0,0.95)',
    textShadowRadius: 7,
    textShadowOffset: { width: 0, height: 1 },
  },
  captionDetail: {
    fontFamily: AppFonts.bodyMedium,
    fontSize: 13,
    lineHeight: 16,
    textAlign: 'center',
    color: '#ecd9a8',
    textShadowColor: 'rgba(0,0,0,0.95)',
    textShadowRadius: 6,
    textShadowOffset: { width: 0, height: 1 },
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 10,
  },
  titleWrap: { flex: 1 },
  title: {
    fontFamily: AppFonts.displayItalic,
    fontSize: 30,
    color: '#f2e6c8',
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowRadius: 8,
    textShadowOffset: { width: 0, height: 2 },
  },
  subtitle: {
    fontFamily: AppFonts.bodyItalic,
    fontSize: 13,
    color: '#c9b892',
    marginTop: -2,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowRadius: 6,
  },
  mapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: 'rgba(20,12,7,0.5)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(233,220,188,0.28)',
  },
  mapText: { fontFamily: AppFonts.bodyMedium, fontSize: 12, color: '#e9dcbc', letterSpacing: 0.3 },

  hotspot: { position: 'absolute', alignItems: 'center', justifyContent: 'center', borderRadius: 16 },
  hotspotFill: { ...StyleSheet.absoluteFill, borderRadius: 16, borderWidth: 1.5 },
  hotspotCenter: { alignItems: 'center', justifyContent: 'center' },
  hotspotRing: { position: 'absolute', width: 22, height: 22, borderRadius: 11, borderWidth: 1.5 },
  hotspotDot: { width: 7, height: 7, borderRadius: 4, opacity: 0.85 },

  phBeam: { position: 'absolute', left: 0, right: 0, top: '6%', height: 16, backgroundColor: '#3a2410' },
  phWindow: {
    position: 'absolute',
    left: '56%',
    top: '10%',
    width: '40%',
    height: '26%',
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 6,
    borderColor: '#4a4038',
  },
  phMullionV: { position: 'absolute', left: '50%', top: '8%', bottom: '8%', width: 3, marginLeft: -1.5, backgroundColor: '#4a4038' },
  phMullionH: { position: 'absolute', top: '50%', left: '8%', right: '8%', height: 3, marginTop: -1.5, backgroundColor: '#4a4038' },
  phShelf: {
    position: 'absolute',
    left: '4%',
    top: '12%',
    width: '34%',
    height: '46%',
    backgroundColor: '#241610',
    borderRadius: 4,
    borderWidth: 3,
    borderColor: '#3a2410',
  },
  phHearth: {
    position: 'absolute',
    left: '6%',
    top: '58%',
    width: '40%',
    height: '30%',
    backgroundColor: '#1a0f08',
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    borderWidth: 3,
    borderColor: '#3a2c22',
  },
  phChair: {
    position: 'absolute',
    left: '32%',
    top: '60%',
    width: '44%',
    height: '34%',
    backgroundColor: '#232b33',
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
  },
  phLabel: { position: 'absolute', left: 0, right: 0, bottom: '4%', alignItems: 'center' },
  phLabelText: { fontFamily: AppFonts.bodyItalic, fontSize: 12, opacity: 0.7 },
});
