import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// First of all, so that it hears the browser's back before the router does.
import '@/hooks/use-back-guard';
import { Icon } from '@/components/icon';
import { JournalProvider } from '@/state/journal';
import { ReadingProvider } from '@/state/reading';
import { ReadingDaysProvider } from '@/state/reading-days';
import { Ambience } from '@/state/sound';
import { TalesProvider } from '@/state/tales';
import { TrialsProvider } from '@/state/trials';

SplashScreen.preventAutoHideAsync();

/** Cut down to the letters in use by scripts/make-fonts.py, and the icons with them. */
const FONTS = {
  CormorantGaramond_500Medium: require('../../assets/fonts/CormorantGaramond_500Medium.ttf'),
  CormorantGaramond_500Medium_Italic: require('../../assets/fonts/CormorantGaramond_500Medium_Italic.ttf'),
  CormorantGaramond_600SemiBold: require('../../assets/fonts/CormorantGaramond_600SemiBold.ttf'),
  EBGaramond_400Regular: require('../../assets/fonts/EBGaramond_400Regular.ttf'),
  EBGaramond_400Regular_Italic: require('../../assets/fonts/EBGaramond_400Regular_Italic.ttf'),
  EBGaramond_500Medium: require('../../assets/fonts/EBGaramond_500Medium.ttf'),
  ...Icon.font,
};

export default function RootLayout() {
  const [loaded] = useFonts(FONTS);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Ambience />
      <SafeAreaProvider>
        <ReadingProvider>
          <ReadingDaysProvider>
            <JournalProvider>
              <TrialsProvider>
                <TalesProvider>
                  <Stack
                    screenOptions={{
                      headerShown: false,
                      contentStyle: { backgroundColor: '#0a0e24' },
                      animation: 'fade',
                      animationDuration: 260,
                    }}
                  />
                </TalesProvider>
              </TrialsProvider>
            </JournalProvider>
          </ReadingDaysProvider>
        </ReadingProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
