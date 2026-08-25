import { storage } from '@/services/storage';
import { storageKeys } from '@/services/storage/keys';

export async function getFavoriteIds(): Promise<string[]> {
  const saved = await storage.getItem<string[]>(storageKeys.duaFavorites);
  return Array.isArray(saved) ? saved : [];
}

export async function isFavorite(itemId: string): Promise<boolean> {
  const ids = await getFavoriteIds();
  return ids.includes(itemId);
}

export async function toggleFavorite(itemId: string): Promise<boolean> {
  const ids = await getFavoriteIds();
  const next = ids.includes(itemId) ? ids.filter((id) => id !== itemId) : [...ids, itemId];
  await storage.setItem(storageKeys.duaFavorites, next);
  return next.includes(itemId);
}
