import { Pressable, StyleSheet, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { RulingBadge } from '@/components/rituals/RulingBadge';
import { RitualGuideStep } from '@/types/ritualGuide';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type Props = {
  step: RitualGuideStep;
  completed: boolean;
  index: number;
  total: number;
};

export function RitualStepCard({ step, completed, index, total }: Props) {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={step.titleAr}
      onPress={() => router.push(`/rituals/${step.journeyId}/${step.id}` as Href)}
      style={({ pressed }) => [pressed && styles.pressed]}>
      <Card elevated={!completed} tone={completed ? 'green' : 'default'}>
        <View style={styles.row}>
          <View style={styles.index}>
            <AppText variant="label" color={colors.brand.green} align="center">
              {index + 1}/{total}
            </AppText>
          </View>
          <View style={styles.text}>
            <RulingBadge kind={step.rulingKind} />
            <AppText variant="subtitle">{step.titleAr}</AppText>
            <AppText variant="caption" color={colors.text.secondary} numberOfLines={2}>
              {step.summaryAr}
            </AppText>
            {completed ? (
              <AppText variant="caption" color={colors.brand.greenMuted}>
                مكتمل
              </AppText>
            ) : null}
          </View>
          <Ionicons
            name={completed ? 'checkmark-circle' : 'chevron-back'}
            size={22}
            color={completed ? colors.brand.green : colors.text.muted}
          />
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.sm,
  },
  index: {
    minWidth: 44,
    alignItems: 'center',
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
  },
  pressed: {
    opacity: 0.92,
  },
});
