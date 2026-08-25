import { Pressable, View, StyleSheet } from 'react-native';

import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { toArabicDigits } from '@/services/prayer';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type RitualProgressCardProps = {
  percentComplete: number;
  currentStepAr: string;
  completedCount: number;
  totalCount: number;
  onPress?: () => void;
};

export function RitualProgressCard({
  percentComplete,
  currentStepAr,
  completedCount,
  totalCount,
  onPress,
}: RitualProgressCardProps) {
  const content = (
    <Card accessibilityLabel="تقدم المناسك">
      <View style={styles.header}>
        <AppText variant="subtitle">تقدم المناسك</AppText>
        <AppText variant="label" color={colors.brand.green}>
          {toArabicDigits(percentComplete)}٪
        </AppText>
      </View>
      <ProgressBar progress={percentComplete} accessibilityLabel="نسبة إكمال المناسك" />
      <AppText variant="caption" style={styles.meta}>
        الخطوة الحالية: {currentStepAr}
      </AppText>
      <AppText variant="caption" color={colors.text.muted}>
        اكتمل {toArabicDigits(completedCount)} من {toArabicDigits(totalCount)} خطوات
      </AppText>
    </Card>
  );

  if (!onPress) return content;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint="فتح دليل المناسك">
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  meta: {
    marginTop: spacing.sm,
  },
});
