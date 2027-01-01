/**
 * Any address that leads nowhere: lost in the woods, with a way back to the map.
 * The deploy also saves this page as 404.html, which is what GitHub Pages serves
 * for an address it does not know.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { TALE_ART } from '@/data/tale-art';
import { AppFonts } from '@/theme/fonts';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <View style={styles.root}>
      <StatusBar style="light" animated />
      <Image source={TALE_ART.Neldoreth} style={StyleSheet.absoluteFill} contentFit="cover" loading="eager" />
      <LinearGradient
        colors={['rgba(10,14,20,0.35)', 'rgba(10,14,20,0.45)', 'rgba(10,14,20,0.95)']}
        locations={[0, 0.45, 0.85]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.words}>
        <Text style={styles.title} accessibilityRole="header">
          You have strayed from the path
        </Text>
        <Text style={styles.text}>No map of Arda shows this place. The trees stand close here, and the light is going.</Text>
        <Pressable
          onPress={() => router.replace('/')}
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.75 }]}
          accessibilityRole="button">
          <MaterialCommunityIcons name="map-outline" size={19} color="#ffe2a0" />
          <Text style={styles.buttonText}>Find the way back</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#0a0e14' },
  words: { width: '100%', maxWidth: 480, alignSelf: 'center', alignItems: 'center', gap: 12, paddingHorizontal: 28, paddingBottom: 72 },
  title: { fontFamily: AppFonts.display, fontSize: 34, lineHeight: 38, color: '#f4e6c4', textAlign: 'center' },
  text: { fontFamily: AppFonts.bodyItalic, fontSize: 18, lineHeight: 25, color: '#d9cba6', textAlign: 'center' },
  button: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 10,
    paddingHorizontal: 24,
    borderRadius: 25,
    backgroundColor: 'rgba(46,28,15,0.92)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e6c27a',
  },
  buttonText: { fontFamily: AppFonts.displayMedium, fontSize: 19, color: '#f4e6c4' },
});
