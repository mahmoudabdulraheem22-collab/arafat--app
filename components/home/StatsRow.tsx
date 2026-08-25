import { View, StyleSheet } from 'react-native';

import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type StatItem = {
  id: string;
  labelAr: string;
  valueAr: string;
};

type StatsRowProps = {
  stats: readonly StatItem[] | StatItem[];
};

export function StatsRow({ stats }: StatsRowProps) {
  return (
    <View style={styles.wrap}>
      <SectionHeader title="إحصاءات الرحلة" subtitle="ملخص سريع لتقدمك" />
      <View style={styles.row}>
        {stats.map((stat) => (
          <Card key={stat.id} style={styles.stat} elevated={false}>
            <AppText variant="title" color={colors.brand.green} align="center">
              {stat.valueAr}
            </AppText>
            <AppText variant="caption" align="center">
              {stat.labelAr}
            </AppText>
          </Card>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xxs,
  },
});
