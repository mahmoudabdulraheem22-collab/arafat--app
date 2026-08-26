import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Cairo_400Regular,
  Cairo_500Medium,
  Cairo_600SemiBold,
  Cairo_700Bold,
} from '@expo-google-fonts/cairo';
import { Amiri_400Regular, Amiri_700Bold } from '@expo-google-fonts/amiri';

import { ensureRtlLayout } from '@/hooks/useRtl';
import { colors } from '@/theme/colors';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Cairo_400Regular,
    Cairo_500Medium,
    Cairo_600SemiBold,
    Cairo_700Bold,
    Amiri_400Regular,
    Amiri_700Bold,
  });

  useEffect(() => {
    ensureRtlLayout();
  }, []);

  useEffect(() => {
    // Hide as soon as fonts settle OR fail — never block forever.
    if (loaded || error) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [loaded, error]);

  useEffect(() => {
    const timer = setTimeout(() => {
      SplashScreen.hideAsync().catch(() => undefined);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Always mount the navigator so a font hang cannot leave a blank process
  // that Android kills as a crash loop.
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background.primary },
          headerTintColor: colors.brand.green,
          headerTitleStyle: {
            fontFamily: loaded ? 'Cairo_600SemiBold' : undefined,
            color: colors.text.primary,
          },
          headerTitleAlign: 'center',
          contentStyle: { backgroundColor: colors.background.primary },
          headerShadowVisible: false,
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="duas/index"
          options={{ title: 'أذكاري', presentation: 'card' }}
        />
        <Stack.Screen
          name="duas/[categoryId]/index"
          options={{ title: 'التصنيف', presentation: 'card' }}
        />
        <Stack.Screen
          name="duas/[categoryId]/[itemId]"
          options={{ title: 'الدعاء', presentation: 'card' }}
        />
        <Stack.Screen
          name="rituals/[journey]"
          options={{ title: 'دليل المناسك', presentation: 'card' }}
        />
        <Stack.Screen
          name="rituals/[journey]/[stepId]"
          options={{ title: 'المرحلة', presentation: 'card' }}
        />
        <Stack.Screen name="+not-found" options={{ title: 'غير موجود' }} />
      </Stack>
    </>
  );
}
