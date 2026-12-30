/**
 * The slide-up sheet every feature panel rises in — one shape across the app.
 * It owns the rise/fall, the dimmed backdrop (tap to close), a drag-down on the
 * header to dismiss, and the system back gesture (closes the sheet, not the
 * scene). Panels supply the header and the body; `SheetHeader` is the standard
 * grip + title + close row for the regions' sheets.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ReactNode, useEffect, useMemo } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, useWindowDimensions, View, ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { useBackGuard } from '@/hooks/use-back-guard';
import { AppFonts } from '@/theme/fonts';
import { RegionTheme } from '@/theme/regions';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Sheet({
  open,
  onClose,
  closeLabel,
  heightRatio = 0.82,
  dim = 0.5,
  duration = 380,
  shrink = false,
  style,
  header,
  children,
}: {
  open: boolean;
  onClose: () => void;
  /** Accessibility label for the backdrop. */
  closeLabel: string;
  heightRatio?: number;
  /** Backdrop opacity when fully open. */
  dim?: number;
  duration?: number;
  /** Shrink slightly as it falls away (the book does). */
  shrink?: boolean;
  style?: StyleProp<ViewStyle>;
  /** The draggable top of the sheet — drag it down to dismiss. */
  header: ReactNode;
  children?: ReactNode;
}) {
  const { height } = useWindowDimensions();
  // For the gesture's sums only. The pages are pre-rendered without a window, and
  // a height written from this would stay 0 when a scene is opened by its own link.
  const panelH = height * heightRatio;
  const travel = panelH + 80;

  // 0 = open, 1 = hidden below the screen. `drag` is the finger's pull on top.
  const progress = useSharedValue(1);
  const drag = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(open ? 0 : 1, { duration, easing: Easing.out(Easing.cubic) });
  }, [open, progress, duration]);

  useBackGuard(open, onClose);

  const pan = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetY([-8, 8])
        .failOffsetX([-24, 24])
        .onUpdate((e) => {
          // Follow the finger down; resist a pull upward.
          drag.value = e.translationY > 0 ? e.translationY : e.translationY * 0.15;
        })
        .onEnd((e) => {
          if (drag.value > panelH * 0.22 || e.velocityY > 900) {
            // Hand the dragged position over to `progress` so the close eases on from here.
            progress.value = Math.min(1, drag.value / travel);
            drag.value = 0;
            runOnJS(onClose)();
          } else {
            drag.value = withSpring(0, { damping: 20, stiffness: 220 });
          }
        }),
    [drag, progress, panelH, travel, onClose],
  );

  const sheetStyle = useAnimatedStyle(() => {
    const shown = Math.min(1, progress.value + Math.max(0, drag.value) / travel);
    return {
      transform: [
        { translateY: progress.value * travel + drag.value },
        { scale: shrink ? interpolate(shown, [0, 1], [1, 0.92]) : 1 },
      ],
    };
  });
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: Math.max(0, 1 - progress.value - Math.max(0, drag.value) / travel) * dim,
  }));

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: open ? 'auto' : 'none' }]}>
      <AnimatedPressable style={[styles.backdrop, backdropStyle]} onPress={onClose} accessibilityLabel={closeLabel} />
      <Animated.View style={[styles.sheet, style, { height: `${heightRatio * 100}%` }, sheetStyle]}>
        <GestureDetector gesture={pan}>
          <View>{header}</View>
        </GestureDetector>
        {children}
      </Animated.View>
    </View>
  );
}

/** The regions' standard sheet head: a grip, the title and tagline, and a close button. */
export function SheetHeader({
  theme,
  title,
  tagline,
  onClose,
  accent = theme.accent,
  spacing = 6,
}: {
  theme: RegionTheme;
  title: string;
  tagline?: ReactNode;
  onClose: () => void;
  accent?: string;
  /** Gap below the head. */
  spacing?: number;
}) {
  return (
    <View style={styles.headWrap}>
      <View style={[styles.grip, { backgroundColor: theme.border }]} />
      <View style={[styles.head, { marginBottom: spacing }]}>
        <View style={styles.headText}>
          <Text style={[styles.title, { color: accent }]}>{title}</Text>
          {tagline ? <Text style={[styles.tagline, { color: theme.textMuted }]}>{tagline}</Text> : null}
        </View>
        <Pressable
          onPress={onClose}
          style={[styles.close, { backgroundColor: theme.surfaceAlt }]}
          accessibilityRole="button"
          accessibilityLabel="Close">
          <MaterialCommunityIcons name="close" size={20} color={accent} />
        </Pressable>
      </View>
    </View>
  );
}

/** The look shared by the regions' sheets; pass the region's colours on top. */
export function regionSheetStyle(theme: RegionTheme, backgroundColor: string): ViewStyle {
  return {
    backgroundColor,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 18,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: theme.border,
  };
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: '#000' },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0 },

  // Taller hit area on top so the grip is easy to catch.
  headWrap: { paddingTop: 2 },
  grip: { width: 40, height: 4, borderRadius: 3, alignSelf: 'center', marginBottom: 10 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headText: { flex: 1 },
  title: { fontFamily: AppFonts.display, fontSize: 28 },
  tagline: { fontFamily: AppFonts.bodyItalic, fontSize: 13, marginTop: -2 },
  close: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
