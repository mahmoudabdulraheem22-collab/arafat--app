import { storage } from '@/services/storage';
import { storageKeys } from '@/services/storage/keys';
import { JourneyType, UserPreferences, UserProfile } from '@/types';

const DEFAULT_PREFERENCES: UserPreferences = {
  locale: 'ar',
  fontScale: 1,
  reduceMotion: false,
  notificationsEnabled: false,
  prayerReminders: false,
  ritualReminders: false,
};

export const DEFAULT_PROFILE: UserProfile = {
  displayNameAr: 'ضيف الرحمن',
  authMode: 'guest',
  journeyType: 'umrah',
  expectedJourneyDate: null,
  preferences: DEFAULT_PREFERENCES,
};

export type UserProfilePatch = Omit<Partial<UserProfile>, 'preferences'> & {
  preferences?: Partial<UserPreferences>;
};

export async function getUserProfile(): Promise<UserProfile> {
  const saved = await storage.getItem<UserProfile>(storageKeys.preferences);
  if (!saved) return { ...DEFAULT_PROFILE, preferences: { ...DEFAULT_PREFERENCES } };
  return {
    displayNameAr: saved.displayNameAr?.trim() || DEFAULT_PROFILE.displayNameAr,
    authMode: saved.authMode ?? 'guest',
    journeyType: saved.journeyType ?? 'umrah',
    expectedJourneyDate: saved.expectedJourneyDate ?? null,
    preferences: { ...DEFAULT_PREFERENCES, ...saved.preferences },
  };
}

export async function saveUserProfile(profile: UserProfile): Promise<UserProfile> {
  const next: UserProfile = {
    ...profile,
    displayNameAr: profile.displayNameAr.trim() || DEFAULT_PROFILE.displayNameAr,
    preferences: { ...DEFAULT_PREFERENCES, ...profile.preferences },
  };
  await storage.setItem(storageKeys.preferences, next);
  return next;
}

export async function updateUserProfile(patch: UserProfilePatch): Promise<UserProfile> {
  const current = await getUserProfile();
  return saveUserProfile({
    ...current,
    ...patch,
    preferences: { ...current.preferences, ...patch.preferences },
  });
}

export function journeyTypeLabelAr(type: JourneyType): string {
  if (type === 'hajj') return 'رحلة الحج';
  if (type === 'umrah') return 'رحلة العمرة';
  return 'لم تُحدَّد الرحلة بعد';
}
