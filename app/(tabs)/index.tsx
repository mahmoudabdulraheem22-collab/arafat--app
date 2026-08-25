import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/ui/Screen';
import { AppButton } from '@/components/ui/AppButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GreetingHeader } from '@/components/home/GreetingHeader';
import { JourneyStatusCard } from '@/components/home/JourneyStatusCard';
import { RitualProgressCard } from '@/components/home/RitualProgressCard';
import { NextStepCard } from '@/components/home/NextStepCard';
import { PrayerWidget } from '@/components/home/PrayerWidget';
import { QuickAccessGrid } from '@/components/home/QuickAccessGrid';
import { StatsRow } from '@/components/home/StatsRow';
import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { useGreeting } from '@/hooks/useGreeting';
import { useHomeDashboard } from '@/hooks/useHomeDashboard';
import { usePrayerSchedule } from '@/hooks/usePrayerSchedule';
import { quickAccessItems } from '@/data/home/demo';
import { APP_TAGLINE_AR } from '@/constants/app';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { AI_DISCLAIMER_AR } from '@/services/ai/aiProvider';

export default function HomeScreen() {
  const router = useRouter();
  const { dashboard } = useHomeDashboard();
  const { headlineAr } = useGreeting(dashboard?.displayNameAr);
  const { schedule } = usePrayerSchedule();

  return (
    <Screen>
      <GreetingHeader headlineAr={headlineAr} />

      {dashboard ? (
        <>
          <JourneyStatusCard
            journeyType={dashboard.journeyType}
            statusAr={dashboard.statusAr}
            onPress={() => router.push('/profile')}
          />

          <RitualProgressCard
            percentComplete={dashboard.percentComplete}
            currentStepAr={dashboard.currentStepAr}
            completedCount={dashboard.completedCount}
            totalCount={dashboard.totalCount}
            onPress={() => router.push('/rituals')}
          />

          <NextStepCard
            titleAr={dashboard.nextTitleAr}
            descriptionAr={dashboard.nextDescriptionAr}
            href={dashboard.nextHref}
            actionLabelAr={dashboard.nextActionLabelAr}
          />
        </>
      ) : null}

      <PrayerWidget schedule={schedule} />

      <QuickAccessGrid items={quickAccessItems} />

      <View style={styles.actions}>
        <SectionHeader title="الأدعية والمساعد" subtitle="قربان القلب ورفيق الرحلة" />
        <View style={styles.actionRow}>
          <AppButton
            label="مكتبة الأدعية"
            variant="secondary"
            onPress={() => router.push('/duas')}
            style={styles.half}
          />
          <AppButton
            label="اسأل المساعد"
            variant="gold"
            onPress={() => router.push('/assistant')}
            style={styles.half}
          />
        </View>
      </View>

      {dashboard ? <StatsRow stats={dashboard.stats} /> : null}

      <Card elevated={false} style={styles.footnote}>
        <AppText variant="caption" color={colors.text.muted}>
          {APP_TAGLINE_AR}
        </AppText>
        <AppText variant="caption" color={colors.text.muted}>
          {AI_DISCLAIMER_AR}
        </AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: {
    gap: spacing.sm,
  },
  actionRow: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
  },
  half: {
    flex: 1,
  },
  footnote: {
    gap: spacing.xs,
    backgroundColor: 'transparent',
    borderWidth: 0,
    paddingHorizontal: 0,
  },
});
