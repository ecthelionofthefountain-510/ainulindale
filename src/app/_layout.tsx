import {
  CormorantGaramond_500Medium,
  CormorantGaramond_500Medium_Italic,
  CormorantGaramond_600SemiBold,
} from '@expo-google-fonts/cormorant-garamond';
import {
  EBGaramond_400Regular,
  EBGaramond_400Regular_Italic,
  EBGaramond_500Medium,
} from '@expo-google-fonts/eb-garamond';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// First of all, so that it hears the browser's back before the router does.
import '@/hooks/use-back-guard';
import { JournalProvider } from '@/state/journal';
import { ReadingProvider } from '@/state/reading';
import { ReadingDaysProvider } from '@/state/reading-days';
import { Ambience } from '@/state/sound';
import { TalesProvider } from '@/state/tales';
import { TrialsProvider } from '@/state/trials';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    CormorantGaramond_600SemiBold,
    CormorantGaramond_500Medium,
    CormorantGaramond_500Medium_Italic,
    EBGaramond_400Regular,
    EBGaramond_500Medium,
    EBGaramond_400Regular_Italic,
  });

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
