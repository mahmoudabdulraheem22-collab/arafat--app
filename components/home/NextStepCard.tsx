import { StyleSheet, View, Pressable } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { AppButton } from '@/components/ui/AppButton';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type NextStepCardProps = {
  titleAr: string;
  descriptionAr: string;
  href?: Href;
  actionLabelAr?: string;
};

export function NextStepCard({
  titleAr,
  descriptionAr,
  href = '/rituals',
  actionLabelAr = 'متابعة المناسك',
}: NextStepCardProps) {
  const router = useRouter();

  return (
    <Card tone="gold" accessibilityLabel="الخطوة التالية الموصى بها">
      <View style={styles.badgeRow}>
        <Ionicons name="sparkles" size={18} color={colors.brand.goldDark} />
        <AppText variant="label" color={colors.brand.goldDark}>
          الخطوة التالية
        </AppText>
      </View>
      <AppText variant="subtitle">{titleAr}</AppText>
      <AppText variant="body" color={colors.text.secondary}>
        {descriptionAr}
      </AppText>
      <AppButton
        label={actionLabelAr}
        variant="primary"
        onPress={() => router.push(href)}
        style={styles.btn}
        accessibilityHint="الانتقال إلى المرحلة التالية في المناسك"
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  badgeRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  btn: {
    marginTop: spacing.sm,
  },
});
