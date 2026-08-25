import AsyncStorage from '@react-native-async-storage/async-storage';

import { StorageKey } from './keys';

/**
 * Thin local persistence layer for offline-friendly app data.
 * No secrets. No remote sync in Milestone 1.
 */
export async function getItem<T>(key: StorageKey): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function setItem<T>(key: StorageKey, value: T): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export async function removeItem(key: StorageKey): Promise<boolean> {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export const storage = {
  getItem,
  setItem,
  removeItem,
};
