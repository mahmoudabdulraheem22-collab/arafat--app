import { Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { AppButton } from '@/components/ui/AppButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { usePrayerSchedule } from '@/hooks/usePrayerSchedule';
import { PrayerLocationPreset } from '@/services/prayer';
import { colors } from '@/theme/colors';
import { layout, radii, spacing } from '@/theme/spacing';

const PRESETS: { id: PrayerLocationPreset; labelAr: string }[] = [
  { id: 'makkah', labelAr: 'مكة' },
  { id: 'madinah', labelAr: 'المدينة' },
  { id: 'gps', labelAr: 'موقعي' },
];

export default function PrayerTabScreen() {
  const {
    schedule,
    preset,
    selectPreset,
    isLoadingGps,
    isUsingGps,
    messageAr,
    methodNoteAr,
    gregorianLabelAr,
    hijriLabelAr,
    progress,
    refresh,
  } = usePrayerSchedule();

  const next = schedule.nextPrayer;

  return (
    <Screen
      refreshControl={
        <RefreshControl
          refreshing={isLoadingGps}
          onRefresh={() => {
            if (preset === 'gps') void refresh();
          }}
          tintColor={colors.brand.green}
        />
      }>
      <View>
        <AppText variant="display">صلاتي</AppText>
        <AppText variant="caption" color={colors.text.secondary}>
          {gregorianLabelAr}
        </AppText>
        <AppText variant="caption" color={colors.brand.greenMuted}>
          {hijriLabelAr}
        </AppText>
      </View>

      <View style={styles.chips} accessibilityRole="tablist">
        {PRESETS.map((item) => {
          const selected = preset === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => void selectPreset(item.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={item.labelAr}
              style={({ pressed }) => [
                styles.chip,
                selected && styles.chipSelected,
                pressed && styles.pressed,
              ]}>
              <AppText
                variant="label"
                color={selected ? colors.text.inverse : colors.text.primary}
                align="center">
                {item.labelAr}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {next ? (
        <Card tone="gold" accessibilityLabel={`الصلاة القادمة ${next.nameAr}`}>
          <View style={styles.heroHeader}>
            <AppText variant="caption" color={colors.brand.goldDark}>
              الصلاة القادمة
            </AppText>
            <Ionicons name="moon-outline" size={22} color={colors.brand.goldDark} />
          </View>
          <AppText variant="display" color={colors.brand.green}>
            {next.nameAr}
          </AppText>
          <AppText variant="title">{next.time}</AppText>
          <AppText
            variant="subtitle"
            color={colors.brand.goldDark}
            accessibilityLiveRegion="polite">
            {schedule.countdownLabelAr}
          </AppText>
          <AppText variant="caption">{schedule.cityLabelAr}</AppText>
          <View style={styles.progressWrap}>
            <ProgressBar progress={progress} accessibilityLabel="التقدم حتى الصلاة القادمة" />
          </View>
        </Card>
      ) : null}

      <Card>
        <AppText variant="subtitle">مواقيت اليوم</AppText>
        <View style={styles.list}>
          {schedule.times.map((prayer) => (
            <View
              key={prayer.name}
              style={[styles.row, prayer.isNext && styles.rowNext]}
              accessibilityLabel={`${prayer.nameAr} ${prayer.time}${prayer.isNext ? '، الصلاة القادمة' : ''}`}>
              <AppText
                variant="subtitle"
                color={prayer.isPassed && !prayer.isNext ? colors.text.muted : colors.text.primary}>
                {prayer.nameAr}
              </AppText>
              <View style={styles.rowLeft}>
                {prayer.isNext ? (
                  <View style={styles.badge}>
                    <AppText variant="caption" color={colors.brand.green}>
                      القادمة
                    </AppText>
                  </View>
                ) : null}
                <AppText
                  variant="title"
                  color={prayer.isNext ? colors.brand.green : colors.text.primary}>
                  {prayer.time}
                </AppText>
              </View>
            </View>
          ))}
        </View>
      </Card>

      {messageAr ? (
        <Card tone="green">
          <AppText variant="body">{messageAr}</AppText>
        </Card>
      ) : null}

      {!isUsingGps ? (
        <AppButton
          label="حساب المواقيت حسب موقعي"
          variant="primary"
          loading={isLoadingGps}
          onPress={() => void selectPreset('gps')}
          accessibilityHint="يستخدم موقع الجهاز لحساب مواقيت أدق"
        />
      ) : null}

      <Card>
        <AppText variant="caption" color={colors.text.secondary}>
          {methodNoteAr}
        </AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
  },
  chip: {
    flex: 1,
    minHeight: layout.minTouchTarget,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border.strong,
    backgroundColor: colors.background.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  chipSelected: {
    backgroundColor: colors.brand.green,
    borderColor: colors.brand.green,
  },
  pressed: {
    opacity: 0.88,
  },
  heroHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressWrap: {
    marginTop: spacing.sm,
  },
  list: {
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: layout.minTouchTarget,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.md,
  },
  rowNext: {
    backgroundColor: colors.brand.greenSoft,
  },
  rowLeft: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.sm,
  },
  badge: {
    backgroundColor: colors.background.elevated,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
});
