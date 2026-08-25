import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Href, Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { AppButton } from '@/components/ui/AppButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { RulingBadge } from '@/components/rituals/RulingBadge';
import { getStepsForJourney } from '@/data/rituals';
import {
  getHajjNusuk,
  getRitualProgress,
  setRitualStepCompleted,
} from '@/services/rituals/progress';
import { HajjNusuk, RitualJourneyId } from '@/types/ritualGuide';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function RitualStepDetailScreen() {
  const router = useRouter();
  const { journey, stepId } = useLocalSearchParams<{
    journey: string;
    stepId: string;
  }>();
  const journeyId = (journey ?? '') as RitualJourneyId;

  const steps = getStepsForJourney(journeyId);
  const index = steps.findIndex((s) => s.id === stepId);
  const step = index >= 0 ? steps[index] : undefined;
  const previous = index > 0 ? steps[index - 1] : null;
  const next = index >= 0 && index < steps.length - 1 ? steps[index + 1] : null;

  const [completed, setCompleted] = useState(false);
  const [nusuk, setNusuk] = useState<HajjNusuk | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        if (!stepId || !['hajj', 'umrah', 'ziyarah'].includes(journeyId)) return;
        const p = await getRitualProgress(journeyId);
        if (active) setCompleted(p.completedStepIds.includes(stepId));
        if (journeyId === 'hajj') {
          const saved = await getHajjNusuk();
          if (active) setNusuk(saved);
        }
      })();
      return () => {
        active = false;
      };
    }, [journeyId, stepId])
  );

  if (!step) {
    return (
      <Screen>
        <EmptyState
          title="الخطوة غير موجودة"
          description="عد إلى دليل الرحلة."
          icon="alert-circle-outline"
          actionLabel="العودة"
          onAction={() => router.replace(`/rituals/${journey}` as Href)}
        />
      </Screen>
    );
  }

  const percent = Math.round(((index + 1) / steps.length) * 100);
  const needsReview = step.source?.verificationStatus === 'needs-review';
  const nusukNote =
    journeyId === 'hajj' && nusuk && step.nusukNotesAr
      ? step.nusukNotesAr[nusuk]
      : null;

  async function toggleComplete() {
    if (!step || !['hajj', 'umrah', 'ziyarah'].includes(journeyId)) return;
    const nextProgress = await setRitualStepCompleted(journeyId, step.id, !completed);
    setCompleted(nextProgress.completedStepIds.includes(step.id));
  }

  return (
    <>
      <Stack.Screen options={{ title: step.titleAr }} />
      <Screen>
        <View style={styles.top}>
          <RulingBadge kind={step.rulingKind} />
          <AppText variant="title">{step.titleAr}</AppText>
          <AppText variant="caption" color={colors.text.muted}>
            المرحلة {index + 1} من {steps.length}
          </AppText>
          {step.timingAr || step.locationAr ? (
            <AppText variant="caption" color={colors.brand.greenMuted}>
              {[step.timingAr, step.locationAr].filter(Boolean).join(' · ')}
            </AppText>
          ) : null}
          <ProgressBar progress={percent} accessibilityLabel="مؤشر المرحلة" />
        </View>

        <Card>
          <AppText variant="label" color={colors.brand.greenMuted}>
            شرح مختصر
          </AppText>
          <AppText variant="body">{step.summaryAr}</AppText>
        </Card>

        <Card elevated={false}>
          <AppText variant="label" color={colors.brand.greenMuted}>
            شرح مفصّل
          </AppText>
          <AppText variant="body" color={colors.text.secondary}>
            {step.detailedAr}
          </AppText>
        </Card>

        {nusukNote ? (
          <Card tone="green">
            <AppText variant="label" color={colors.brand.greenMuted}>
              بحسب نسكك
            </AppText>
            <AppText variant="body">{nusukNote}</AppText>
          </Card>
        ) : null}

        <Card elevated={false}>
          <AppText variant="label" color={colors.brand.greenMuted}>
            ماذا أفعل؟
          </AppText>
          <View style={styles.bullets}>
            {step.actionsAr.map((action) => (
              <View key={action} style={styles.bulletRow}>
                <View style={styles.dot} />
                <AppText variant="body" style={styles.bulletText}>
                  {action}
                </AppText>
              </View>
            ))}
          </View>
        </Card>

        {step.dhikrOrDuaAr ? (
          <View style={styles.dhikrBlock}>
            <AppText variant="label" color={colors.brand.greenMuted}>
              الدعاء / الذكر
            </AppText>
            <AppText variant="dua" style={styles.dhikrText}>
              {step.dhikrOrDuaAr}
            </AppText>
          </View>
        ) : null}

        <Card elevated={false}>
          <AppText variant="label">المصدر</AppText>
          <AppText variant="body" color={colors.text.secondary}>
            {step.sourceAr ?? step.source?.referenceText ?? 'لا يوجد مصدر معروض.'}
          </AppText>
          {needsReview ? (
            <AppText variant="caption" color={colors.status.warning} style={styles.meta}>
              يحتاج مراجعة المصدر
            </AppText>
          ) : null}
          <AppText variant="caption" color={colors.text.muted} style={styles.meta}>
            الصوت: بانتظار تسجيل بشري مرخّص (لا روابط وهمية).
          </AppText>
        </Card>

        {step.fiqhNoteAr ? (
          <Card tone="gold">
            <AppText variant="label" color={colors.brand.goldDark}>
              تفصيل فقهي
            </AppText>
            <AppText variant="body">{step.fiqhNoteAr}</AppText>
          </Card>
        ) : null}

        {step.warningsAr.length > 0 ? (
          <Card tone="gold">
            <AppText variant="label" color={colors.brand.goldDark}>
              تنبيهات مهمة
            </AppText>
            {step.warningsAr.map((w) => (
              <AppText key={w} variant="body" style={styles.warning}>
                • {w}
              </AppText>
            ))}
          </Card>
        ) : null}

        <AppButton
          label={completed ? 'إلغاء إكمال المرحلة' : 'تعليم كـ مكتمل'}
          variant={completed ? 'secondary' : 'primary'}
          onPress={toggleComplete}
        />

        <View style={styles.nav}>
          <AppButton
            label="السابق"
            variant="secondary"
            disabled={!previous}
            onPress={() => {
              if (previous) {
                router.replace(`/rituals/${journey}/${previous.id}` as Href);
              }
            }}
            style={styles.navBtn}
          />
          <AppButton
            label="التالي"
            variant="gold"
            disabled={!next}
            onPress={() => {
              if (next) {
                router.replace(`/rituals/${journey}/${next.id}` as Href);
              }
            }}
            style={styles.navBtn}
          />
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  top: {
    gap: spacing.xs,
  },
  bullets: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  bulletRow: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 9,
    backgroundColor: colors.brand.gold,
  },
  bulletText: {
    flex: 1,
  },
  dhikrBlock: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  dhikrText: {
    fontSize: 22,
    lineHeight: 38,
  },
  meta: {
    marginTop: spacing.sm,
  },
  warning: {
    marginTop: spacing.xs,
  },
  nav: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
  },
  navBtn: {
    flex: 1,
  },
});
