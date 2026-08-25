import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { RitualRulingKind } from '@/types/ritualGuide';
import { colors } from '@/theme/colors';
import { radii, spacing } from '@/theme/spacing';

const META: Record<RitualRulingKind, { labelAr: string; bg: string; fg: string }> = {
  rukn: { labelAr: 'ركن', bg: '#FCE8E6', fg: colors.status.danger },
  wajib: { labelAr: 'واجب', bg: '#FDF0E6', fg: '#A85B1F' },
  sunnah: { labelAr: 'سنة', bg: colors.brand.greenSoft, fg: colors.brand.greenDark },
  mustahabb: { labelAr: 'مستحب', bg: '#E8F1FA', fg: colors.status.info },
  mubah: { labelAr: 'مباح', bg: '#F3EEE6', fg: colors.text.secondary },
  dhikr_mashru: { labelAr: 'ذكر مشروع', bg: '#EEF6EE', fg: colors.brand.greenMuted },
  tanbih: { labelAr: 'تنبيه', bg: colors.brand.goldSoft, fg: colors.brand.goldDark },
  not_hajj_umrah_rite: {
    labelAr: 'ليس من مناسك الحج أو العمرة',
    bg: colors.brand.goldSoft,
    fg: colors.brand.goldDark,
  },
};

export function RulingBadge({ kind }: { kind: RitualRulingKind }) {
  const meta = META[kind];
  return (
    <View style={[styles.badge, { backgroundColor: meta.bg }]}>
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
