import { I18nManager, Platform } from 'react-native';

/**
 * Enable RTL for Arabic-first layout.
 * On native, a reload may be required the first time forceRTL flips.
 */
export function ensureRtlLayout(): void {
  if (!I18nManager.isRTL) {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(true);
  }

  // Web needs explicit direction on document when available
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  }
}
