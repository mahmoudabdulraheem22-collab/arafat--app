/**
 * Notifications architecture (Expo Notifications).
 * Do NOT request permissions eagerly on first launch.
 * Call ensurePermissions() only when the user enables a reminder.
 */

export type NotificationKind = 'prayer' | 'ritual' | 'journey';

export type ScheduledReminder = {
  id: string;
  kind: NotificationKind;
  titleAr: string;
  bodyAr: string;
  triggerAtIso: string;
};

export interface NotificationsService {
  ensurePermissions(): Promise<'granted' | 'denied' | 'undetermined'>;
  scheduleReminder(reminder: Omit<ScheduledReminder, 'id'>): Promise<string | null>;
  cancelReminder(id: string): Promise<void>;
  cancelAll(): Promise<void>;
}

/** Stub ready for expo-notifications wiring in a later milestone. */
export class DeferredNotificationsService implements NotificationsService {
  async ensurePermissions(): Promise<'granted' | 'denied' | 'undetermined'> {
    return 'undetermined';
  }

  async scheduleReminder(): Promise<string | null> {
    return null;
  }

  async cancelReminder(): Promise<void> {
    // no-op until expo-notifications is enabled with user consent
  }

  async cancelAll(): Promise<void> {
    // no-op
  }
}

export const notificationsService: NotificationsService = new DeferredNotificationsService();
