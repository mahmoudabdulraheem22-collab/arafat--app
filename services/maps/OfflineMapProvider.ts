import { MapCamera, MapPlace } from '@/types/maps';

/**
 * Offline packs interface — tile download NOT implemented in phase 1.
 */
export type OfflineMapPack = {
  id: string;
  titleAr: string;
  regionId: string;
  estimatedSizeMb: number;
  status: 'available' | 'downloading' | 'installed' | 'unsupported';
};

export type OfflineMapProvider = {
  isSupported: () => boolean;
  listPacks: () => Promise<OfflineMapPack[]>;
  downloadPack: (packId: string) => Promise<{ ok: false; messageAr: string }>;
  removePack: (packId: string) => Promise<boolean>;
  /** Resolve tiles when offline; phase 1 always returns null → use network tiles */
  getOfflineTileUrl: (z: number, x: number, y: number) => string | null;
  getCachedPlaces: () => MapPlace[];
  getLastCamera: () => Promise<MapCamera | null>;
};

export const OfflineMapProviderStub: OfflineMapProvider = {
  isSupported: () => false,
  listPacks: async () => [],
  downloadPack: async () => ({
    ok: false,
    messageAr: 'تحميل الخرائط دون اتصال غير متاح حاليًا.',
  }),
  removePack: async () => false,
  getOfflineTileUrl: () => null,
  getCachedPlaces: () => [],
  getLastCamera: async () => null,
};
