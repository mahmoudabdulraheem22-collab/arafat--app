import { Platform } from 'react-native';

/**
 * RTL for Arabic-first layout.
 * Native RTL is forced via app.json (expo-localization) at build time.
 * Do NOT call I18nManager.forceRTL at runtime on Android/iOS — it can
 * trigger a reload/crash loop on first launch in release APKs.
 */
export function ensureRtlLayout(): void {
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  }
}
