/** A line of years to draw a finger along; it stops at each of the moments. */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { GestureResponderEvent, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { AppFonts } from '@/theme/fonts';

export function YearSlider({
  count,
  at,
  color,
  ground,
  first,
  last,
  valueText,
  onChange,
}: {
  count: number;
  at: number;
  color: string;
  /** What the line lies on. */
  ground: string;
  first: string;
  last: string;
  valueText: string;
  onChange: (at: number) => void;
}) {
  const [width, setWidth] = useState(0);
  /** Where the line begins on the screen, for the finger that is on it. */
  const origin = useRef(0);

  const follow = (e: GestureResponderEvent) => {
    const inner = width - PAD * 2;
    if (inner <= 0) return;
    const part = (e.nativeEvent.pageX - origin.current - PAD) / inner;
    const next = Math.max(0, Math.min(count - 1, Math.round(part * (count - 1))));
    if (next !== at) onChange(next);
  };
  const step = (by: number) => onChange(Math.max(0, Math.min(count - 1, at + by)));

  return (
    <View>
      <View style={styles.row}>
        <Arrow icon="chevron-left" label="Earlier" off={at === 0} color={color} onPress={() => step(-1)} />
        <View
          style={[styles.line, HOLD]}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel="Year"
          accessibilityValue={{ min: 1, max: count, now: at + 1, text: valueText }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) => step(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
          onStartShouldSetResponder={() => true}
          onMoveShouldSetResponder={() => true}
          onResponderTerminationRequest={() => false}
          onResponderGrant={(e) => {
            origin.current = e.nativeEvent.pageX - e.nativeEvent.locationX;
            follow(e);
          }}
          onResponderMove={follow}>
          <View style={[styles.rail, { backgroundColor: color }]} />
          {Array.from({ length: count }, (_, i) => (
            <View
              key={i}
              style={[
                styles.stop,
                { left: PAD + ((width - PAD * 2) * i) / (count - 1), backgroundColor: i <= at ? color : 'rgba(170,190,205,0.4)' },
                i === at && [styles.knob, { borderColor: color, backgroundColor: ground }],
              ]}
            />
          ))}
        </View>
        <Arrow icon="chevron-right" label="Later" off={at === count - 1} color={color} onPress={() => step(1)} />
      </View>
      <View style={styles.ends}>
        <Text style={[styles.end, { color }]}>{first}</Text>
        <Text style={[styles.end, { color }]}>{last}</Text>
      </View>
    </View>
  );
}

function Arrow({ icon, label, off, color, onPress }: { icon: 'chevron-left' | 'chevron-right'; label: string; off: boolean; color: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={off}
      style={[styles.arrow, off && { opacity: 0.25 }]}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: off }}>
      <MaterialCommunityIcons name={icon} size={28} color={color} />
    </Pressable>
  );
}

const PAD = 14;
/** The browser must not take the finger for a scroll. */
const HOLD = { touchAction: 'none', cursor: 'pointer' } as unknown as ViewStyle;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  arrow: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  line: { flex: 1, height: 44, justifyContent: 'center' },
  rail: { position: 'absolute', left: PAD, right: PAD, top: 21, height: 2, opacity: 0.35, pointerEvents: 'none' },
  stop: { position: 'absolute', top: 18, width: 8, height: 8, marginLeft: -4, borderRadius: 4, pointerEvents: 'none' },
  knob: { top: 11, width: 22, height: 22, marginLeft: -11, borderRadius: 11, borderWidth: 3 },
  ends: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 46, marginTop: -8 },
  end: { fontFamily: AppFonts.bodyItalic, fontSize: 13, opacity: 0.75 },
});
