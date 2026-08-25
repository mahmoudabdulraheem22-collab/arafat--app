import { View, StyleSheet } from 'react-native';

import { colors } from '@/theme/colors';
import { radii } from '@/theme/spacing';

type ProgressBarProps = {
  progress: number; // 0–100
  accessibilityLabel?: string;
};

export function ProgressBar({
  progress,
  accessibilityLabel = 'مستوى التقدم',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, progress));

  return (
    <View
      style={styles.track}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: clamped }}>
      <View style={[styles.fill, { width: `${clamped}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.brand.greenSoft,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radii.pill,
    backgroundColor: colors.brand.green,
  },
});
