import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { DuaContentKind } from '@/types/dua';
import { colors } from '@/theme/colors';
import { radii, spacing } from '@/theme/spacing';

const KIND_META: Record<
  DuaContentKind,
  { labelAr: string; bg: string; fg: string }
> = {
  quran: {
    labelAr: 'قرآن كريم',
    bg: colors.brand.greenSoft,
    fg: colors.brand.greenDark,
  },
  sunnah: {
    labelAr: 'سنة ثابتة',
    bg: '#E8F1FA',
    fg: colors.status.info,
  },
  guidance: {
    labelAr: 'إرشاد وتنبيه',
    bg: colors.brand.goldSoft,
    fg: colors.brand.goldDark,
  },
  general_allowed: {
    labelAr: 'دعاء عام جائز',
    bg: '#F3EEE6',
    fg: colors.text.secondary,
  },
};

type ContentKindBadgeProps = {
  kind: DuaContentKind;
};

export function ContentKindBadge({ kind }: ContentKindBadgeProps) {
  const meta = KIND_META[kind];
  return (
    <View style={[styles.badge, { backgroundColor: meta.bg }]} accessibilityRole="text">
      <AppText variant="label" color={meta.fg}>
        {meta.labelAr}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-end',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.pill,
  },
});
