import * as FileSystem from 'expo-file-system/legacy';

import { storage } from '@/services/storage';
import { storageKeys } from '@/services/storage/keys';
import { DownloadedAudioRecord, DuaItem } from '@/types/dua';

type DownloadMap = Record<string, DownloadedAudioRecord>;

function audioDir(): string {
  const base = FileSystem.documentDirectory;
  if (!base) {
    throw new Error('FILESYSTEM_UNAVAILABLE');
  }
  return `${base}dua-audio/`;
}

async function ensureAudioDir(): Promise<void> {
  const dir = audioDir();
  const info = await FileSystem.getInfoAsync(dir);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
  }
}

async function readMap(): Promise<DownloadMap> {
  return (await storage.getItem<DownloadMap>(storageKeys.duaAudioDownloads)) ?? {};
}

async function writeMap(map: DownloadMap): Promise<void> {
  await storage.setItem(storageKeys.duaAudioDownloads, map);
}

export async function getDownloadedAudio(
  itemId: string
): Promise<DownloadedAudioRecord | null> {
  const map = await readMap();
  const record = map[itemId];
  if (!record) return null;

  const info = await FileSystem.getInfoAsync(record.localUri);
  if (!info.exists) {
    delete map[itemId];
    await writeMap(map);
    return null;
  }
  return record;
}

export async function isAudioDownloaded(itemId: string): Promise<boolean> {
  return (await getDownloadedAudio(itemId)) != null;
}

/**
 * Downloads licensed remote audio for offline playback.
 * No-op / error if remoteUrl is missing or license is not confirmed.
 */
export async function downloadDuaAudio(item: DuaItem): Promise<DownloadedAudioRecord> {
  if (!item.audio.remoteUrl) {
    throw new Error('AUDIO_URL_MISSING');
  }
  if (item.audio.licenseStatus !== 'confirmed') {
    throw new Error('AUDIO_LICENSE_PENDING');
  }

  await ensureAudioDir();
  const localUri = `${audioDir()}${item.audio.fileName}`;

  const result = await FileSystem.downloadAsync(item.audio.remoteUrl, localUri);
  if (result.status < 200 || result.status >= 300) {
    throw new Error(`AUDIO_DOWNLOAD_FAILED_${result.status}`);
  }

  const record: DownloadedAudioRecord = {
    itemId: item.id,
    localUri: result.uri,
    remoteUrl: item.audio.remoteUrl,
    downloadedAt: new Date().toISOString(),
  };

  const map = await readMap();
  map[item.id] = record;
  await writeMap(map);
  return record;
}

export async function removeDownloadedAudio(itemId: string): Promise<void> {
  const map = await readMap();
  const record = map[itemId];
  if (record) {
    const info = await FileSystem.getInfoAsync(record.localUri);
    if (info.exists) {
      await FileSystem.deleteAsync(record.localUri, { idempotent: true });
    }
    delete map[itemId];
    await writeMap(map);
  }
}

/** Prefer local file when present; otherwise stream remote URL. */
export async function resolvePlaybackUri(item: DuaItem): Promise<string | null> {
  const local = await getDownloadedAudio(item.id);
  if (local) return local.localUri;
  return item.audio.remoteUrl;
}
