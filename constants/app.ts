export const APP_NAME_AR = 'عرفات';
export const APP_NAME_EN = 'Arafat';
export const APP_TAGLINE_AR = 'الرفيق الذكي لخدمة ضيوف الرحمن';
export const APP_TAGLINE_EN = 'The smart companion for the guests of Ar-Rahman';

export const APP_SCHEME = 'arafat';

/** Brand mark — gold Ain with Kaaba, emerald Islamic frame */
export const APP_LOGO = require('../assets/images/arafat-logo.png');

/** Primary locale for v1; architecture supports English later. */
export const DEFAULT_LOCALE = 'ar' as const;
export const SUPPORTED_LOCALES = ['ar', 'en'] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export const FALLBACK_PRAYER_CITY = {
  makkah: { nameAr: 'مكة المكرمة', lat: 21.4225, lng: 39.8262 },
  madinah: { nameAr: 'المدينة المنورة', lat: 24.4672, lng: 39.6111 },
} as const;
