import { storage } from '@/services/storage';
import { storageKeys } from '@/services/storage/keys';
import { StorageKey } from '@/services/storage/keys';
import { HajjNusuk, RitualJourneyId, RitualJourneyProgress } from '@/types/ritualGuide';

const PROGRESS_KEYS: Record<RitualJourneyId, StorageKey> = {
  hajj: storageKeys.hajjProgress,
  umrah: storageKeys.umrahProgress,
  ziyarah: storageKeys.ziyarahProgress,
};

function empty(journeyId: RitualJourneyId): RitualJourneyProgress {
  return { journeyId, completedStepIds: [], updatedAt: null };
}

export async function getRitualProgress(
  journeyId: RitualJourneyId
): Promise<RitualJourneyProgress> {
  const saved = await storage.getItem<RitualJourneyProgress>(PROGRESS_KEYS[journeyId]);
  if (!saved) return empty(journeyId);
  return {
    journeyId,
    completedStepIds: saved.completedStepIds ?? [],
    updatedAt: saved.updatedAt ?? null,
  };
}

export async function setRitualStepCompleted(
  journeyId: RitualJourneyId,
  stepId: string,
  completed: boolean
): Promise<RitualJourneyProgress> {
  const current = await getRitualProgress(journeyId);
  const set = new Set(current.completedStepIds);
  if (completed) set.add(stepId);
  else set.delete(stepId);
  const next: RitualJourneyProgress = {
    journeyId,
    completedStepIds: [...set],
    updatedAt: new Date().toISOString(),
  };
  await storage.setItem(PROGRESS_KEYS[journeyId], next);
  return next;
}

export async function getHajjNusuk(): Promise<HajjNusuk | null> {
  return storage.getItem<HajjNusuk>(storageKeys.hajjNusuk);
}

export async function setHajjNusuk(nusuk: HajjNusuk): Promise<void> {
  await storage.setItem(storageKeys.hajjNusuk, nusuk);
}

export async function getZiyarahProgress() {
  return getRitualProgress('ziyarah');
}

export async function setZiyarahStepCompleted(stepId: string, completed: boolean) {
  return setRitualStepCompleted('ziyarah', stepId, completed);
}
