import { storage } from '@/services/storage/storage';
import { storageKeys } from '@/services/storage/keys';

/**
 * Local-only saved place IDs (favorites). No server sync.
 */
export const SavedPlacesService = {
  async getIds(): Promise<string[]> {
    const ids = await storage.getItem<string[]>(storageKeys.savedMapPlaces);
    return Array.isArray(ids) ? ids : [];
  },

  async isSaved(placeId: string): Promise<boolean> {
    const ids = await this.getIds();
    return ids.includes(placeId);
  },

  async toggle(placeId: string): Promise<boolean> {
    const ids = await this.getIds();
    const exists = ids.includes(placeId);
    const next = exists ? ids.filter((id) => id !== placeId) : [...ids, placeId];
    await storage.setItem(storageKeys.savedMapPlaces, next);
    return !exists;
  },
};
