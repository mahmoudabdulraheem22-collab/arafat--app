import { useCallback, useState } from 'react';
import { Href, useFocusEffect } from 'expo-router';

import { getStepsForJourney } from '@/data/rituals';
import { getFavoriteIds } from '@/services/duas/favorites';
import { getRitualProgress } from '@/services/rituals/progress';
import { toArabicDigits } from '@/services/prayer';
import { getUserProfile, journeyTypeLabelAr } from '@/services/user/profile';
import { JourneyType, RitualJourneyId } from '@/types';

export type HomeDashboard = {
  displayNameAr: string;
  journeyType: JourneyType;
  journeyLabelAr: string;
  statusAr: string;
  percentComplete: number;
  currentStepAr: string;
  completedCount: number;
  totalCount: number;
  nextTitleAr: string;
  nextDescriptionAr: string;
  nextHref: Href;
  nextActionLabelAr: string;
  stats: { id: string; labelAr: string; valueAr: string }[];
};

function ritualIdFor(type: JourneyType): RitualJourneyId | null {
  if (type === 'hajj') return 'hajj';
  if (type === 'umrah') return 'umrah';
  return null;
}

function emptyDashboard(name: string, type: JourneyType): HomeDashboard {
  return {
    displayNameAr: name,
    journeyType: type,
    journeyLabelAr: journeyTypeLabelAr(type),
    statusAr: 'اختر عمرة أو حجًا من حسابي لتتبع تقدمك الحقيقي.',
    percentComplete: 0,
    currentStepAr: 'لم تبدأ بعد',
    completedCount: 0,
    totalCount: 0,
    nextTitleAr: 'ابدأ رحلتك',
    nextDescriptionAr: 'ثلاث رحلات جاهزة: العمرة، والحج، وزيارة المسجد النبوي.',
    nextHref: '/rituals',
    nextActionLabelAr: 'فتح المناسك',
    stats: [
      { id: 'steps', labelAr: 'خطوات مكتملة', valueAr: '—' },
      { id: 'duas', labelAr: 'أدعية مفضلة', valueAr: toArabicDigits(0) },
      { id: 'progress', labelAr: 'تقدم الرحلة', valueAr: '—' },
    ],
  };
}

export function useHomeDashboard() {
  const [dashboard, setDashboard] = useState<HomeDashboard | null>(null);

  const refresh = useCallback(async () => {
    const profile = await getUserProfile();
    const favorites = await getFavoriteIds();
    const ritualId = ritualIdFor(profile.journeyType);

    if (!ritualId) {
      const empty = emptyDashboard(profile.displayNameAr, profile.journeyType);
      empty.stats[1].valueAr = toArabicDigits(favorites.length);
      setDashboard(empty);
      return;
    }

    const steps = getStepsForJourney(ritualId);
    const progress = await getRitualProgress(ritualId);
    const doneIds = progress.completedStepIds.filter((id) => steps.some((s) => s.id === id));
    const done = doneIds.length;
    const total = steps.length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const nextStep = steps.find((s) => !doneIds.includes(s.id)) ?? null;
    const current = nextStep ?? steps[steps.length - 1] ?? null;

    const started = done > 0;
    const finished = total > 0 && done >= total;

    setDashboard({
      displayNameAr: profile.displayNameAr,
      journeyType: profile.journeyType,
      journeyLabelAr: journeyTypeLabelAr(profile.journeyType),
      statusAr: finished
        ? 'أكملت مراحل هذه الرحلة على جهازك.'
        : started
          ? 'تقدمك محفوظ محليًا على جهازك.'
          : 'لم تبدأ بعد — اضغط ابدأ في المناسك.',
      percentComplete: percent,
      currentStepAr: current?.titleAr ?? '—',
      completedCount: done,
      totalCount: total,
      nextTitleAr: finished
        ? 'بارك الله فيك'
        : nextStep
          ? nextStep.titleAr
          : 'ابدأ أول مرحلة',
      nextDescriptionAr: finished
        ? 'يمكنك مراجعة المراحل أو فتح دليل الزيارة إن أردت.'
        : nextStep?.summaryAr ?? 'افتح دليل المناسك واتبع المراحل بالترتيب.',
      nextHref: nextStep
        ? (`/rituals/${ritualId}/${nextStep.id}` as Href)
        : (`/rituals/${ritualId}` as Href),
      nextActionLabelAr: finished ? 'مراجعة المناسك' : started ? 'متابعة' : 'ابدأ',
      stats: [
        {
          id: 'steps',
          labelAr: 'خطوات مكتملة',
          valueAr: `${toArabicDigits(done)} من ${toArabicDigits(total)}`,
        },
        {
          id: 'duas',
          labelAr: 'أدعية مفضلة',
          valueAr: toArabicDigits(favorites.length),
        },
        {
          id: 'progress',
          labelAr: 'تقدم الرحلة',
          valueAr: `${toArabicDigits(percent)}٪`,
        },
      ],
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh])
  );

  return { dashboard, refresh };
}
