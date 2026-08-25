import { Pressable, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { JourneyType } from '@/types';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

const journeyLabels: Record<JourneyType, string> = {
  hajj: 'رحلة الحج',
  umrah: 'رحلة العمرة',
  none: 'لم تُحدَّد الرحلة بعد',
};

type JourneyStatusCardProps = {
  journeyType: JourneyType;
  statusAr: string;
  onPress?: () => void;
};

export function JourneyStatusCard({
  journeyType,
  statusAr,
  onPress,
}: JourneyStatusCardProps) {
  const content = (
    <Card tone="green" accessibilityLabel="حالة الرحلة">
      <View style={styles.row}>
        <View style={styles.icon}>
          <Ionicons name="navigate-circle" size={28} color={colors.brand.green} />
        </View>
        <View style={styles.text}>
          <AppText variant="label" color={colors.brand.greenMuted}>
            حالة الرحلة
          </AppText>
          <AppText variant="subtitle">{journeyLabels[journeyType]}</AppText>
          <AppText variant="caption">{statusAr}</AppText>
        </View>
      </View>
    </Card>
  );

  if (!onPress) return content;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint="فتح الحساب لتغيير نوع الرحلة">
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.md,
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.background.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: 2,
  },
});
