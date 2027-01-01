/** From a land back out to the map of the whole world. */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { AppFonts } from '@/theme/fonts';

export function WorldButton() {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.dismissTo('/')}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
      accessibilityRole="button"
      accessibilityLabel="Back to the whole world">
      <MaterialCommunityIcons name="earth" size={18} color="#ffe2a0" />
      <Text style={styles.text}>The whole world</Text>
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
    backgroundColor: 'rgba(46,28,15,0.92)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e6c27a',
  },
  text: { fontFamily: AppFonts.displayMedium, fontSize: 18, color: '#f4e6c4' },
});
