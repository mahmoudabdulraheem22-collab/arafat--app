import { AuthMode, UserProfile } from '@/types';
import { DEFAULT_PROFILE, getUserProfile, updateUserProfile } from '@/services/user/profile';

/**
 * Auth abstraction for v1.
 * Guest mode only — no connection to any external website auth.
 * Future backend providers can implement AuthProvider without UI changes.
 */
export type AuthSession = {
  mode: AuthMode;
  userId: string | null;
  displayNameAr: string;
};

export interface AuthProvider {
  getSession(): Promise<AuthSession | null>;
  continueAsGuest(displayNameAr?: string): Promise<AuthSession>;
  signOut(): Promise<void>;
}

function toSession(displayNameAr: string, mode: AuthMode = 'guest'): AuthSession {
  return {
    mode,
    userId: null,
    displayNameAr,
  };
}

export class GuestAuthProvider implements AuthProvider {
  async getSession(): Promise<AuthSession | null> {
    const profile = await getUserProfile();
    return toSession(profile.displayNameAr, profile.authMode);
  }

  async continueAsGuest(displayNameAr?: string): Promise<AuthSession> {
    const profile = await updateUserProfile({
      authMode: 'guest',
      ...(displayNameAr ? { displayNameAr } : {}),
    });
    return toSession(profile.displayNameAr, 'guest');
  }

  async signOut(): Promise<void> {
    await updateUserProfile({
      authMode: 'guest',
      displayNameAr: DEFAULT_PROFILE.displayNameAr,
    });
  }
}

export const authProvider: AuthProvider = new GuestAuthProvider();

export function toGuestProfile(session: AuthSession): UserProfile {
  return {
    displayNameAr: session.displayNameAr,
    authMode: session.mode,
    journeyType: 'umrah',
    expectedJourneyDate: null,
    preferences: {
      locale: 'ar',
      fontScale: 1,
      reduceMotion: false,
      notificationsEnabled: false,
      prayerReminders: false,
      ritualReminders: false,
    },
  };
}
