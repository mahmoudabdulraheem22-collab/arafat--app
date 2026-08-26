import { useCallback, useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Href, useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  getJourneyStageCount,
  getStepsForJourney,
  ritualJourneys,
} from '@/data/rituals';
import { getRitualProgress } from '@/services/rituals/progress';
import { colors } from '@/theme/colors';
import { spacing, radii, layout } from '@/theme/spacing';

export default function RitualsScreen() {
  const router = useRouter();
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        const entries = await Promise.all(
          ritualJourneys.map(async (j) => {
            const p = await getRitualProgress(j.id);
            const total = getJourneyStageCount(j.id);
            const done = p.completedStepIds.filter((id) =>
              getStepsForJourney(j.id).some((s) => s.id === id)
            ).length;
            return [j.id, total ? Math.round((done / total) * 100) : 0] as const;
          })
        );
        if (active) {
          setProgressMap(Object.fromEntries(entries));
        }
      })();
      return () => {
        active = false;
      };
    }, [])
  );

  return (
    <Screen>
      <AppText variant="display">مناسكي</AppText>
      <AppText variant="body" color={colors.text.secondary}>
        ثلاث رحلات كاملة: العمرة، والحج، وزيارة المسجد النبوي بالمدينة.
      </AppText>

      <View style={styles.list}>
        {ritualJourneys.map((journey) => {
          const total = getJourneyStageCount(journey.id);
          const percent = progressMap[journey.id] ?? 0;
          const started = percent > 0;
          return (
            <Pressable
              key={journey.id}
              onPress={() => router.push(`/rituals/${journey.id}` as Href)}
              accessibilityRole="button"
              accessibilityLabel={journey.titleAr}
              style={({ pressed }) => [pressed && styles.pressed]}>
              <Card>
                <View style={styles.row}>
                  <View style={styles.icon}>
                    <Ionicons name={journey.icon} size={26} color={colors.brand.green} />
                  </View>
                  <View style={styles.text}>
                    <AppText variant="subtitle">{journey.titleAr}</AppText>
                    <AppText variant="caption">{journey.subtitleAr}</AppText>
                    <AppText variant="caption" color={colors.brand.greenMuted}>
                      {total} مراحل
                      {started ? ` · التقدم ${percent}٪` : ''}
                    </AppText>
                    {started ? (
                      <ProgressBar progress={percent} accessibilityLabel="تقدم الرحلة" />
                    ) : null}
                    <View
                      pointerEvents="none"
                      style={[styles.cta, started ? styles.ctaPrimary : styles.ctaGold]}>
                      <AppText
                        variant="button"
                        color={started ? colors.text.inverse : colors.text.primary}
                        align="center">
                        {started ? 'متابعة' : 'ابدأ'}
                      </AppText>
                    </View>
                  </View>
                </View>
              </Card>
            </Pressable>
          );
        })}
      </View>

      <Card tone="green">
        <AppText variant="label" color={colors.brand.greenMuted}>
          ملاحظة
        </AppText>
        <AppText variant="body">
          النصوص محلية وتعمل دون إنترنت. التقدم ونوع نسك الحج يُحفظان على جهازك.
        </AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  icon: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderRadius: radii.md,
    backgroundColor: colors.brand.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
  },
  cta: {
    marginTop: spacing.xs,
    minHeight: layout.minTouchTarget,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaPrimary: {
    backgroundColor: colors.brand.green,
  },
  ctaGold: {
    backgroundColor: colors.brand.gold,
  },
  pressed: {
    opacity: 0.92,
  },
});
