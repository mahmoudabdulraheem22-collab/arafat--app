/** AsyncStorage keys — keep centralized to avoid collisions. */
export const storageKeys = {
  preferences: '@arafat/preferences',
  authSession: '@arafat/auth_session',
  journeyProgress: '@arafat/journey_progress',
  ziyarahProgress: '@arafat/ziyarah_progress',
  umrahProgress: '@arafat/umrah_progress',
  hajjProgress: '@arafat/hajj_progress',
  hajjNusuk: '@arafat/hajj_nusuk',
  duaFavorites: '@arafat/dua_favorites',
  duaAudioDownloads: '@arafat/dua_audio_downloads',
  assistantHistory: '@arafat/assistant_history',
  onboardingComplete: '@arafat/onboarding_complete',
  savedMapPlaces: '@arafat/saved_map_places',
} as const;

export type StorageKey = (typeof storageKeys)[keyof typeof storageKeys];
