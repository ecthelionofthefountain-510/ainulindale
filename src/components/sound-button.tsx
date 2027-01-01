/** Turns the sound of the place on and off. */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HAS_SOUND, setSound, useSound } from '@/state/sound';

export function SoundButton() {
  const on = useSound();
  if (!HAS_SOUND) return null;
  return (
    <Pressable
      onPress={() => setSound(!on)}
      hitSlop={7}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      aria-checked={on}
      accessibilityLabel="Sounds of Arda">
      <MaterialCommunityIcons name={on ? 'volume-high' : 'volume-off'} size={17} color={on ? '#ffe2a0' : '#cdbf9f'} />
    </Pressable>
  );
}

/** The same, in the upper corner of a map. */
export function SoundCorner() {
  return (
    <SafeAreaView edges={['top']} style={styles.corner}>
      <SoundButton />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(30,18,10,0.66)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(233,220,188,0.35)',
  },
  corner: { position: 'absolute', top: 0, right: 14, paddingTop: 12, pointerEvents: 'box-none' },
});
