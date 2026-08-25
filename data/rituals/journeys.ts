import { RitualJourneyMeta } from '@/types/ritualGuide';
import { getHajjSteps } from './hajj';
import { getUmrahSteps } from './umrah';
import { getZiyarahSteps } from './ziyarah';

export const ritualJourneys: RitualJourneyMeta[] = [
  {
    id: 'umrah',
    titleAr: 'العمرة',
    subtitleAr: 'من الميقات إلى التحلل — عشر مراحل',
    icon: 'flower-outline',
    guideReady: true,
  },
  {
    id: 'hajj',
    titleAr: 'الحج',
    subtitleAr: 'تمتع · قران · إفراد — دليل أيام الحج',
    icon: 'moon-outline',
    guideReady: true,
  },
  {
    id: 'ziyarah',
    titleAr: 'الزيارة',
    subtitleAr: 'زيارة المدينة والمسجد النبوي ﷺ وآدابها',
    icon: 'business-outline',
    guideReady: true,
  },
];

export function getRitualJourney(id: string): RitualJourneyMeta | undefined {
  return ritualJourneys.find((j) => j.id === id);
}

export function getStepsForJourney(journeyId: string) {
  if (journeyId === 'umrah') return getUmrahSteps();
  if (journeyId === 'hajj') return getHajjSteps();
  if (journeyId === 'ziyarah') return getZiyarahSteps();
  return [];
}

export function getJourneyStageCount(journeyId: string): number {
  return getStepsForJourney(journeyId).length;
}
