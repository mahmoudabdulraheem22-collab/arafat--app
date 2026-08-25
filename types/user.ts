import { JourneyType } from './journey';

export type AuthMode = 'guest' | 'authenticated';

export type UserPreferences = {
  locale: 'ar' | 'en';
  fontScale: number;
  reduceMotion: boolean;
  notificationsEnabled: boolean;
  prayerReminders: boolean;
  ritualReminders: boolean;
};

export type UserProfile = {
  displayNameAr: string;
  authMode: AuthMode;
  journeyType: JourneyType;
  expectedJourneyDate: string | null;
  preferences: UserPreferences;
};
