import { useEffect } from 'react';
import { I18nManager } from 'react-native';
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
import 'react-native-reanimated';

import { ensureRtlLayout } from '@/hooks/useRtl';
import { colors } from '@/theme/colors';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();
ensureRtlLayout();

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
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  // Re-assert RTL after font load (native first-run may still need a reload)
  useEffect(() => {
    if (!I18nManager.isRTL) {
      ensureRtlLayout();
    }
  }, []);

  if (!loaded) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background.primary },
          headerTintColor: colors.brand.green,
          headerTitleStyle: {
            fontFamily: 'Cairo_600SemiBold',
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
