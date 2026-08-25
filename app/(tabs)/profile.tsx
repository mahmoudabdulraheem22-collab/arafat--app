import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { useAppProfile } from '@/hooks/useAppProfile';
import { useHomeDashboard } from '@/hooks/useHomeDashboard';
import { toArabicDigits } from '@/services/prayer';
import { journeyTypeLabelAr } from '@/services/user/profile';
import { JourneyType } from '@/types';
import { colors } from '@/theme/colors';
import { fontFamilies } from '@/theme/typography';
import { radii, spacing } from '@/theme/spacing';

const JOURNEY_OPTIONS: { id: JourneyType; labelAr: string }[] = [
  { id: 'umrah', labelAr: 'عمرة' },
  { id: 'hajj', labelAr: 'حج' },
  { id: 'none', labelAr: 'لم تُحدد' },
];

export default function ProfileScreen() {
  const { profile, update } = useAppProfile();
  const { dashboard } = useHomeDashboard();
  const [nameDraft, setNameDraft] = useState('');

  useEffect(() => {
    if (profile) setNameDraft(profile.displayNameAr);
  }, [profile?.displayNameAr]);

  async function commitName() {
    const trimmed = nameDraft.trim();
    if (!profile || !trimmed || trimmed === profile.displayNameAr) return;
    await update({ displayNameAr: trimmed });
  }

  if (!profile) {
    return (
      <Screen>
        <AppText variant="display">حسابي</AppText>
        <AppText variant="body" color={colors.text.secondary}>
          جاري تحميل ملفك المحلي…
        </AppText>
      </Screen>
    );
  }

  const prefs = profile.preferences;

  return (
    <Screen>
      <AppText variant="display">حسابي</AppText>
      <AppText variant="body" color={colors.text.secondary}>
        ملف شخصي محفوظ على جهازك — بلا حساب خارجي.
      </AppText>

      <Card tone="green">
        <AppText variant="label" color={colors.brand.greenMuted}>
          الاسم الظاهر
        </AppText>
        <TextInput
          value={nameDraft}
          onChangeText={setNameDraft}
          onBlur={() => void commitName()}
          onSubmitEditing={() => void commitName()}
          placeholder="ضيف الرحمن"
          placeholderTextColor={colors.text.muted}
          style={styles.input}
          textAlign="right"
          accessibilityLabel="الاسم الظاهر"
          returnKeyType="done"
        />
        <AppText variant="caption" color={colors.text.secondary}>
          {journeyTypeLabelAr(profile.journeyType)}
          {dashboard ? ` · التقدم ${toArabicDigits(dashboard.percentComplete)}٪` : ''}
        </AppText>
      </Card>

      <AppText variant="subtitle">نوع الرحلة</AppText>
      <View style={styles.chips} accessibilityRole="tablist">
        {JOURNEY_OPTIONS.map((option) => {
          const selected = profile.journeyType === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => void update({ journeyType: option.id })}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={option.labelAr}
              style={({ pressed }) => [
                styles.chip,
                selected && styles.chipSelected,
                pressed && styles.pressed,
              ]}>
              <AppText
                variant="label"
                color={selected ? colors.text.inverse : colors.text.primary}
                align="center">
                {option.labelAr}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <AppText variant="subtitle">إحصاءات</AppText>
      <View style={styles.stats}>
        {(dashboard?.stats ?? []).map((stat) => (
          <Card key={stat.id} style={styles.stat} elevated={false}>
            <AppText variant="subtitle" color={colors.brand.green} align="center">
              {stat.valueAr}
            </AppText>
            <AppText variant="caption" align="center">
              {stat.labelAr}
            </AppText>
          </Card>
        ))}
      </View>

      <AppText variant="subtitle">التفضيلات</AppText>
      <Card elevated={false}>
        <AppText variant="label">اللغة</AppText>
        <AppText variant="body">العربية</AppText>
      </Card>
      <PreferenceRow
        label="تقليل الحركة"
        value={prefs.reduceMotion}
        onToggle={() => void update({ preferences: { reduceMotion: !prefs.reduceMotion } })}
      />
      <PreferenceRow
        label="تذكير الصلاة"
        value={prefs.prayerReminders}
        onToggle={() =>
          void update({
            preferences: {
              prayerReminders: !prefs.prayerReminders,
              notificationsEnabled: !prefs.prayerReminders || prefs.ritualReminders,
            },
          })
        }
      />
      <PreferenceRow
        label="تذكير المناسك"
        value={prefs.ritualReminders}
        onToggle={() =>
          void update({
            preferences: {
              ritualReminders: !prefs.ritualReminders,
              notificationsEnabled: prefs.prayerReminders || !prefs.ritualReminders,
            },
          })
        }
      />
      <Card elevated={false}>
        <AppText variant="label">وضع الحساب</AppText>
        <AppText variant="body">ضيف — البيانات على هذا الجهاز فقط</AppText>
      </Card>

      <Card tone="gold">
        <AppText variant="body">
          الاسم والرحلة والمفضلة والتقدم تُحفظ محليًا. تفضيلات التذكير تُسجَّل هنا، والإشعار
          الفعلي لا يُطلب إلا عند تفعيله لاحقًا بموافقتك.
        </AppText>
      </Card>
    </Screen>
  );
}

function PreferenceRow({
  label,
  value,
  onToggle,
}: {
  label: string;
  value: boolean;
  onToggle: () => void;
}) {
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={label}
      style={({ pressed }) => [pressed && styles.pressed]}>
      <Card elevated={false}>
        <View style={styles.prefRow}>
          <View style={[styles.switch, value && styles.switchOn]}>
            <View style={[styles.knob, value && styles.knobOn]} />
          </View>
          <View style={styles.prefText}>
            <AppText variant="label">{label}</AppText>
            <AppText variant="caption" color={colors.text.secondary}>
              {value ? 'مفعّل' : 'متوقف'}
            </AppText>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  input: {
    marginTop: spacing.xs,
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 22,
    color: colors.text.primary,
    writingDirection: 'rtl',
    paddingVertical: spacing.xs,
  },
  chips: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
  },
  chip: {
    flex: 1,
    minHeight: 44,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    backgroundColor: colors.background.elevated,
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
  stats: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
  },
  stat: {
    flex: 1,
  },
  prefRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.md,
  },
  prefText: {
    flex: 1,
    gap: 2,
  },
  switch: {
    width: 48,
    height: 28,
    borderRadius: radii.pill,
    backgroundColor: colors.border.strong,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  switchOn: {
    backgroundColor: colors.brand.green,
  },
  knob: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.background.elevated,
    alignSelf: 'flex-start',
  },
  knobOn: {
    alignSelf: 'flex-end',
  },
});
