/** Over the sea to another map. */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { AppFonts } from '@/theme/fonts';

export function SailButton({ to, way, onPress }: { to: string; way: 'west' | 'east'; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
      accessibilityRole="button"
      accessibilityLabel={`Sail ${way} to ${to}`}>
      <MaterialCommunityIcons name="sail-boat" size={18} color="#f0dcae" />
      <Text style={styles.text}>
        Sail to {to}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 15,
    borderRadius: 22,
    backgroundColor: 'rgba(18,38,54,0.92)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e6c27a',
  },
  text: { fontFamily: AppFonts.displayMedium, fontSize: 17, color: '#f4e6c4' },
});
