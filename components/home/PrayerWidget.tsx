import { View, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { PrayerSchedule } from '@/types';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type PrayerWidgetProps = {
  schedule: PrayerSchedule;
};

export function PrayerWidget({ schedule }: PrayerWidgetProps) {
  const router = useRouter();
  const next = schedule.nextPrayer;

  return (
    <Pressable
      onPress={() => router.push('/prayer')}
      accessibilityRole="button"
      accessibilityLabel="مواقيت الصلاة"
      accessibilityHint="فتح شاشة مواقيت الصلاة">
      <Card>
        <View style={styles.header}>
          <View>
            <AppText variant="subtitle">الصلاة القادمة</AppText>
            <AppText variant="caption">{schedule.cityLabelAr}</AppText>
          </View>
          <Ionicons name="time-outline" size={24} color={colors.brand.green} />
        </View>

        {next ? (
          <View style={styles.nextBlock}>
            <AppText variant="display" color={colors.brand.green}>
              {next.nameAr}
            </AppText>
            <AppText variant="title">{next.time}</AppText>
            <AppText variant="caption" color={colors.brand.goldDark}>
              {schedule.countdownLabelAr}
            </AppText>
          </View>
        ) : (
          <AppText variant="body" color={colors.text.secondary}>
            لا تتوفر مواقيت حالية. افتح صلاتي لتحديث الموقع.
          </AppText>
        )}

        <View style={styles.timesRow}>
          {schedule.times.map((prayer) => (
            <View key={prayer.name} style={styles.timeItem}>
              <AppText
                variant="caption"
                color={prayer.isNext ? colors.brand.green : colors.text.muted}
                align="center">
                {prayer.nameAr}
              </AppText>
              <AppText
                variant="label"
                color={prayer.isNext ? colors.text.primary : colors.text.secondary}
                align="center">
                {prayer.time}
              </AppText>
            </View>
          ))}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nextBlock: {
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    gap: 2,
  },
  timesRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    gap: spacing.xxs,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
    paddingTop: spacing.sm,
  },
  timeItem: {
    flex: 1,
    gap: 2,
  },
});
