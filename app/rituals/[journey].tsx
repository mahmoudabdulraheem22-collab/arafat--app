import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { RitualStepCard } from '@/components/rituals/RitualStepCard';
import { HajjNusukSelector } from '@/components/rituals/HajjNusukSelector';
import { getRitualJourney, getStepsForJourney } from '@/data/rituals';
import {
  getHajjNusuk,
  getRitualProgress,
  setHajjNusuk,
} from '@/services/rituals/progress';
import { HajjNusuk, RitualJourneyId } from '@/types/ritualGuide';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function JourneyGuideScreen() {
  const router = useRouter();
  const { journey } = useLocalSearchParams<{ journey: string }>();
  const journeyId = (journey ?? '') as RitualJourneyId;
  const meta = getRitualJourney(journeyId);
  const steps = getStepsForJourney(journeyId);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [nusuk, setNusuk] = useState<HajjNusuk | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        if (!meta?.guideReady) return;
        const p = await getRitualProgress(journeyId);
        if (active) setCompletedIds(p.completedStepIds);
        if (journeyId === 'hajj') {
          const saved = await getHajjNusuk();
          if (active) setNusuk(saved);
        }
      })();
      return () => {
        active = false;
      };
    }, [journeyId, meta?.guideReady])
  );

  if (!meta) {
    return (
      <Screen>
        <EmptyState
          title="الرحلة غير موجودة"
          description="عد إلى المناسك واختر العمرة أو الحج أو الزيارة."
          icon="alert-circle-outline"
          actionLabel="العودة إلى المناسك"
          onAction={() => router.replace('/rituals')}
        />
      </Screen>
    );
  }

  const done = completedIds.filter((id) => steps.some((s) => s.id === id)).length;
  const percent = steps.length ? Math.round((done / steps.length) * 100) : 0;
  const showHajjGate = journeyId === 'hajj' && !nusuk;

  return (
    <>
      <Stack.Screen options={{ title: meta.titleAr }} />
      <Screen>
        <AppText variant="display">{meta.titleAr}</AppText>
        <AppText variant="body" color={colors.text.secondary}>
          {meta.subtitleAr}
        </AppText>

        {journeyId === 'ziyarah' ? (
          <Card tone="gold">
            <AppText variant="caption" color={colors.text.secondary}>
              زيارة المسجد النبوي سنة مستقلة، وليست من أركان الحج ولا واجباته ولا شروط صحته.
            </AppText>
          </Card>
        ) : null}

        {journeyId === 'hajj' ? (
          <HajjNusukSelector
            value={nusuk}
            onChange={async (value) => {
              await setHajjNusuk(value);
              setNusuk(value);
            }}
          />
        ) : null}

        {!showHajjGate ? (
          <>
            <Card>
              <View style={styles.progressHeader}>
                <AppText variant="subtitle">التقدم</AppText>
                <AppText variant="label" color={colors.brand.green}>
                  {done}/{steps.length}
                </AppText>
              </View>
              <ProgressBar progress={percent} accessibilityLabel="تقدم الرحلة" />
            </Card>

            <View style={styles.list}>
              {steps.map((step, index) => (
                <RitualStepCard
                  key={step.id}
                  step={step}
                  index={index}
                  total={steps.length}
                  completed={completedIds.includes(step.id)}
                />
              ))}
            </View>
          </>
        ) : (
          <Card tone="green">
            <AppText variant="body">
              اختر نوع نسكك أعلاه لعرض مسار الحج المناسب لك (التمتع أو القران أو الإفراد).
            </AppText>
          </Card>
        )}
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  progressHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  list: {
    gap: spacing.sm,
  },
});
