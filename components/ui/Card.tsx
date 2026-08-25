import { View, StyleSheet, ViewProps, StyleProp, ViewStyle } from 'react-native';

import { colors } from '@/theme/colors';
import { radii, spacing } from '@/theme/spacing';
import { shadows } from '@/theme/shadows';

type CardProps = ViewProps & {
  padded?: boolean;
  elevated?: boolean;
  tone?: 'default' | 'green' | 'gold';
  style?: StyleProp<ViewStyle>;
};

export function Card({
  children,
  padded = true,
  elevated = true,
  tone = 'default',
  style,
  ...rest
}: CardProps) {
  return (
    <View
      {...rest}
      style={[
        styles.base,
        elevated && shadows.card,
        tone === 'green' && styles.green,
        tone === 'gold' && styles.gold,
        padded && styles.padded,
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.background.elevated,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  padded: {
    padding: spacing.md,
  },
  green: {
    backgroundColor: colors.brand.greenSoft,
    borderColor: '#CDE3D6',
  },
  gold: {
    backgroundColor: colors.brand.goldSoft,
    borderColor: '#E8D9B0',
  },
});
