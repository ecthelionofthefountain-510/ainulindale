/** On to what comes next in the tale of Arda. */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { AppFonts } from '@/theme/fonts';

export function NextButton({ to, onPress }: { to: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
      accessibilityRole="button"
      accessibilityLabel={`On to ${to}`}>
      <Text style={styles.text}>{to}</Text>
      <MaterialCommunityIcons name="arrow-right" size={18} color="#2e1c0f" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    borderRadius: 24,
    backgroundColor: '#e6c27a',
  },
  text: { fontFamily: AppFonts.displayMedium, fontSize: 18, color: '#2e1c0f' },
});
