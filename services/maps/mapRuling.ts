import { getStepsForJourney } from '@/data/rituals';
import { MapPlace, MapRulingColor } from '@/types/maps';
import { RitualGuideStep, RitualRulingKind } from '@/types/ritualGuide';

let cachedSteps: RitualGuideStep[] | null = null;

function allRitualSteps(): RitualGuideStep[] {
  if (cachedSteps) return cachedSteps;
  cachedSteps = [
    ...getStepsForJourney('umrah'),
    ...getStepsForJourney('hajj'),
    ...getStepsForJourney('ziyarah'),
  ];
  return cachedSteps;
}

export function getRitualStepById(stepId: string): RitualGuideStep | undefined {
  return allRitualSteps().find((s) => s.id === stepId);
}

export function rulingLabelAr(kind: RitualRulingKind | undefined): string | null {
  if (!kind) return null;
  switch (kind) {
    case 'rukn':
      return 'ركن';
    case 'wajib':
      return 'واجب';
    case 'sunnah':
      return 'سنة';
    case 'mustahabb':
      return 'مستحب';
    case 'mubah':
      return 'مباح';
    case 'dhikr_mashru':
      return 'ذكر مشروع';
    case 'tanbih':
      return 'تنبيه';
    case 'not_hajj_umrah_rite':
      return 'ليس من مناسك الحج أو العمرة';
    default:
      return null;
  }
}

/**
 * Marker colors ONLY from ritual ruling data:
 * - Red: explicit wajib
 * - Green: sunnah or mustahabb
 * - Neutral: everything else (rukn, landmark, unknown…) — never guess
 */
export function resolveMapRulingColor(place: MapPlace): MapRulingColor {
  const kinds: RitualRulingKind[] = [];

  if (place.ruling) kinds.push(place.ruling);

  const stepIds = place.ritualId
    ? [place.ritualId, ...place.relatedRitualStepIds]
    : place.relatedRitualStepIds;

  for (const id of stepIds) {
    const step = getRitualStepById(id);
    if (step) kinds.push(step.rulingKind);
  }

  if (kinds.includes('wajib')) return 'wajib';
  if (kinds.includes('sunnah') || kinds.includes('mustahabb')) return 'sunnah';
  return 'neutral';
}

export function resolvePrimaryRuling(place: MapPlace): RitualRulingKind | undefined {
  if (place.ruling) return place.ruling;
  const primaryId = place.ritualId ?? place.relatedRitualStepIds[0];
  if (!primaryId) return undefined;
  return getRitualStepById(primaryId)?.rulingKind;
}

export function journeyRelationLabelAr(place: MapPlace): string {
  const labels: string[] = [];
  if (place.journeys.includes('umrah')) labels.push('عمرة / مكة');
  if (place.journeys.includes('hajj')) labels.push('حج / مشاعر');
  if (place.journeys.includes('madinah')) labels.push('مدينة');
  return labels.join(' · ') || 'معلم';
}
